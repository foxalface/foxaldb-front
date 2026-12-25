import { DatabaseType } from '../../database-type';
import type { DBField } from '../../db-field';
import type { DBRelationship } from '../../db-relationship';
import type { DBTable } from '../../db-table';
import type { Diagram } from '../../diagram';

export const PRODUCTS_TABLE_ID = 'products';
export const CATEGORIES_TABLE_ID = 'categories';
export const LINE_ITEMS_TABLE_ID = 'line_items';

export const FIELD_IDS = {
    productsId: 'products-id',
    productsPrice: 'products-price',
    productsDiscount: 'products-discount',
    productsStatus: 'products-status',
    productsCategoryId: 'products-category-id',
    categoriesId: 'categories-id',
    lineItemsOrderId: 'line-items-order-id',
    lineItemsLineNo: 'line-items-line-no',
} as const;

export const CHECK_IDS = {
    pricePositive: 'ck-price-positive',
    discountLtePrice: 'ck-discount-lte-price',
    coalesceDiscount: 'ck-coalesce-discount',
    lowerStatus: 'ck-lower-status',
    constant: 'ck-constant',
} as const;

const createdAt = new Date('2024-06-01T00:00:00.000Z');

const field = (
    id: string,
    name: string,
    options?: Partial<DBField>
): DBField => ({
    id,
    name,
    type: { id: 'int', name: 'int' },
    primaryKey: false,
    unique: false,
    nullable: true,
    createdAt: 1,
    ...options,
});

const table = (
    overrides: Partial<DBTable> & Pick<DBTable, 'id' | 'name'>
): DBTable => ({
    x: 0,
    y: 0,
    fields: [],
    indexes: [],
    color: '#fff',
    isView: false,
    createdAt: 1,
    ...overrides,
});

const relationship = (
    id: string,
    sourceTableId: string,
    sourceFieldId: string,
    targetTableId: string,
    targetFieldId: string
): DBRelationship => ({
    id,
    name: id,
    sourceTableId,
    targetTableId,
    sourceFieldId,
    targetFieldId,
    sourceCardinality: 'many',
    targetCardinality: 'one',
    createdAt: 1,
});

export const buildProductsExportDiagram = (): Diagram => ({
    id: 'diagram-products',
    name: 'Products export fixture',
    databaseType: DatabaseType.POSTGRESQL,
    tables: [
        table({
            id: CATEGORIES_TABLE_ID,
            name: 'categories',
            schema: 'public',
            fields: [
                field(FIELD_IDS.categoriesId, 'id', {
                    primaryKey: true,
                    unique: true,
                    nullable: false,
                }),
            ],
            indexes: [
                {
                    id: 'categories-pk',
                    name: 'categories_pkey',
                    unique: true,
                    isPrimaryKey: true,
                    fieldIds: [FIELD_IDS.categoriesId],
                    createdAt: 1,
                },
            ],
        }),
        table({
            id: PRODUCTS_TABLE_ID,
            name: 'products',
            schema: 'public',
            x: 100,
            fields: [
                field(FIELD_IDS.productsId, 'id', {
                    primaryKey: true,
                    unique: true,
                    nullable: false,
                }),
                field(FIELD_IDS.productsPrice, 'price', { nullable: false }),
                field(FIELD_IDS.productsDiscount, 'discount', {
                    check: 'discount <= price',
                }),
                field(FIELD_IDS.productsStatus, 'status'),
                field(FIELD_IDS.productsCategoryId, 'category_id'),
            ],
            indexes: [
                {
                    id: 'products-pk',
                    name: 'products_pkey',
                    unique: true,
                    isPrimaryKey: true,
                    fieldIds: [FIELD_IDS.productsId],
                    createdAt: 1,
                },
                {
                    id: 'products-price-idx',
                    name: 'idx_products_price',
                    unique: false,
                    fieldIds: [FIELD_IDS.productsPrice],
                    createdAt: 1,
                },
                {
                    id: 'products-price-discount-idx',
                    name: 'idx_products_price_discount',
                    unique: false,
                    fieldIds: [
                        FIELD_IDS.productsPrice,
                        FIELD_IDS.productsDiscount,
                    ],
                    createdAt: 1,
                },
                {
                    id: 'products-price-discount-unique',
                    name: 'uidx_products_price_discount',
                    unique: true,
                    fieldIds: [
                        FIELD_IDS.productsPrice,
                        FIELD_IDS.productsDiscount,
                    ],
                    createdAt: 1,
                },
            ],
            checkConstraints: [
                {
                    id: CHECK_IDS.pricePositive,
                    expression: 'price > 0',
                    createdAt: 1,
                },
                {
                    id: CHECK_IDS.discountLtePrice,
                    expression: 'discount <= price',
                    createdAt: 1,
                },
                {
                    id: CHECK_IDS.coalesceDiscount,
                    expression: 'COALESCE(discount, 0) <= price',
                    createdAt: 1,
                },
                {
                    id: CHECK_IDS.lowerStatus,
                    expression: "LOWER(status) <> 'price'",
                    createdAt: 1,
                },
                {
                    id: CHECK_IDS.constant,
                    expression: '1 = 1',
                    createdAt: 1,
                },
            ],
        }),
        table({
            id: LINE_ITEMS_TABLE_ID,
            name: 'line_items',
            schema: 'billing',
            fields: [
                field(FIELD_IDS.lineItemsOrderId, 'order_id', {
                    primaryKey: true,
                    nullable: false,
                }),
                field(FIELD_IDS.lineItemsLineNo, 'line_no', {
                    primaryKey: true,
                    nullable: false,
                }),
            ],
            indexes: [
                {
                    id: 'line-items-pk',
                    name: 'line_items_pkey',
                    unique: true,
                    isPrimaryKey: true,
                    fieldIds: [
                        FIELD_IDS.lineItemsOrderId,
                        FIELD_IDS.lineItemsLineNo,
                    ],
                    createdAt: 1,
                },
            ],
        }),
        table({
            id: 'alt-products',
            name: 'products',
            schema: 'staging',
            fields: [
                field('staging-products-id', 'id', {
                    primaryKey: true,
                    unique: true,
                    nullable: false,
                }),
                field('staging-products-price', 'price'),
            ],
            checkConstraints: [
                {
                    id: 'staging-price',
                    expression: 'price > 0',
                    createdAt: 1,
                },
            ],
        }),
    ],
    relationships: [
        relationship(
            'rel-products-categories',
            PRODUCTS_TABLE_ID,
            FIELD_IDS.productsCategoryId,
            CATEGORIES_TABLE_ID,
            FIELD_IDS.categoriesId
        ),
    ],
    notes: [
        {
            id: 'note-products',
            content: 'fixture',
            x: 0,
            y: 0,
            width: 1,
            height: 1,
            color: '#eee',
        },
    ],
    createdAt,
    updatedAt: createdAt,
});

