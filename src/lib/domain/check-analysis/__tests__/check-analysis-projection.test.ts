import { describe, expect, it } from 'vitest';
import { buildJsonExportOutput } from '@/lib/export-import-utils';
import { importDiagramFromJson } from '@/lib/import/import-diagram-from-json';
import {
    createFilterGroup,
    type FilterCondition,
} from '../../filter-expression';
import { projectStructuralExport } from '../../structural-export-projection';
import { decodeTrustedCheckAnalysis } from '../decode-response';
import {
    canonicalCheckAnalysisFingerprintSource,
    checkAnalysisFingerprintHex,
} from '../fingerprint';
import { checkAnalysisSourceFingerprintHex } from '../source-identity';
import { buildCheckAnalysisSnapshot } from '../snapshot';
import { exportRequiresCheckAnalysis } from '../target-eligibility';
import { buildExportInclusion } from '../../filter-inclusion';
import { evaluateFilterExpression } from '../../filter-evaluation';
import {
    buildProductsExportDiagram,
    CHECK_IDS,
    FIELD_IDS,
    PRODUCTS_TABLE_ID,
    productsResolvedAnalysisResponse,
} from './products-export-fixture';
import { DatabaseType } from '../../database-type';

const fieldNameCondition = (
    name: string,
    id = `field-name-${name}`
): FilterCondition => ({
    kind: 'condition',
    id,
    target: 'field',
    property: 'name',
    operator: 'is',
    value: name,
});

const fieldNamesFilter = (...names: string[]) =>
    createFilterGroup(
        'or',
        names.map((name) => fieldNameCondition(name)),
        'field-names'
    );

const trustedFromResponse = (
    diagram: ReturnType<typeof buildProductsExportDiagram>,
    response: unknown
) => {
    const { snapshot, identities } = buildCheckAnalysisSnapshot(diagram);

    return decodeTrustedCheckAnalysis(
        snapshot,
        identities,
        response,
        checkAnalysisSourceFingerprintHex(diagram)
    );
};

const fieldByName = (
    diagram: {
        tables?: {
            name: string;
            fields: { name: string; check?: string | null }[];
        }[];
    },
    tableName: string,
    fieldName: string
) =>
    diagram.tables
        ?.find((table) => table.name === tableName)
        ?.fields.find((field) => field.name === fieldName);

