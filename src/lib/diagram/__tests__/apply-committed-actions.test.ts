import { describe, expect, it } from 'vitest';
import { DBCustomTypeKind } from '@/lib/domain/db-custom-type';
import { DatabaseType } from '@/lib/domain/database-type';
import type { Diagram } from '@/lib/domain/diagram';
import { applyCommittedActions } from '@/lib/diagram/apply-committed-actions';
import {
    noteCommittedRevision,
    readOnlineConfirmedDocument,
    seedOnlineConfirmedDocument,
    clearOnlineConfirmedDocument,
} from '@/lib/diagram/online-confirmed-document';

const diagram = (): Diagram => ({
    id: '7',
    name: 'Orders',
    databaseType: DatabaseType.POSTGRESQL,
    tables: [
        {
            id: 'users',
            name: 'users',
            x: 0,
            y: 0,
            fields: [
                {
                    id: 'id',
                    name: 'id',
                    type: { id: 'bigint', name: 'bigint' },
                    primaryKey: true,
                    unique: true,
                    nullable: false,
                    createdAt: 1,
                },
                {
                    id: 'email',
                    name: 'email',
                    type: { id: 'text', name: 'text' },
                    primaryKey: false,
                    unique: false,
                    nullable: true,
                    createdAt: 1,
                },
            ],
            indexes: [
                {
                    id: 'pk_users',
                    name: '',
                    unique: true,
                    fieldIds: ['id'],
                    isPrimaryKey: true,
                    createdAt: 1,
                },
            ],
            color: '#fff',
            isView: false,
            createdAt: 1,
        },
    ],
    relationships: [
        {
            id: 'rel-email',
            name: 'email_fk',
            sourceTableId: 'users',
            targetTableId: 'users',
            sourceFieldId: 'email',
            targetFieldId: 'id',
            sourceCardinality: 'many',
            targetCardinality: 'one',
            createdAt: 1,
        },
    ],
    tags: [{ id: 'tag-1', name: 'Backend' }],
    tagAssignments: [
        {
            id: 'assign-1',
            tagId: 'tag-1',
            targetType: 'field',
            targetId: 'email',
        },
    ],
    createdAt: new Date(0),
    updatedAt: new Date(0),
});

describe('canonical committed actions', () => {
    it('applies a field removal together with its relationship and assignment cascade', () => {
        const applied = applyCommittedActions(diagram(), [
            {
                action: 'remove_field',
                data: {
                    tableId: 'users',
                    fieldId: 'email',
                    indexes: [
                        {
                            id: 'pk_users',
                            name: '',
                            unique: true,
                            fieldIds: ['id'],
                            isPrimaryKey: true,
                            createdAt: 1,
                        },
                    ],
                    relationshipIds: ['rel-email'],
                    assignmentIds: ['assign-1'],
                },
            },
        ]);

        expect(applied.needsSnapshot).toBe(false);
        expect(
            applied.diagram.tables?.[0]?.fields.map((field) => field.id)
        ).toEqual(['id']);
        expect(applied.diagram.relationships).toEqual([]);
        expect(applied.diagram.tagAssignments).toEqual([]);
        expect(applied.diagram.tables?.[0]?.indexes[0]?.id).toBe('pk_users');
    });

    it('does not advance a confirmed revision across a gap', () => {
        clearOnlineConfirmedDocument();
        seedOnlineConfirmedDocument({
            diagramId: '7',
            userId: '1',
            diagram: diagram(),
            revision: 10,
            contentHash: 'hash-10',
        });

        expect(
            noteCommittedRevision({
                diagramId: '7',
                revision: 12,
                contentHash: 'hash-12',
                actions: [
                    {
                        action: 'update_diagram_name',
                        data: { name: 'Later' },
                    },
                ],
            })
        ).toBe('buffered');
        expect(readOnlineConfirmedDocument()?.revision).toBe(10);
        expect(readOnlineConfirmedDocument()?.diagram.name).toBe('Orders');

        expect(
            noteCommittedRevision({
                diagramId: '7',
                revision: 11,
                contentHash: 'hash-11',
                actions: [
                    {
                        action: 'update_diagram_name',
                        data: { name: 'Middle' },
                    },
                ],
            })
        ).toBe('applied');
        expect(readOnlineConfirmedDocument()?.revision).toBe(12);
        expect(readOnlineConfirmedDocument()?.diagram.name).toBe('Later');
    });

    it('refuses a snapshot older than the confirmed revision', () => {
        clearOnlineConfirmedDocument();
        seedOnlineConfirmedDocument({
            diagramId: '7',
            userId: '1',
            diagram: diagram(),
            revision: 4,
            contentHash: 'hash-4',
        });

        expect(
            noteCommittedRevision({
                diagramId: '7',
                revision: 3,
                contentHash: 'hash-3',
                actions: [
                    {
                        action: 'update_diagram_name',
                        data: { name: 'Old' },
                    },
                ],
            })
        ).toBe('duplicate');
        expect(readOnlineConfirmedDocument()?.diagram.name).toBe('Orders');
    });
});

const base = (): Diagram => diagram();

describe.each([
    [
        'add_index',
        [
            {
                action: 'add_index',
                data: {
                    tableId: 'users',
                    index: {
                        id: 'ix_email',
                        name: 'users_email',
                        unique: true,
                        fieldIds: ['email'],
                        isPrimaryKey: false,
                        createdAt: 2,
                    },
                },
            },
        ],
        (next: Diagram) => next.tables?.[0]?.indexes.map((index) => index.id),
        ['pk_users', 'ix_email'],
    ],
    [
        'add_check_constraint',
        [
            {
                action: 'add_check_constraint',
                data: {
                    tableId: 'users',
                    constraint: {
                        id: 'chk1',
                        name: 'email_required',
                        expression: 'email IS NOT NULL',
                    },
                },
            },
        ],
        (next: Diagram) =>
            next.tables?.[0]?.checkConstraints?.map((item) => item.id),
        ['chk1'],
    ],
    [
        'update_database',
        [
            {
                action: 'update_database',
                data: {
                    databaseType: DatabaseType.MYSQL,
                    databaseEdition: '8.0',
                },
            },
        ],
        (next: Diagram) => [next.databaseType, next.databaseEdition],
        [DatabaseType.MYSQL, '8.0'],
    ],
    [
        'parentAreaId',
        [
            {
                action: 'update_table',
                data: { id: 'users', table: { parentAreaId: 'area-main' } },
            },
        ],
        (next: Diagram) => next.tables?.[0]?.parentAreaId,
        'area-main',
    ],
    [
        'add_custom_types',
        [
            {
                action: 'add_custom_types',
                data: {
                    customTypes: [
                        {
                            id: 'status',
                            name: 'status',
                            kind: DBCustomTypeKind.enum,
                            values: ['open', 'closed'],
                        },
                    ],
                },
            },
        ],
        (next: Diagram) => next.customTypes?.map((item) => item.id),
        ['status'],
    ],
] as const)('canonical %s application', (_label, actions, read, expected) => {
    it('matches the server operation contract', () => {
        const applied = applyCommittedActions(base(), actions);
        expect(applied.needsSnapshot).toBe(false);
        expect(read(applied.diagram)).toEqual(expected);
    });
});
