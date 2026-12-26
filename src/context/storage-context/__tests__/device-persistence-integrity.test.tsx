import 'fake-indexeddb/auto';
import React from 'react';
import { renderHook } from '@testing-library/react';
import Dexie from 'dexie';
import { afterEach, describe, expect, it } from 'vitest';
import { useStorage } from '@/hooks/use-storage';
import { findGuestLocalDiagramId } from '@/lib/diagram/find-guest-local-diagram-id';
import { DatabaseType } from '@/lib/domain/database-type';
import type { Diagram } from '@/lib/domain/diagram';
import type { DBTable } from '@/lib/domain/db-table';
import { DBCustomTypeKind } from '@/lib/domain/db-custom-type';
import {
    canonicalSavedFilterDefinition,
    type DiagramSavedFilter,
} from '@/lib/domain/diagram-saved-filter';
import { createFilterGroup } from '@/lib/domain/filter-expression';
import type { FilterCondition } from '@/lib/domain/filter-expression';
import { StorageProvider } from '../storage-provider';
import {
    CHART_DB_SCHEMA_VERSION,
    chartDbV13Stores,
    chartDbV16Stores,
    chartDbV17Stores,
} from '../chart-db-schema';

const createdAt = new Date('2026-01-01T00:00:00.000Z');
const updatedAt = new Date('2026-01-02T00:00:00.000Z');
const openedDatabases: string[] = [];

const uniqueDatabaseName = (): string => {
    const name = `foxaldb-device-${crypto.randomUUID()}`;
    openedDatabases.push(name);
    return name;
};

const renderStorage = (databaseName: string) => {
    const wrapper = ({ children }: React.PropsWithChildren) => (
        <StorageProvider databaseName={databaseName}>
            {children}
        </StorageProvider>
    );

    return renderHook(() => useStorage(), { wrapper });
};

const nameCondition = (id: string, value: string): FilterCondition => ({
    kind: 'condition',
    id,
    target: 'table',
    property: 'name',
    operator: 'is',
    value,
});

const nestedSavedFilter = (): DiagramSavedFilter => ({
    id: 'filter-nested',
    name: 'Unicode 表',
    expression: createFilterGroup(
        'and',
        [
            nameCondition('cond-users', 'users'),
            createFilterGroup(
                'or',
                [
                    nameCondition('cond-orders', 'orders'),
                    nameCondition('cond-items', 'items'),
                ],
                'group-or'
            ),
        ],
        'group-root'
    ),
});

