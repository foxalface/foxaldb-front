import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { DatabaseType } from '@/lib/domain/database-type';
import type { DBTable } from '@/lib/domain/db-table';
import { projectStructuralExport } from '@/lib/domain/structural-export-projection';
import {
    buildProductsExportDiagram,
    CHECK_IDS,
    FIELD_IDS,
    PRODUCTS_TABLE_ID,
    productsResolvedAnalysisResponse,
} from './products-export-fixture';
import { checkOmissionDetailReasonMessage } from '@/dialogs/export-wizard/export-check-omission-copy';
import { i18n, initI18n } from '@/i18n/i18n';
import { decodeTrustedCheckAnalysis } from '../decode-response';
import { buildExportCheckOmissionPresentation } from '../export-check-omission-presentation';
import {
    buildCheckAnalysisSnapshot,
    createTableOccurrenceIdAllocator,
    listTableCheckOccurrences,
} from '../snapshot';
import { checkAnalysisSourceFingerprintHex } from '../source-identity';
import {
    createFilterGroup,
    type FilterCondition,
} from '@/lib/domain/filter-expression';

const fieldNameCondition = (name: string): FilterCondition => ({
    kind: 'condition',
    id: `field-name-${name}`,
    target: 'field',
    property: 'name',
    operator: 'is',
    value: name,
});

const partialFilter = createFilterGroup(
    'or',
    [fieldNameCondition('id'), fieldNameCondition('price')],
    'partial'
);

