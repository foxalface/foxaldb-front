import { describe, expect, it } from 'vitest';
import { DatabaseType } from '../../database-type';
import { decodeTrustedCheckAnalysis } from '../decode-response';
import { buildCheckAnalysisSnapshot } from '../snapshot';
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

describe('decodeTrustedCheckAnalysis proven constants', () => {
    it('accepts an explicit empty fieldIds array', () => {
        const diagram = buildProductsExportDiagram();
        const trusted = decode(diagram, productsResolvedAnalysisResponse);
        const key = [PRODUCTS_TABLE_ID, 'table', CHECK_IDS.constant, ''].join(
            '\u001f'
        );

        expect(trusted.results.get(key)?.constant).toBe(true);
        expect(trusted.results.get(key)?.fieldIds).toEqual([]);
    });

    it('rejects a proven constant without fieldIds', () => {
        const diagram = buildProductsExportDiagram();
        const payload = {
            ...productsResolvedAnalysisResponse,
            results: productsResolvedAnalysisResponse.results.map((entry) =>
                entry.id === CHECK_IDS.constant
                    ? { ...entry, fieldIds: undefined }
                    : entry
            ),
        };

        expect(() => decode(diagram, payload)).toThrow();
    });

    it('rejects null fieldIds for a constant', () => {
        const diagram = buildProductsExportDiagram();
        const payload = {
            databaseType: DatabaseType.POSTGRESQL,
            results: productsResolvedAnalysisResponse.results.map((entry) =>
                entry.id === CHECK_IDS.constant
                    ? { ...entry, fieldIds: null }
                    : entry
            ),
        };

        expect(() => decode(diagram, payload)).toThrow();
    });

    it('rejects empty fieldIds when constant is false', () => {
        const diagram = buildProductsExportDiagram();
        const payload = {
            ...productsResolvedAnalysisResponse,
            results: productsResolvedAnalysisResponse.results.map((entry) =>
                entry.id === CHECK_IDS.pricePositive
                    ? {
                          ...entry,
                          constant: false,
                          fieldIds: [],
                      }
                    : entry
            ),
        };

        expect(() => decode(diagram, payload)).toThrow();
    });

    it('rejects duplicate dependency field IDs on resolved results', () => {
        const diagram = buildProductsExportDiagram();
        const payload = {
            ...productsResolvedAnalysisResponse,
            results: productsResolvedAnalysisResponse.results.map((entry) =>
                entry.id === FIELD_IDS.productsDiscount &&
                entry.scope === 'field'
                    ? {
                          ...entry,
                          fieldIds: [
                              FIELD_IDS.productsDiscount,
                              FIELD_IDS.productsDiscount,
                              FIELD_IDS.productsPrice,
                          ],
                      }
                    : entry
            ),
        };

        expect(() => decode(diagram, payload)).toThrow();
    });
});