describe('CHECK-aware structural projection (products fixture)', () => {
    it('A. default projection with no analysis clears dangling field CHECKs', () => {
        const source = buildProductsExportDiagram();
        Object.freeze(
            source.tables?.find((table) => table.id === PRODUCTS_TABLE_ID)
                ?.fields[2] ?? {}
        );
        const before = structuredClone(source);
        const result = projectStructuralExport(
            source,
            fieldNamesFilter('id', 'discount')
        );

        expect(result.status).toBe('ready');
        if (result.status !== 'ready') {
            return;
        }

        const products = result.diagram.tables?.find(
            (table) => table.id === PRODUCTS_TABLE_ID
        );
        const discount = products?.fields.find(
            (field) => field.id === FIELD_IDS.productsDiscount
        );
        const sourceDiscount = source.tables
            ?.find((table) => table.id === PRODUCTS_TABLE_ID)
            ?.fields.find((field) => field.id === FIELD_IDS.productsDiscount);

        expect(products?.checkConstraints).toBeUndefined();
        expect(discount?.check).toBeNull();
        expect(products?.fields.some((field) => field.name === 'price')).toBe(
            false
        );
        expect(sourceDiscount?.check).toBe('discount <= price');
        expect(source).toEqual(before);
    });

    it('B. trusted resolved analysis retains CHECKs when dependencies remain', () => {
        const source = buildProductsExportDiagram();
        const analysis = trustedFromResponse(
            source,
            productsResolvedAnalysisResponse
        );
        const result = projectStructuralExport(
            source,
            fieldNamesFilter('id', 'price', 'discount'),
            { checkAnalysis: { mode: 'trusted', analysis } }
        );

        expect(result.status).toBe('ready');
        if (result.status !== 'ready') {
            return;
        }

        const products = result.diagram.tables?.find(
            (table) => table.id === PRODUCTS_TABLE_ID
        );
        const discount = products?.fields.find(
            (field) => field.id === FIELD_IDS.productsDiscount
        );

        expect(discount?.check).toBe('discount <= price');
        expect(products?.checkConstraints?.map((check) => check.id)).toEqual(
            expect.arrayContaining([
                CHECK_IDS.pricePositive,
                CHECK_IDS.discountLtePrice,
                CHECK_IDS.constant,
            ])
        );
        expect(
            products?.fields.some(
                (field) => field.id === FIELD_IDS.productsStatus
            )
        ).toBe(false);
    });

    it('C. minimal table retaining every field keeps all CHECKs without trusted analysis', () => {
        const source = buildProductsExportDiagram();
        const result = projectStructuralExport(
            source,
            fieldNamesFilter('id', 'price', 'discount', 'status', 'category_id')
        );

        expect(result.status).toBe('ready');
        if (result.status !== 'ready') {
            return;
        }

        const products = result.diagram.tables?.find(
            (table) => table.id === PRODUCTS_TABLE_ID
        );

        expect(products?.checkConstraints?.length).toBe(5);
        expect(fieldByName(result.diagram, 'products', 'discount')?.check).toBe(
            'discount <= price'
        );
    });

    it('D. missing dependency omits CHECK with referenced_field_excluded', () => {
        const source = buildProductsExportDiagram();
        const analysis = trustedFromResponse(
            source,
            productsResolvedAnalysisResponse
        );
        const result = projectStructuralExport(
            source,
            fieldNamesFilter('id', 'discount'),
            { checkAnalysis: { mode: 'trusted', analysis } }
        );

        expect(result.status).toBe('ready');
        if (result.status !== 'ready') {
            return;
        }

        expect(
            fieldByName(result.diagram, 'products', 'discount')?.check
        ).toBeNull();
        expect(
            result.checkOmissions?.some(
                (entry) =>
                    entry.reason === 'referenced_field_excluded' ||
                    entry.scope === 'field'
            )
        ).toBe(true);
    });

    it('rejects stale trusted analysis when the source fingerprint no longer matches', () => {
        const source = buildProductsExportDiagram();
        const analysis = trustedFromResponse(
            source,
            productsResolvedAnalysisResponse
        );
        const renamed = structuredClone(source);
        const price = renamed.tables
            ?.find((table) => table.id === PRODUCTS_TABLE_ID)
            ?.fields.find((field) => field.id === FIELD_IDS.productsPrice);

        if (price) {
            price.name = 'unit_price';
        }

        const result = projectStructuralExport(
            renamed,
            fieldNamesFilter('id', 'price', 'discount'),
            { checkAnalysis: { mode: 'trusted', analysis } }
        );

        expect(result.status).toBe('ready');
        if (result.status !== 'ready') {
            return;
        }

        expect(
            fieldByName(result.diagram, 'products', 'discount')?.check
        ).toBeNull();
    });

    it('never keeps a constant without explicit constant contract', () => {
        const source = buildProductsExportDiagram();
        const { snapshot, identities } = buildCheckAnalysisSnapshot(source);
        const tampered = {
            ...productsResolvedAnalysisResponse,
            results: productsResolvedAnalysisResponse.results.map((entry) =>
                entry.id === CHECK_IDS.constant
                    ? {
                          ...entry,
                          constant: false,
                          fieldIds: [],
                      }
                    : entry
            ),
        };

        expect(() =>
            decodeTrustedCheckAnalysis(
                snapshot,
                identities,
                tampered,
                checkAnalysisSourceFingerprintHex(source)
            )
        ).toThrow();

        const bogusConstant = {
            ...productsResolvedAnalysisResponse,
            results: productsResolvedAnalysisResponse.results.map((entry) =>
                entry.id === CHECK_IDS.constant
                    ? {
                          ...entry,
                          constant: true,
                          fieldIds: [FIELD_IDS.productsPrice],
                      }
                    : entry
            ),
        };

        expect(() =>
            decodeTrustedCheckAnalysis(
                snapshot,
                identities,
                bogusConstant,
                checkAnalysisSourceFingerprintHex(source)
            )
        ).toThrow();
    });

    it('F. proven constants require explicit fieldIds in API decoding', () => {
        const source = buildProductsExportDiagram();
        const analysis = trustedFromResponse(
            source,
            productsResolvedAnalysisResponse
        );
        const result = projectStructuralExport(
            source,
            fieldNamesFilter('id', 'price'),
            { checkAnalysis: { mode: 'trusted', analysis } }
        );

        expect(result.status).toBe('ready');
        if (result.status !== 'ready') {
            return;
        }

        expect(
            result.diagram.tables
                ?.find((table) => table.id === PRODUCTS_TABLE_ID)
                ?.checkConstraints?.some(
                    (check) => check.id === CHECK_IDS.constant
                )
        ).toBe(true);
    });

    it('E. unsupported dialect omits unverified CHECKs without backend analysis', () => {
        const source = {
            ...buildProductsExportDiagram(),
            databaseType: DatabaseType.GENERIC,
        };
        const expression = fieldNamesFilter('id', 'price');
        const result = projectStructuralExport(source, expression);

        expect(result.status).toBe('ready');
        if (result.status !== 'ready') {
            return;
        }

        const products = result.diagram.tables?.find(
            (table) => table.id === PRODUCTS_TABLE_ID
        );

        expect(products?.checkConstraints).toBeUndefined();

        const evaluation = evaluateFilterExpression(source, expression);

        if (evaluation.status !== 'ok') {
            return;
        }

        expect(
            exportRequiresCheckAnalysis({
                diagram: source,
                target: 'sql',
                filterActive: true,
                exportBlocked: false,
                inclusion: buildExportInclusion(
                    source,
                    evaluation.evaluation.direct
                ),
            })
        ).toBe(false);
    });

    it('I. structural integrity preserves composite indexes and relationships', () => {
        const source = buildProductsExportDiagram();
        const analysis = trustedFromResponse(
            source,
            productsResolvedAnalysisResponse
        );
        const result = projectStructuralExport(
            source,
            fieldNamesFilter('id', 'price', 'discount'),
            { checkAnalysis: { mode: 'trusted', analysis } }
        );

        expect(result.status).toBe('ready');
        if (result.status !== 'ready') {
            return;
        }

        const products = result.diagram.tables?.find(
            (table) => table.id === PRODUCTS_TABLE_ID
        );

        expect(
            products?.indexes.find(
                (index) => index.id === 'products-price-discount-idx'
            )?.fieldIds
        ).toEqual([FIELD_IDS.productsPrice, FIELD_IDS.productsDiscount]);
        expect(
            products?.indexes.find(
                (index) => index.id === 'products-price-discount-unique'
            )?.fieldIds
        ).toEqual([FIELD_IDS.productsPrice, FIELD_IDS.productsDiscount]);
    });

    it('omits a resource_limit table CHECK and keeps unrelated compatible CHECKs', () => {
        const source = buildProductsExportDiagram();
        const mixedResponse = {
            ...productsResolvedAnalysisResponse,
            results: productsResolvedAnalysisResponse.results.map((entry) =>
                entry.id === CHECK_IDS.discountLtePrice
                    ? {
                          tableId: entry.tableId,
                          id: entry.id,
                          scope: entry.scope,
                          status: 'unresolved' as const,
                          reason: 'resource_limit',
                          constant: false,
                      }
                    : entry
            ),
        };
        const analysis = trustedFromResponse(source, mixedResponse);
        const result = projectStructuralExport(
            source,
            fieldNamesFilter('id', 'price', 'discount'),
            { checkAnalysis: { mode: 'trusted', analysis } }
        );

        expect(result.status).toBe('ready');
        if (result.status !== 'ready') {
            return;
        }

        const products = result.diagram.tables?.find(
            (table) => table.id === PRODUCTS_TABLE_ID
        );

        expect(products?.checkConstraints?.map((check) => check.id)).toEqual(
            expect.arrayContaining([
                CHECK_IDS.pricePositive,
                CHECK_IDS.constant,
            ])
        );
        expect(
            products?.checkConstraints?.some(
                (check) => check.id === CHECK_IDS.discountLtePrice
            )
        ).toBe(false);
        expect(
            result.checkOmissions?.some(
                (entry) =>
                    entry.occurrenceId === CHECK_IDS.discountLtePrice &&
                    entry.reason === 'resource_limit'
            )
        ).toBe(true);
        expect(fieldByName(result.diagram, 'products', 'discount')?.check).toBe(
            'discount <= price'
        );
    });

    it('omits a resource_limit field CHECK on a partial table', () => {
        const source = buildProductsExportDiagram();
        const mixedResponse = {
            ...productsResolvedAnalysisResponse,
            results: productsResolvedAnalysisResponse.results.map((entry) =>
                entry.scope === 'field' &&
                entry.id === FIELD_IDS.productsDiscount
                    ? {
                          tableId: entry.tableId,
                          id: entry.id,
                          scope: entry.scope,
                          fieldId: entry.fieldId,
                          status: 'unresolved' as const,
                          reason: 'resource_limit',
                          constant: false,
                      }
                    : entry
            ),
        };
        const analysis = trustedFromResponse(source, mixedResponse);
        const result = projectStructuralExport(
            source,
            fieldNamesFilter('id', 'price', 'discount'),
            { checkAnalysis: { mode: 'trusted', analysis } }
        );

        expect(result.status).toBe('ready');
        if (result.status !== 'ready') {
            return;
        }

        expect(
            fieldByName(result.diagram, 'products', 'discount')?.check
        ).toBeNull();
        expect(
            result.checkOmissions?.some(
                (entry) =>
                    entry.scope === 'field' &&
                    entry.fieldId === FIELD_IDS.productsDiscount &&
                    entry.reason === 'resource_limit'
            )
        ).toBe(true);
        expect(
            result.diagram.tables
                ?.find((table) => table.id === PRODUCTS_TABLE_ID)
                ?.checkConstraints?.some(
                    (check) => check.id === CHECK_IDS.pricePositive
                )
        ).toBe(true);
    });

    it('omits partial-table CHECKs conservatively when analysis is unavailable', () => {
        const source = buildProductsExportDiagram();
        const result = projectStructuralExport(
            source,
            fieldNamesFilter('id', 'price'),
            {
                checkAnalysis: {
                    mode: 'conservative-unavailable',
                    reason: 'analysis_unavailable',
                },
            }
        );

        expect(result.status).toBe('ready');
        if (result.status !== 'ready') {
            return;
        }

        const products = result.diagram.tables?.find(
            (table) => table.id === PRODUCTS_TABLE_ID
        );

        expect(products?.checkConstraints).toBeUndefined();
        expect(result.checkOmissions?.length).toBeGreaterThan(0);
    });

    it('G. JSON round trip does not revive removed field CHECKs under default omission', () => {
        const source = buildProductsExportDiagram();
        const analysis = trustedFromResponse(
            source,
            productsResolvedAnalysisResponse
        );
        const structural = projectStructuralExport(
            source,
            fieldNamesFilter('id', 'price', 'discount'),
            { checkAnalysis: { mode: 'trusted', analysis } }
        );

        expect(structural.status).toBe('ready');
        if (structural.status !== 'ready') {
            return;
        }

        const json = buildJsonExportOutput(source, structural.diagram, true);
        const imported = importDiagramFromJson(json, DatabaseType.POSTGRESQL);
        const discountAfterImport = fieldByName(
            imported,
            'products',
            'discount'
        );

        expect(discountAfterImport?.check).toBe('discount <= price');
        expect(
            imported.tables
                ?.find((table) => table.name === 'products')
                ?.checkConstraints?.some(
                    (check) => check.expression === 'price > 0'
                )
        ).toBe(true);

        const withoutPrice = projectStructuralExport(
            source,
            fieldNamesFilter('id', 'discount'),
            { checkAnalysis: { mode: 'trusted', analysis } }
        );
        expect(withoutPrice.status).toBe('ready');
        if (withoutPrice.status !== 'ready') {
            return;
        }

        const jsonWithoutPrice = buildJsonExportOutput(
            source,
            withoutPrice.diagram,
            true
        );
        const importedWithoutPrice = importDiagramFromJson(
            jsonWithoutPrice,
            DatabaseType.POSTGRESQL
        );
        const discountWithoutPrice = fieldByName(
            importedWithoutPrice,
            'products',
            'discount'
        );

        expect(discountWithoutPrice?.check).toBeFalsy();

        const defaultOmission = projectStructuralExport(
            source,
            fieldNamesFilter('id', 'discount')
        );
        expect(defaultOmission.status).toBe('ready');
        if (defaultOmission.status !== 'ready') {
            return;
        }

        const jsonDefault = buildJsonExportOutput(
            source,
            defaultOmission.diagram,
            true
        );
        const importedDefault = importDiagramFromJson(
            jsonDefault,
            DatabaseType.POSTGRESQL
        );

        expect(
            fieldByName(importedDefault, 'products', 'discount')?.check
        ).toBeFalsy();
    });

    it('changes fingerprint when CHECK-relevant fields rename', () => {
        const source = buildProductsExportDiagram();
        const renamed = structuredClone(source);
        const products = renamed.tables?.find(
            (table) => table.id === PRODUCTS_TABLE_ID
        );
        const price = products?.fields.find(
            (field) => field.id === FIELD_IDS.productsPrice
        );

        if (price) {
            price.name = 'unit_price';
        }

        expect(checkAnalysisFingerprintHex(source)).not.toBe(
            checkAnalysisFingerprintHex(renamed)
        );
    });

    it('keeps fingerprint stable after presentation-only diagram edits', () => {
        const source = buildProductsExportDiagram();
        const moved = structuredClone(source);
        moved.tables = moved.tables?.map((table) => ({
            ...table,
            x: table.x + 50,
            color: '#000',
        }));
        moved.updatedAt = new Date('2099-01-01T00:00:00.000Z');

        expect(canonicalCheckAnalysisFingerprintSource(source)).toBe(
            canonicalCheckAnalysisFingerprintSource(moved)
        );
    });
});