const representativeDiagram = (): Diagram => {
    const users: DBTable = {
        id: 'table-users',
        name: 'пользователи',
        schema: 'public',
        x: 120,
        y: 80,
        width: 280,
        color: '#8eb7ff',
        isView: false,
        createdAt: 1,
        order: 0,
        expanded: true,
        parentAreaId: 'area-1',
        comments: 'таблица пользователей',
        checkConstraints: [
            {
                id: 'chk-users',
                expression: "email <> '' AND status IN ('active', '0')",
                createdAt: 1,
            },
        ],
        fields: [
            {
                id: 'field-id',
                name: 'id',
                type: { id: 'int', name: 'int' },
                primaryKey: true,
                unique: true,
                nullable: false,
                increment: true,
                createdAt: 1,
                default: '0',
            },
            {
                id: 'field-email',
                name: 'email',
                type: { id: 'varchar', name: 'varchar' },
                primaryKey: false,
                unique: true,
                nullable: false,
                createdAt: 2,
                characterMaximumLength: '255',
                default: '',
                check: "email LIKE '%@%'",
            },
            {
                id: 'field-score',
                name: 'score',
                type: { id: 'int', name: 'int' },
                primaryKey: false,
                unique: false,
                nullable: true,
                createdAt: 3,
                default: '0',
            },
            {
                id: 'field-active',
                name: 'active',
                type: { id: 'boolean', name: 'boolean' },
                primaryKey: false,
                unique: false,
                nullable: false,
                createdAt: 4,
                default: 'false',
            },
            {
                id: 'field-missing-default',
                name: 'missing_default',
                type: { id: 'text', name: 'text' },
                primaryKey: false,
                unique: false,
                nullable: true,
                createdAt: 5,
            },
            {
                id: 'field-null-default',
                name: 'null_default',
                type: { id: 'text', name: 'text' },
                primaryKey: false,
                unique: false,
                nullable: true,
                createdAt: 6,
                default: null,
            },
            {
                id: 'field-space-default',
                name: 'space_default',
                type: { id: 'text', name: 'text' },
                primaryKey: false,
                unique: false,
                nullable: true,
                createdAt: 7,
                default: '  ',
            },
        ],
        indexes: [
            {
                id: 'idx-pk',
                name: '',
                unique: true,
                fieldIds: ['field-id'],
                createdAt: 1,
                isPrimaryKey: true,
            },
            {
                id: 'idx-email',
                name: 'users_email_idx',
                unique: true,
                fieldIds: ['field-email'],
                createdAt: 2,
                type: 'btree',
            },
            {
                id: 'idx-composite',
                name: 'users_email_score_idx',
                unique: false,
                fieldIds: ['field-email', 'field-score'],
                createdAt: 3,
            },
        ],
    };

    const orders: DBTable = {
        id: 'table-orders',
        name: 'orders',
        schema: 'public',
        x: 420,
        y: 80,
        color: '#ffe08e',
        isView: false,
        createdAt: 2,
        order: 1,
        fields: [
            {
                id: 'field-order-id',
                name: 'id',
                type: { id: 'int', name: 'int' },
                primaryKey: true,
                unique: true,
                nullable: false,
                createdAt: 1,
            },
            {
                id: 'field-user-id',
                name: 'user_id',
                type: { id: 'int', name: 'int' },
                primaryKey: false,
                unique: false,
                nullable: false,
                createdAt: 2,
            },
        ],
        indexes: [
            {
                id: 'idx-orders-pk',
                name: '',
                unique: true,
                fieldIds: ['field-order-id'],
                createdAt: 1,
                isPrimaryKey: true,
            },
        ],
    };

    const userView: DBTable = {
        id: 'view-active-users',
        name: 'active_users',
        schema: 'public',
        x: 120,
        y: 360,
        color: '#b7e08e',
        isView: true,
        isMaterializedView: false,
        createdAt: 3,
        fields: [
            {
                id: 'field-view-email',
                name: 'email',
                type: { id: 'varchar', name: 'varchar' },
                primaryKey: false,
                unique: false,
                nullable: true,
                createdAt: 1,
            },
        ],
        indexes: [],
    };

    return {
        id: 'device-fidelity',
        name: 'Diagramme 図',
        databaseType: DatabaseType.POSTGRESQL,
        tables: [users, orders, userView],
        relationships: [
            {
                id: 'rel-orders-users',
                name: 'orders_user_fk',
                sourceSchema: 'public',
                sourceTableId: 'table-orders',
                targetSchema: 'public',
                targetTableId: 'table-users',
                sourceFieldId: 'field-user-id',
                targetFieldId: 'field-id',
                sourceCardinality: 'many',
                targetCardinality: 'one',
                onDelete: 'cascade',
                onUpdate: 'restrict',
                createdAt: 1,
            },
        ],
        dependencies: [
            {
                id: 'dep-view-users',
                schema: 'public',
                tableId: 'table-users',
                dependentSchema: 'public',
                dependentTableId: 'view-active-users',
                createdAt: 1,
            },
        ],
        areas: [
            {
                id: 'area-1',
                name: 'Identity',
                x: 40,
                y: 40,
                width: 640,
                height: 280,
                color: '#ddeeff',
            },
        ],
        customTypes: [
            {
                id: 'type-status',
                schema: 'public',
                name: 'user_status',
                kind: DBCustomTypeKind.enum,
                values: ['active', '0'],
            },
        ],
        notes: [
            {
                id: 'note-1',
                content: 'Keep CHECK: score >= 0',
                x: 40,
                y: 400,
                width: 200,
                height: 80,
                color: '#fff4cc',
            },
        ],
        tags: [{ id: 'tag-backend', name: 'Backend' }],
        tagAssignments: [
            {
                id: 'assign-users',
                tagId: 'tag-backend',
                targetType: 'table',
                targetId: 'table-users',
            },
        ],
        savedFilters: [nestedSavedFilter()],
        createdAt,
        updatedAt,
    };
};

const loadFullDiagram = async (
    storage: ReturnType<typeof useStorage>,
    id: string
): Promise<Diagram | undefined> =>
    storage.getDiagram(id, {
        includeRelationships: true,
        includeTables: true,
        includeDependencies: true,
        includeAreas: true,
        includeCustomTypes: true,
        includeNotes: true,
    });

