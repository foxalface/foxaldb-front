import { describe, expect, it } from 'vitest';
import { DatabaseType } from '../../database-type';
import { decodeTrustedCheckAnalysis } from '../decode-response';
import { buildCheckAnalysisSnapshot } from '../snapshot';
import { checkOccurrenceKey } from '../types';
import {
    buildProductsExportDiagram,
    CHECK_IDS,
    FIELD_IDS,
    PRODUCTS_TABLE_ID,
    productsResolvedAnalysisResponse,
} from './products-export-fixture';
import { checkAnalysisSourceFingerprintHex } from '../source-identity';

const decode = (
    diagram: ReturnType<typeof buildProductsExportDiagram>,
    payload: unknown
) => {
    const { snapshot, identities } = buildCheckAnalysisSnapshot(diagram);

    return decodeTrustedCheckAnalysis(
        snapshot,
        identities,
        payload,
        checkAnalysisSourceFingerprintHex(diagram)
    );
};

const mixedBoundedResponse = {
    databaseType: DatabaseType.POSTGRESQL,
    results: productsResolvedAnalysisResponse.results.map((entry) => {
        if (entry.id === CHECK_IDS.pricePositive) {
            return entry;
        }

        if (entry.id === CHECK_IDS.discountLtePrice) {
            return {
                tableId: entry.tableId,
                id: entry.id,
                scope: entry.scope,
                status: 'invalid' as const,
                reason: 'parser_failure',
                constant: false,
            };
        }

        if (entry.id === CHECK_IDS.coalesceDiscount) {
            return {
                tableId: entry.tableId,
                id: entry.id,
                scope: entry.scope,
                status: 'unresolved' as const,
                reason: 'unproven_constant',
                constant: false,
            };
        }

        if (entry.id === CHECK_IDS.lowerStatus) {
            return {
                tableId: entry.tableId,
                id: entry.id,
                scope: entry.scope,
                status: 'unresolved' as const,
                reason: 'resource_limit',
                constant: false,
            };
        }

        return entry;
    }),
};