describe('exportRequiresCheckAnalysis', () => {
    it('requires analysis for partial JSON and Rails exports with table CHECKs only', () => {
        const diagram = buildProductsExportDiagram();
        const products = diagram.tables?.find(
            (table) => table.id === PRODUCTS_TABLE_ID
        );

        if (products) {
            products.fields = products.fields.map((field) => ({
                ...field,
                check: undefined,
            }));
        }

        const evaluation = evaluateFilterExpression(
            diagram,
            fieldNamesFilter('id', 'price')
        );

        expect(evaluation.status).toBe('ok');
        if (evaluation.status !== 'ok') {
            return;
        }

        const inclusion = buildExportInclusion(
            diagram,
            evaluation.evaluation.direct
        );

        expect(
            exportRequiresCheckAnalysis({
                diagram,
                target: 'diagram_json',
                filterActive: true,
                exportBlocked: false,
                inclusion,
            })
        ).toBe(true);
        expect(
            exportRequiresCheckAnalysis({
                diagram,
                target: 'rails',
                filterActive: true,
                exportBlocked: false,
                inclusion,
            })
        ).toBe(true);
    });

    it('requires analysis for partial JSON export with field CHECKs', () => {
        const diagram = buildProductsExportDiagram();
        const evaluation = evaluateFilterExpression(
            diagram,
            fieldNamesFilter('id', 'discount')
        );

        expect(evaluation.status).toBe('ok');
        if (evaluation.status !== 'ok') {
            return;
        }

        const inclusion = buildExportInclusion(
            diagram,
            evaluation.evaluation.direct
        );

        expect(
            exportRequiresCheckAnalysis({
                diagram,
                target: 'diagram_json',
                filterActive: true,
                exportBlocked: false,
                inclusion,
            })
        ).toBe(true);
    });

    it('does not require analysis for unfiltered SQL export', () => {
        const diagram = buildProductsExportDiagram();

        expect(
            exportRequiresCheckAnalysis({
                diagram,
                target: 'sql',
                filterActive: false,
                exportBlocked: false,
                inclusion: null,
            })
        ).toBe(false);
    });

    it.each(['laravel', 'prisma', 'django', 'drizzle', 'ef_core'] as const)(
        'does not require analysis for %s exports',
        (target) => {
            const diagram = buildProductsExportDiagram();
            const evaluation = evaluateFilterExpression(
                diagram,
                fieldNamesFilter('id', 'discount')
            );

            if (evaluation.status !== 'ok') {
                return;
            }

            const inclusion = buildExportInclusion(
                diagram,
                evaluation.evaluation.direct
            );

            expect(
                exportRequiresCheckAnalysis({
                    diagram,
                    target,
                    filterActive: true,
                    exportBlocked: false,
                    inclusion,
                })
            ).toBe(false);
        }
    );
});