describe('buildExportCheckOmissionPresentation', () => {
    beforeAll(async () => {
        await initI18n();
        await i18n.changeLanguage('en');
    });

    afterAll(async () => {
        await i18n.changeLanguage('en');
    });

    it('A. SQL counts table CHECK omissions only', () => {
        const diagram = buildProductsExportDiagram();
        const projected = projectStructuralExport(diagram, partialFilter, {
            checkAnalysis: {
                mode: 'conservative-unavailable',
                reason: 'analysis_unavailable',
            },
        });

        expect(projected.status).toBe('ready');
        if (projected.status !== 'ready') {
            return;
        }

        const presentation = buildExportCheckOmissionPresentation({
            target: 'sql',
            sourceDiagram: diagram,
            structuralExportDiagram: projected.diagram,
            omissions: projected.checkOmissions ?? [],
        });

        expect(presentation?.totalCount).toBeGreaterThanOrEqual(1);
        expect(
            presentation?.details.every((detail) => detail.scope === 'table')
        ).toBe(true);
    });

    it('A. JSON counts table and retained-field CHECK omissions', () => {
        const diagram = buildProductsExportDiagram();
        const discountFilter = createFilterGroup(
            'or',
            [fieldNameCondition('id'), fieldNameCondition('discount')],
            'partial-discount'
        );
        const { snapshot, identities } = buildCheckAnalysisSnapshot(diagram);
        const analysis = decodeTrustedCheckAnalysis(
            snapshot,
            identities,
            productsResolvedAnalysisResponse,
            checkAnalysisSourceFingerprintHex(diagram)
        );
        const projected = projectStructuralExport(diagram, discountFilter, {
            checkAnalysis: { mode: 'trusted', analysis },
        });

        expect(projected.status).toBe('ready');
        if (projected.status !== 'ready') {
            return;
        }

        const presentation = buildExportCheckOmissionPresentation({
            target: 'diagram_json',
            sourceDiagram: diagram,
            structuralExportDiagram: projected.diagram,
            omissions: projected.checkOmissions ?? [],
        });

        expect(
            presentation?.details.some((detail) => detail.scope === 'field')
        ).toBe(true);
        expect(
            presentation?.details.some((detail) => detail.scope === 'table')
        ).toBe(true);
    });

    it('A. unsupported targets return null', () => {
        const diagram = buildProductsExportDiagram();
        const projected = projectStructuralExport(diagram, partialFilter, {
            checkAnalysis: {
                mode: 'conservative-unavailable',
                reason: 'analysis_unavailable',
            },
        });

        expect(projected.status).toBe('ready');
        if (projected.status !== 'ready') {
            return;
        }

        expect(
            buildExportCheckOmissionPresentation({
                target: 'laravel',
                sourceDiagram: diagram,
                structuralExportDiagram: projected.diagram,
                omissions: projected.checkOmissions ?? [],
            })
        ).toBeNull();
    });

    it('B. proven missing field names are shown', () => {
        const diagram = buildProductsExportDiagram();
        const presentation = buildExportCheckOmissionPresentation({
            target: 'diagram_json',
            sourceDiagram: diagram,
            structuralExportDiagram: null,
            omissions: [
                {
                    tableId: PRODUCTS_TABLE_ID,
                    occurrenceId: FIELD_IDS.productsDiscount,
                    scope: 'field',
                    fieldId: FIELD_IDS.productsDiscount,
                    reason: 'referenced_field_excluded',
                    missingFieldIds: [FIELD_IDS.productsPrice],
                },
            ],
        });

        expect(presentation?.details[0]?.missingFieldNames).toEqual(['price']);
    });

    it('B. HTML-like SQL expressions stay plain text in details', () => {
        const diagram = buildProductsExportDiagram();
        const products = diagram.tables?.find(
            (table) => table.id === PRODUCTS_TABLE_ID
        ) as DBTable;
        const occurrence = listTableCheckOccurrences(
            {
                ...products,
                checkConstraints: [
                    {
                        id: 'html-check',
                        expression: '<price> & discount',
                        createdAt: 1,
                    },
                ],
            },
            createTableOccurrenceIdAllocator()
        )[0];

        const presentation = buildExportCheckOmissionPresentation({
            target: 'sql',
            sourceDiagram: {
                ...diagram,
                tables: diagram.tables?.map((table) =>
                    table.id === PRODUCTS_TABLE_ID
                        ? {
                              ...table,
                              checkConstraints: [
                                  {
                                      id: 'html-check',
                                      expression: '<price> & discount',
                                      createdAt: 1,
                                  },
                              ],
                          }
                        : table
                ),
            },
            structuralExportDiagram: null,
            omissions: [
                {
                    tableId: PRODUCTS_TABLE_ID,
                    occurrenceId: occurrence.occurrenceId,
                    scope: 'table',
                    reason: 'analysis_unavailable',
                },
            ],
        });

        expect(presentation?.details[0]?.expression).toBe('<price> & discount');
    });

    it('A. DBML ignores invalid CHECK expressions', () => {
        const diagram = buildProductsExportDiagram();
        const mutated = structuredClone(diagram);
        const products = mutated.tables?.find(
            (entry) => entry.id === PRODUCTS_TABLE_ID
        ) as DBTable;

        products.checkConstraints = [
            {
                id: 'bad',
                expression: '!!!',
                createdAt: 1,
            },
        ];

        const presentation = buildExportCheckOmissionPresentation({
            target: 'dbml',
            sourceDiagram: mutated,
            structuralExportDiagram: null,
            omissions: [
                {
                    tableId: PRODUCTS_TABLE_ID,
                    occurrenceId: '__foxaldb:table:0',
                    scope: 'table',
                    reason: 'analysis_unavailable',
                },
            ],
        });

        expect(presentation).toBeNull();
    });

    it('A. Rails suppresses duplicate field CHECK warnings', () => {
        const diagram = buildProductsExportDiagram();
        const projected = projectStructuralExport(diagram, partialFilter, {
            checkAnalysis: {
                mode: 'conservative-unavailable',
                reason: 'analysis_unavailable',
            },
        });

        expect(projected.status).toBe('ready');
        if (projected.status !== 'ready') {
            return;
        }

        const products = projected.diagram.tables?.find(
            (table) => table.id === PRODUCTS_TABLE_ID
        ) as DBTable;

        const withKeptTableCheck: DBTable = {
            ...products,
            checkConstraints: products.checkConstraints,
            fields: products.fields.map((field) =>
                field.id === FIELD_IDS.productsPrice
                    ? { ...field, check: 'price > 0' }
                    : field
            ),
        };

        const presentation = buildExportCheckOmissionPresentation({
            target: 'rails',
            sourceDiagram: diagram,
            structuralExportDiagram: {
                ...diagram,
                tables: diagram.tables?.map((table) =>
                    table.id === PRODUCTS_TABLE_ID ? withKeptTableCheck : table
                ),
            },
            omissions: [
                {
                    tableId: PRODUCTS_TABLE_ID,
                    occurrenceId: FIELD_IDS.productsPrice,
                    scope: 'field',
                    fieldId: FIELD_IDS.productsPrice,
                    reason: 'analysis_unavailable',
                },
            ],
        });

        expect(presentation).toBeNull();
    });

    it('A. unsupported dialect reasons remain visible for SQL', () => {
        const diagram = {
            ...buildProductsExportDiagram(),
            databaseType: DatabaseType.GENERIC,
        };
        const projected = projectStructuralExport(diagram, partialFilter, {
            checkAnalysis: {
                mode: 'conservative-unavailable',
                reason: 'unsupported_dialect',
            },
        });

        expect(projected.status).toBe('ready');
        if (projected.status !== 'ready') {
            return;
        }

        const presentation = buildExportCheckOmissionPresentation({
            target: 'sql',
            sourceDiagram: diagram,
            structuralExportDiagram: projected.diagram,
            omissions: projected.checkOmissions ?? [],
        });

        expect(presentation?.details[0]?.reason).toBe('unsupported_dialect');
    });

    it('A. resource_limit omissions keep the existing presentation reason', () => {
        const diagram = buildProductsExportDiagram();
        const mixedResponse = {
            ...productsResolvedAnalysisResponse,
            results: productsResolvedAnalysisResponse.results.map((entry) =>
                entry.id === CHECK_IDS.pricePositive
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
        const { snapshot, identities } = buildCheckAnalysisSnapshot(diagram);
        const analysis = decodeTrustedCheckAnalysis(
            snapshot,
            identities,
            mixedResponse,
            checkAnalysisSourceFingerprintHex(diagram)
        );
        const projected = projectStructuralExport(diagram, partialFilter, {
            checkAnalysis: { mode: 'trusted', analysis },
        });

        expect(projected.status).toBe('ready');
        if (projected.status !== 'ready') {
            return;
        }

        const presentation = buildExportCheckOmissionPresentation({
            target: 'sql',
            sourceDiagram: diagram,
            structuralExportDiagram: projected.diagram,
            omissions: projected.checkOmissions ?? [],
        });

        expect(
            presentation?.details.some(
                (detail) => detail.reason === 'resource_limit'
            )
        ).toBe(true);
        expect(presentation?.summaryBuckets.resource_limit).toBeGreaterThan(0);
        expect(
            checkOmissionDetailReasonMessage(i18n.t, 'resource_limit', [])
        ).toBe(
            'This constraint could not be analyzed because the diagram exceeded analysis limits.'
        );
    });
});