describe('decodeTrustedCheckAnalysis bounded responses', () => {
    it('accepts a normal resolved occurrence with complete fieldIds', () => {
        const diagram = buildProductsExportDiagram();
        const trusted = decode(diagram, productsResolvedAnalysisResponse);
        const key = checkOccurrenceKey({
            tableId: PRODUCTS_TABLE_ID,
            scope: 'table',
            occurrenceId: CHECK_IDS.pricePositive,
        });

        expect(trusted.results.get(key)?.status).toBe('resolved');
        expect(trusted.results.get(key)?.fieldIds).toEqual([
            FIELD_IDS.productsPrice,
        ]);
    });

    it('accepts a proven constant with fieldIds = []', () => {
        const diagram = buildProductsExportDiagram();
        const trusted = decode(diagram, productsResolvedAnalysisResponse);
        const key = checkOccurrenceKey({
            tableId: PRODUCTS_TABLE_ID,
            scope: 'table',
            occurrenceId: CHECK_IDS.constant,
        });

        expect(trusted.results.get(key)?.constant).toBe(true);
        expect(trusted.results.get(key)?.fieldIds).toEqual([]);
    });

    it('accepts a resource_limit occurrence without fieldIds', () => {
        const diagram = buildProductsExportDiagram();
        const trusted = decode(diagram, mixedBoundedResponse);
        const key = checkOccurrenceKey({
            tableId: PRODUCTS_TABLE_ID,
            scope: 'table',
            occurrenceId: CHECK_IDS.lowerStatus,
        });

        expect(trusted.results.get(key)?.status).toBe('unresolved');
        expect(trusted.results.get(key)?.reason).toBe('resource_limit');
        expect(trusted.results.get(key)?.constant).toBe(false);
        expect(trusted.results.get(key)?.fieldIds).toEqual([]);
    });

    it('accepts a mixed resolved, invalid, unresolved and resource_limit response', () => {
        const diagram = buildProductsExportDiagram();
        const trusted = decode(diagram, mixedBoundedResponse);

        expect(
            trusted.results.get(
                checkOccurrenceKey({
                    tableId: PRODUCTS_TABLE_ID,
                    scope: 'table',
                    occurrenceId: CHECK_IDS.pricePositive,
                })
            )?.status
        ).toBe('resolved');
        expect(
            trusted.results.get(
                checkOccurrenceKey({
                    tableId: PRODUCTS_TABLE_ID,
                    scope: 'table',
                    occurrenceId: CHECK_IDS.discountLtePrice,
                })
            )?.status
        ).toBe('invalid');
        expect(
            trusted.results.get(
                checkOccurrenceKey({
                    tableId: PRODUCTS_TABLE_ID,
                    scope: 'table',
                    occurrenceId: CHECK_IDS.coalesceDiscount,
                })
            )?.reason
        ).toBe('unproven_constant');
        expect(
            trusted.results.get(
                checkOccurrenceKey({
                    tableId: PRODUCTS_TABLE_ID,
                    scope: 'table',
                    occurrenceId: CHECK_IDS.lowerStatus,
                })
            )?.reason
        ).toBe('resource_limit');
        expect(
            trusted.results.get(
                checkOccurrenceKey({
                    tableId: PRODUCTS_TABLE_ID,
                    scope: 'field',
                    occurrenceId: FIELD_IDS.productsDiscount,
                    fieldId: FIELD_IDS.productsDiscount,
                })
            )?.fieldIds
        ).toEqual([FIELD_IDS.productsDiscount, FIELD_IDS.productsPrice]);
    });

    it('keeps table and field CHECK correlation distinct', () => {
        const diagram = buildProductsExportDiagram();
        const trusted = decode(diagram, productsResolvedAnalysisResponse);

        expect(
            trusted.results.get(
                checkOccurrenceKey({
                    tableId: PRODUCTS_TABLE_ID,
                    scope: 'table',
                    occurrenceId: CHECK_IDS.discountLtePrice,
                })
            )?.identity.scope
        ).toBe('table');
        expect(
            trusted.results.get(
                checkOccurrenceKey({
                    tableId: PRODUCTS_TABLE_ID,
                    scope: 'field',
                    occurrenceId: FIELD_IDS.productsDiscount,
                    fieldId: FIELD_IDS.productsDiscount,
                })
            )?.identity.scope
        ).toBe('field');
    });

    it('rejects a missing occurrence', () => {
        const diagram = buildProductsExportDiagram();
        const payload = {
            ...productsResolvedAnalysisResponse,
            results: productsResolvedAnalysisResponse.results.slice(1),
        };

        expect(() => decode(diagram, payload)).toThrow(/missing results/);
    });

    it('rejects a duplicate occurrence', () => {
        const diagram = buildProductsExportDiagram();
        const payload = {
            ...productsResolvedAnalysisResponse,
            results: [
                ...productsResolvedAnalysisResponse.results,
                productsResolvedAnalysisResponse.results[0],
            ],
        };

        expect(() => decode(diagram, payload)).toThrow(/duplicate result/);
    });

    it('rejects an unexpected occurrence', () => {
        const diagram = buildProductsExportDiagram();
        const payload = {
            ...productsResolvedAnalysisResponse,
            results: [
                ...productsResolvedAnalysisResponse.results,
                {
                    tableId: PRODUCTS_TABLE_ID,
                    id: 'unexpected-check',
                    scope: 'table' as const,
                    status: 'resolved' as const,
                    reason: 'ok',
                    constant: false,
                    fieldIds: [FIELD_IDS.productsPrice],
                },
            ],
        };

        expect(() => decode(diagram, payload)).toThrow(/unexpected result/);
    });

    it('rejects a cross-table dependency', () => {
        const diagram = buildProductsExportDiagram();
        const payload = {
            ...productsResolvedAnalysisResponse,
            results: productsResolvedAnalysisResponse.results.map((entry) =>
                entry.id === CHECK_IDS.pricePositive
                    ? { ...entry, fieldIds: ['staging-products-price'] }
                    : entry
            ),
        };

        expect(() => decode(diagram, payload)).toThrow(/foreign fieldId/);
    });

    it('rejects incomplete resolved dependencies', () => {
        const diagram = buildProductsExportDiagram();
        const payload = {
            ...productsResolvedAnalysisResponse,
            results: productsResolvedAnalysisResponse.results.map((entry) =>
                entry.id === CHECK_IDS.pricePositive
                    ? { ...entry, fieldIds: undefined }
                    : entry
            ),
        };

        expect(() => decode(diagram, payload)).toThrow(
            /resolved without dependencies/
        );
    });

    it('rejects a resource_limit result that still carries fieldIds', () => {
        const diagram = buildProductsExportDiagram();
        const payload = {
            ...mixedBoundedResponse,
            results: mixedBoundedResponse.results.map((entry) =>
                entry.id === CHECK_IDS.lowerStatus
                    ? { ...entry, fieldIds: [FIELD_IDS.productsStatus] }
                    : entry
            ),
        };

        expect(() => decode(diagram, payload)).toThrow();
    });
});