const inspectOpenedDatabase = async (databaseName: string) => {
    const db = new Dexie(databaseName);
    await db.open();
    const stores = db.tables.map((table) => table.name).sort();
    const schema = Object.fromEntries(
        db.tables.map((table) => [
            table.name,
            {
                primaryKey:
                    table.schema.primKey.keyPath ?? table.schema.primKey.name,
                indexes: table.schema.indexes.map((index) => index.name).sort(),
            },
        ])
    );
    const verno = db.verno;
    db.close();

    return { verno, stores, schema };
};

afterEach(async () => {
    await Promise.all(
        openedDatabases.splice(0).map((name) => indexedDB.deleteDatabase(name))
    );
});

describe('device persistence integrity', () => {
    it('reopens a representative Device diagram without semantic loss', async () => {
        const databaseName = uniqueDatabaseName();
        const first = renderStorage(databaseName);
        const diagram = representativeDiagram();

        await first.result.current.addDiagram({ diagram });
        first.unmount();

        const second = renderStorage(databaseName);
        const loaded = await loadFullDiagram(second.result.current, diagram.id);

        const users = loaded?.tables?.find(
            (table) => table.id === 'table-users'
        );
        const view = loaded?.tables?.find(
            (table) => table.id === 'view-active-users'
        );

        expect(loaded?.name).toBe('Diagramme 図');
        expect(loaded?.tables?.map((table) => table.id).sort()).toEqual([
            'table-orders',
            'table-users',
            'view-active-users',
        ]);
        expect(users?.fields.map((field) => field.id)).toEqual([
            'field-id',
            'field-email',
            'field-score',
            'field-active',
            'field-missing-default',
            'field-null-default',
            'field-space-default',
        ]);
        expect(users?.fields[0]?.default).toBe('0');
        expect(users?.fields[1]?.default).toBe('');
        expect(users?.fields[1]?.check).toBe("email LIKE '%@%'");
        expect(users?.fields[3]?.default).toBe('false');
        expect(users?.fields[4]).not.toHaveProperty('default');
        expect(users?.fields[5]?.default).toBeNull();
        expect(users?.fields[6]?.default).toBe('  ');
        expect(users?.checkConstraints).toEqual(
            diagram.tables?.[0]?.checkConstraints
        );
        expect(users?.indexes).toEqual(diagram.tables?.[0]?.indexes);
        expect(view?.isView).toBe(true);
        expect(loaded?.relationships).toEqual(
            diagram.relationships?.map((relationship) => ({
                ...relationship,
                diagramId: diagram.id,
            }))
        );
        expect(loaded?.dependencies).toEqual(
            diagram.dependencies?.map((dependency) => ({
                ...dependency,
                diagramId: diagram.id,
            }))
        );
        expect(loaded?.areas).toEqual(
            diagram.areas?.map((area) => ({
                ...area,
                diagramId: diagram.id,
            }))
        );
        expect(loaded?.customTypes).toEqual(
            diagram.customTypes?.map((customType) => ({
                ...customType,
                diagramId: diagram.id,
            }))
        );
        expect(loaded?.notes).toEqual(
            diagram.notes?.map((note) => ({
                ...note,
                diagramId: diagram.id,
            }))
        );
        expect(loaded?.tags).toEqual(diagram.tags);
        expect(loaded?.tagAssignments).toEqual(diagram.tagAssignments);
        expect(loaded?.savedFilters).toEqual(diagram.savedFilters);
        expect(users?.x).toBe(120);
        expect(users?.parentAreaId).toBe('area-1');
        expect(loaded?.createdAt).toEqual(createdAt);
        expect(loaded?.updatedAt).toEqual(updatedAt);
    });

    it('keeps schema version 17 stores, keys, and indexes after reopen', async () => {
        const databaseName = uniqueDatabaseName();
        const storage = renderStorage(databaseName);
        await storage.result.current.addDiagram({
            diagram: representativeDiagram(),
        });
        storage.unmount();

        const inspected = await inspectOpenedDatabase(databaseName);

        expect(CHART_DB_SCHEMA_VERSION).toBe(17);
        expect(inspected.verno).toBe(17);
        expect(inspected.stores).toEqual(Object.keys(chartDbV17Stores).sort());
        expect(inspected.stores).not.toContain('diagram_filters');
        expect(inspected.schema.diagrams.primaryKey).toBe('id');
        expect(inspected.schema.db_tables.primaryKey).toBe('id');
        expect(inspected.schema.online_operation_queue.primaryKey).toBe(
            'sequence'
        );
        expect(inspected.schema.db_tables.indexes).toEqual(
            [
                'color',
                'comment',
                'createdAt',
                'diagramId',
                'fields',
                'indexes',
                'isMaterializedView',
                'isView',
                'name',
                'order',
                'schema',
                'width',
                'x',
                'y',
            ].sort()
        );
        expect(inspected.schema.tags.indexes).toEqual(
            ['diagramId', 'name'].sort()
        );
        expect(inspected.schema.online_operation_queue.indexes).toEqual(
            [
                '[diagramId+status]',
                'clientOperationId',
                'diagramId',
                'status',
                'userId',
            ].sort()
        );
    });

    it('updates, saves again, deletes, and reloads Device diagrams', async () => {
        const databaseName = uniqueDatabaseName();
        const first = renderStorage(databaseName);
        const diagram = representativeDiagram();
        await first.result.current.addDiagram({ diagram });

        await first.result.current.updateDiagram({
            id: diagram.id,
            attributes: {
                name: 'Renamed 図',
                updatedAt: new Date('2026-01-03T00:00:00.000Z'),
            },
        });
        await first.result.current.putTable({
            diagramId: diagram.id,
            table: {
                ...diagram.tables![0],
                name: 'users_v2',
                x: 200,
            },
        });
        await first.result.current.updateDiagram({
            id: diagram.id,
            attributes: {
                updatedAt: new Date('2026-01-04T00:00:00.000Z'),
            },
        });
        first.unmount();

        const second = renderStorage(databaseName);
        const loaded = await loadFullDiagram(second.result.current, diagram.id);
        const users = loaded?.tables?.find(
            (table) => table.id === 'table-users'
        );
        expect(loaded?.name).toBe('Renamed 図');
        expect(users?.name).toBe('users_v2');
        expect(users?.x).toBe(200);
        expect(loaded?.updatedAt).toEqual(new Date('2026-01-04T00:00:00.000Z'));

        await second.result.current.deleteDiagram(diagram.id);
        second.unmount();

        const third = renderStorage(databaseName);
        expect(
            await third.result.current.getDiagram(diagram.id)
        ).toBeUndefined();
        expect(await third.result.current.listDiagrams()).toEqual([]);
    });

    it('rolls back a failed tag transaction without writing a partial assignment', async () => {
        const databaseName = uniqueDatabaseName();
        const { result } = renderStorage(databaseName);
        const diagram = representativeDiagram();
        await result.current.addDiagram({ diagram });

        await expect(
            result.current.createTagAndAssign({
                diagramId: diagram.id,
                tag: { id: 'tag-dup', name: 'Backend' },
                assignment: {
                    id: 'assign-dup',
                    tagId: 'tag-dup',
                    targetType: 'table',
                    targetId: 'table-orders',
                },
                updatedAt: new Date('2026-01-05T00:00:00.000Z'),
            })
        ).rejects.toThrow('duplicate_tag_name');

        const loaded = await loadFullDiagram(result.current, diagram.id);
        expect(loaded?.tags).toEqual([{ id: 'tag-backend', name: 'Backend' }]);
        expect(loaded?.tagAssignments).toEqual(diagram.tagAssignments);
        expect(loaded?.updatedAt).toEqual(updatedAt);
    });

    it('resolves the guest Device diagram from real Dexie storage', async () => {
        const databaseName = uniqueDatabaseName();
        const { result } = renderStorage(databaseName);
        await result.current.addDiagram({ diagram: representativeDiagram() });

        await expect(
            findGuestLocalDiagramId(() => result.current.listDiagrams())
        ).resolves.toBe('device-fidelity');
    });

    it('upgrades a version 13 Device database without recreating stored diagrams', async () => {
        const databaseName = uniqueDatabaseName();
        const legacy = new Dexie(databaseName);
        legacy.version(13).stores(chartDbV13Stores);
        await legacy.open();
        await legacy.table('diagrams').add({
            id: 'legacy-13',
            name: 'Legacy 13',
            databaseType: DatabaseType.SQLITE,
            createdAt,
            updatedAt,
            savedFilters: [],
        });
        await legacy.table('db_tables').add({
            id: 'legacy-table',
            diagramId: 'legacy-13',
            name: 'legacy_users',
            x: 10,
            y: 20,
            fields: [
                {
                    id: 'legacy-field',
                    name: 'id',
                    type: { id: 'int', name: 'int' },
                    primaryKey: true,
                    unique: true,
                    nullable: false,
                    createdAt: 1,
                },
            ],
            indexes: [],
            color: '#8eb7ff',
            createdAt: 1,
            isView: false,
        });
        await legacy.table('diagram_filters').put({
            diagramId: 'legacy-13',
            tableIds: ['legacy-table'],
            schemasIds: [],
        });
        legacy.close();

        const { result } = renderStorage(databaseName);
        const loaded = await loadFullDiagram(result.current, 'legacy-13');
        expect(loaded?.name).toBe('Legacy 13');
        expect(loaded?.tables?.[0]?.name).toBe('legacy_users');
        expect(loaded?.tags).toEqual([]);
        expect(loaded?.tagAssignments).toEqual([]);

        const inspected = await inspectOpenedDatabase(databaseName);
        expect(inspected.verno).toBe(17);
        expect(inspected.stores).not.toContain('diagram_filters');
        expect(inspected.stores).toContain('tags');
        expect(inspected.stores).toContain('online_operation_queue');
    });

    it('upgrades a version 16 tag store while preserving tag rows', async () => {
        const databaseName = uniqueDatabaseName();
        const legacy = new Dexie(databaseName);
        legacy.version(16).stores(chartDbV16Stores);
        await legacy.open();
        await legacy.table('diagrams').add({
            id: 'legacy-16',
            name: 'Legacy 16',
            databaseType: DatabaseType.GENERIC,
            createdAt,
            updatedAt,
        });
        await legacy.table('tags').add({
            id: 'tag-legacy',
            diagramId: 'legacy-16',
            name: 'Ops',
            color: '#ff00aa',
        });
        legacy.close();

        const { result } = renderStorage(databaseName);
        const loaded = await result.current.getDiagram('legacy-16');
        expect(loaded?.tags).toEqual([{ id: 'tag-legacy', name: 'Ops' }]);

        const inspected = await inspectOpenedDatabase(databaseName);
        expect(inspected.verno).toBe(17);
        expect(inspected.schema.tags.indexes).toEqual(
            ['diagramId', 'name'].sort()
        );
        expect(inspected.stores).toContain('online_operation_queue');
    });

    it('transforms version 1 string field types during the historical upgrade path', async () => {
        const databaseName = uniqueDatabaseName();
        const legacy = new Dexie(databaseName);
        legacy.version(1).stores({
            diagrams: '++id, name, databaseType, createdAt, updatedAt',
            db_tables:
                '++id, diagramId, name, x, y, fields, indexes, color, createdAt, width',
            db_relationships:
                '++id, diagramId, name, sourceTableId, targetTableId, sourceFieldId, targetFieldId, type, createdAt',
            config: '++id, defaultDiagramId',
        });
        await legacy.open();
        await legacy.table('diagrams').add({
            id: 'legacy-1',
            name: 'Legacy 1',
            databaseType: DatabaseType.GENERIC,
            createdAt,
            updatedAt,
        });
        await legacy.table('db_tables').add({
            id: 'legacy-v1-table',
            diagramId: 'legacy-1',
            name: 'legacy',
            x: 0,
            y: 0,
            fields: [
                {
                    id: 'legacy-v1-field',
                    name: 'title',
                    type: 'character varying',
                    primaryKey: false,
                    unique: false,
                    nullable: true,
                    createdAt: 1,
                },
            ],
            indexes: [],
            color: '#8eb7ff',
            createdAt: 1,
        });
        legacy.close();

        const { result } = renderStorage(databaseName);
        const loaded = await loadFullDiagram(result.current, 'legacy-1');
        expect(loaded?.tables?.[0]?.fields[0]?.type).toEqual({
            id: 'character_varying',
            name: 'character varying',
        });
        expect((await inspectOpenedDatabase(databaseName)).verno).toBe(17);
    });

    it('does not persist saved-filter writes when the diagram is missing', async () => {
        const databaseName = uniqueDatabaseName();
        const { result } = renderStorage(databaseName);
        const filter = nestedSavedFilter();

        await expect(
            result.current.addSavedFilters({
                diagramId: 'missing',
                filters: [filter],
                updatedAt,
            })
        ).rejects.toThrow('missing_diagram');

        expect(await result.current.listDiagrams()).toEqual([]);
        expect(canonicalSavedFilterDefinition(filter).length).toBeGreaterThan(
            0
        );
    });
});
