import { describe, expect, it } from 'vitest';
import { buildCheckAnalysisSnapshot } from '../snapshot';
import {
    buildProductsExportDiagram,
    CHECK_IDS,
    FIELD_IDS,
} from './products-export-fixture';

describe('buildCheckAnalysisSnapshot', () => {
    it('includes only CHECK-bearing tables with full field rosters', () => {
        const diagram = buildProductsExportDiagram();
        const before = structuredClone(diagram);
        const { snapshot } = buildCheckAnalysisSnapshot(diagram);
        const products = snapshot.tables.find(
            (table) => table.id === 'products'
        );

        expect(products?.fields.map((field) => field.id)).toEqual([
            FIELD_IDS.productsId,
            FIELD_IDS.productsPrice,
            FIELD_IDS.productsDiscount,
            FIELD_IDS.productsStatus,
            FIELD_IDS.productsCategoryId,
        ]);
        expect(
            products?.checks.some((check) => check.id === CHECK_IDS.constant)
        ).toBe(true);
        expect(snapshot.tables.some((table) => table.id === 'categories')).toBe(
            false
        );
        expect(diagram).toEqual(before);
    });

    it('disambiguates duplicate occurrence ids deterministically', () => {
        const diagram = buildProductsExportDiagram();
        const products = diagram.tables?.find(
            (table) => table.id === 'products'
        );

        if (!products) {
            throw new Error('missing products');
        }

        products.checkConstraints = [
            ...(products.checkConstraints ?? []),
            {
                id: CHECK_IDS.pricePositive,
                expression: 'price > 0 ',
                createdAt: 1,
            },
        ];

        const { snapshot } = buildCheckAnalysisSnapshot(diagram);
        const table = snapshot.tables.find((entry) => entry.id === 'products');
        const ids = table?.checks
            .filter((check) => check.scope === 'table')
            .map((check) => check.id);

        expect(ids).toContain(CHECK_IDS.pricePositive);
        expect(
            (ids ?? []).some(
                (id) =>
                    id.startsWith('__foxaldb:dup:') &&
                    id.includes(CHECK_IDS.pricePositive)
            )
        ).toBe(true);
    });
});
