import { describe, expect, it } from 'vitest';
import { DatabaseType } from '../database-type';
import type { Diagram } from '../diagram';
import type { DBTable } from '../db-table';
import { createFilterGroup, type FilterCondition } from '../filter-expression';
import { projectStructuralExport } from '../structural-export-projection';
import {
    buildJsonExportDiagram,
    finalizeJsonExportDiagram,
} from '../json-export-projection';
import {
    buildJsonExportOutput,
    diagramToJSONOutput,
} from '@/lib/export-import-utils';
import { importDiagramFromJson } from '@/lib/import/import-diagram-from-json';

const createdAt = new Date('2024-01-01T00:00:00.000Z');

const field = (
    id: string,
    name: string,
    primaryKey = false
): DBTable['fields'][number] => ({
    id,
    name,
    type: { id: 'bigint', name: 'bigint' },
    primaryKey,
    unique: primaryKey,
    nullable: !primaryKey,
    createdAt: 1,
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

const tagCondition = (
    target: FilterCondition['target'],
    tagId: string
): FilterCondition => ({
    kind: 'condition',
    id: `${target}-${tagId}`,
    target,
    property: 'tag',
    operator: 'is_any_of',
    value: [tagId],
});

const projectStructural = (
    diagram: Diagram,
    expression: Parameters<typeof projectStructuralExport>[1]
): Diagram => {
    const result = projectStructuralExport(diagram, expression);

    if (result.status !== 'ready') {
        throw new Error(result.status);
    }

    return result.diagram;
};

const buildCatalogDiagram = (): Diagram => ({
    id: 'diagram-source',
    name: 'Catalog',
    databaseType: DatabaseType.POSTGRESQL,
    tables: [
        table({
            id: 'users',
            name: 'users',
            schema: 'public',
            parentAreaId: 'area-backend',
            fields: [
                field('users-id', 'id', true),
                field('users-email', 'email'),
            ],
        }),
        table({
            id: 'orders',
            name: 'orders',
            parentAreaId: 'area-shop',
            fields: [
                field('orders-id', 'id', true),
                field('orders-user-id', 'user_id'),
                field('orders-note', 'note'),
            ],
        }),
        table({
            id: 'products',
            name: 'products',
            fields: [field('products-id', 'id', true)],
        }),
    ],
    relationships: [
        {
            id: 'rel-orders-users',
            name: 'orders_users',
            sourceTableId: 'orders',
            targetTableId: 'users',
            sourceFieldId: 'orders-user-id',
            targetFieldId: 'users-id',
            sourceCardinality: 'many',
            targetCardinality: 'one',
            createdAt: 1,
        },
    ],
    areas: [
        {
            id: 'area-backend',
            name: 'Backend',
            x: 0,
            y: 0,
            width: 10,
            height: 10,
            color: '#111',
        },
        {
            id: 'area-shop',
            name: 'Shop',
            x: 0,
            y: 0,
            width: 10,
            height: 10,
            color: '#222',
        },
        {
            id: 'area-empty',
            name: 'Empty',
            x: 0,
            y: 0,
            width: 10,
            height: 10,
            color: '#333',
        },
    ],
    notes: [
        {
            id: 'note-keep',
            content: 'Keep me',
            x: 1,
            y: 2,
            width: 3,
            height: 4,
            color: '#fff',
        },
    ],
    tags: [
        { id: 'tag-backend', name: 'Backend' },
        { id: 'tag-auth', name: 'Authentication' },
        { id: 'tag-pii', name: 'PII' },
        { id: 'tag-commerce', name: 'Commerce' },
        { id: 'tag-catalog', name: 'Catalog' },
    ],
    tagAssignments: [
        {
            id: 'a-users-backend',
            tagId: 'tag-backend',
            targetType: 'table',
            targetId: 'users',
        },
        {
            id: 'a-users-auth',
            tagId: 'tag-auth',
            targetType: 'table',
            targetId: 'users',
        },
        {
            id: 'a-users-pii',
            tagId: 'tag-pii',
            targetType: 'table',
            targetId: 'users',
        },
        {
            id: 'a-orders-backend',
            tagId: 'tag-backend',
            targetType: 'table',
            targetId: 'orders',
        },
        {
            id: 'a-orders-commerce',
            tagId: 'tag-commerce',
            targetType: 'table',
            targetId: 'orders',
        },
        {
            id: 'a-products-catalog',
            tagId: 'tag-catalog',
            targetType: 'table',
            targetId: 'products',
        },
        {
            id: 'a-products-commerce',
            tagId: 'tag-commerce',
            targetType: 'table',
            targetId: 'products',
        },
    ],
    savedFilters: [
        {
            id: 'saved-backend',
            name: 'Backend',
            expression: createFilterGroup(
                'and',
                [tagCondition('table', 'tag-backend')],
                'sf-backend'
            ),
        },
        {
            id: 'saved-catalog-only',
            name: 'Catalog only',
            expression: createFilterGroup(
                'and',
                [tagCondition('table', 'tag-catalog')],
                'sf-catalog'
            ),
        },
        {
            id: 'saved-missing-area',
            name: 'Missing area',
            expression: createFilterGroup(
                'and',
                [
                    {
                        kind: 'condition',
                        id: 'area-missing',
                        target: 'table',
                        property: 'area',
                        operator: 'is_any_of',
                        value: ['area-empty'],
                    },
                ],
                'sf-area'
            ),
        },
        {
            id: 'saved-zero',
            name: 'Zero match valid',
            expression: createFilterGroup(
                'and',
                [
                    {
                        kind: 'condition',
                        id: 'name-none',
                        target: 'table',
                        property: 'name',
                        operator: 'is',
                        value: '__no_such_table__',
                    },
                ],
                'sf-zero'
            ),
        },
    ],
    createdAt,
    updatedAt: createdAt,
});

describe('json export projection', () => {
    it('returns the source diagram unchanged when export is unrestricted', () => {
        const source = buildCatalogDiagram();

        expect(buildJsonExportDiagram(source, null, false)).toBe(source);
        expect(buildJsonExportOutput(source, null, false)).toBe(
            diagramToJSONOutput(source)
        );
    });

    it('does not mutate the source diagram', () => {
        const source = buildCatalogDiagram();
        const snapshot = structuredClone(source);
        const structural = projectStructural(
            source,
            createFilterGroup('and', [tagCondition('table', 'tag-backend')])
        );

        finalizeJsonExportDiagram(source, structural);

        expect(source).toEqual(snapshot);
    });

    it('retains unrelated tags on kept entities and drops unused tags', () => {
        const source = buildCatalogDiagram();
        const structural = projectStructural(
            source,
            createFilterGroup('and', [tagCondition('table', 'tag-backend')])
        );
        const finalized = finalizeJsonExportDiagram(source, structural);

        expect(finalized.tables?.map((item) => item.name).sort()).toEqual([
            'orders',
            'users',
        ]);
        expect(finalized.tags?.map((item) => item.id).sort()).toEqual([
            'tag-auth',
            'tag-backend',
            'tag-commerce',
            'tag-pii',
        ]);
        expect(finalized.tags?.some((tag) => tag.id === 'tag-catalog')).toBe(
            false
        );
    });

    it('keeps only areas referenced by retained tables and clears dangling parentAreaId', () => {
        const source = buildCatalogDiagram();
        const structural = projectStructural(
            source,
            createFilterGroup('and', [tagCondition('table', 'tag-backend')])
        );
        const finalized = finalizeJsonExportDiagram(source, structural);

        expect(finalized.areas?.map((area) => area.id).sort()).toEqual([
            'area-backend',
            'area-shop',
        ]);
        expect(
            finalized.tables?.find((item) => item.id === 'users')?.parentAreaId
        ).toBe('area-backend');
    });

    it('preserves all notes in filtered exports', () => {
        const source = buildCatalogDiagram();
        const structural = projectStructural(
            source,
            createFilterGroup('and', [tagCondition('table', 'tag-catalog')])
        );
        const finalized = finalizeJsonExportDiagram(source, structural);

        expect(finalized.notes).toEqual(source.notes);
    });

    it('retains valid saved filters and excludes invalid definitions', () => {
        const source = buildCatalogDiagram();
        const structural = projectStructural(
            source,
            createFilterGroup('and', [tagCondition('table', 'tag-backend')])
        );
        const finalized = finalizeJsonExportDiagram(source, structural);
        const ids = finalized.savedFilters?.map((filter) => filter.id).sort();

        expect(ids).toEqual(['saved-backend', 'saved-zero']);
    });

    it('returns empty serialized output for zero-match filtered exports', () => {
        const source = buildCatalogDiagram();
        const structural = projectStructural(
            source,
            createFilterGroup(
                'and',
                [
                    {
                        kind: 'condition',
                        id: 'name-none',
                        target: 'table',
                        property: 'name',
                        operator: 'is',
                        value: '__no_such_table__',
                    },
                ],
                'custom-zero'
            )
        );

        expect(buildJsonExportOutput(source, structural, true)).toBe('');
    });

    it('round-trips through production JSON import', () => {
        const source = buildCatalogDiagram();
        const structural = projectStructural(
            source,
            createFilterGroup('and', [tagCondition('table', 'tag-backend')])
        );
        const json = buildJsonExportOutput(source, structural, true);
        const imported = importDiagramFromJson(json, DatabaseType.POSTGRESQL);

        expect(imported.tables?.map((item) => item.name).sort()).toEqual([
            'orders',
            'users',
        ]);
        expect(imported.relationships).toHaveLength(1);
        expect(imported.relationships?.[0]?.sourceTableId).not.toBe('orders');
        const importedOrders = imported.tables?.find(
            (item) => item.name === 'orders'
        );
        const importedUsers = imported.tables?.find(
            (item) => item.name === 'users'
        );
        const rel = imported.relationships?.[0];

        expect(importedOrders && importedUsers && rel).toBeTruthy();
        expect(rel?.sourceTableId).toBe(importedOrders?.id);
        expect(rel?.targetTableId).toBe(importedUsers?.id);
        expect(imported.tags?.some((tag) => tag.name === 'Backend')).toBe(true);
        expect(imported.savedFilters?.some((f) => f.name === 'Backend')).toBe(
            true
        );
        expect(imported.notes).toHaveLength(1);
    });
});