/** Typical resolved analysis for the products table (Phase 2 contract). */
export const productsResolvedAnalysisResponse = {
    databaseType: DatabaseType.POSTGRESQL,
    results: [
        {
            tableId: PRODUCTS_TABLE_ID,
            id: CHECK_IDS.pricePositive,
            scope: 'table' as const,
            status: 'resolved' as const,
            reason: 'ok',
            constant: false,
            fieldIds: [FIELD_IDS.productsPrice],
        },
        {
            tableId: PRODUCTS_TABLE_ID,
            id: CHECK_IDS.discountLtePrice,
            scope: 'table' as const,
            status: 'resolved' as const,
            reason: 'ok',
            constant: false,
            fieldIds: [FIELD_IDS.productsDiscount, FIELD_IDS.productsPrice],
        },
        {
            tableId: PRODUCTS_TABLE_ID,
            id: CHECK_IDS.coalesceDiscount,
            scope: 'table' as const,
            status: 'resolved' as const,
            reason: 'ok',
            constant: false,
            fieldIds: [FIELD_IDS.productsDiscount, FIELD_IDS.productsPrice],
        },
        {
            tableId: PRODUCTS_TABLE_ID,
            id: CHECK_IDS.lowerStatus,
            scope: 'table' as const,
            status: 'resolved' as const,
            reason: 'ok',
            constant: false,
            fieldIds: [FIELD_IDS.productsStatus],
        },
        {
            tableId: PRODUCTS_TABLE_ID,
            id: CHECK_IDS.constant,
            scope: 'table' as const,
            status: 'resolved' as const,
            reason: 'ok',
            constant: true,
            fieldIds: [],
        },
        {
            tableId: PRODUCTS_TABLE_ID,
            id: FIELD_IDS.productsDiscount,
            scope: 'field' as const,
            fieldId: FIELD_IDS.productsDiscount,
            status: 'resolved' as const,
            reason: 'ok',
            constant: false,
            fieldIds: [FIELD_IDS.productsDiscount, FIELD_IDS.productsPrice],
        },
        {
            tableId: 'alt-products',
            id: 'staging-price',
            scope: 'table' as const,
            status: 'resolved' as const,
            reason: 'ok',
            constant: false,
            fieldIds: ['staging-products-price'],
        },
    ],
};
