import { describe, expect, it } from 'vitest';
import { DatabaseType } from '@/lib/domain/database-type';
import type { Diagram } from '@/lib/domain/diagram';
import type { DBField } from '@/lib/domain/db-field';
import type { DBRelationship } from '@/lib/domain/db-relationship';
import type { DBTable } from '@/lib/domain/db-table';
import type { DBCustomType } from '@/lib/domain/db-custom-type';
import { DBCustomTypeKind } from '@/lib/domain/db-custom-type';
import type { DBIndex } from '@/lib/domain/db-index';
import type { DBCheckConstraint } from '@/lib/domain/db-check-constraint';
import type { DBDependency } from '@/lib/domain/db-dependency';
import type { DiffOperation } from '../../diff-types';
import {
    buildOperationSelectionGraph,
    effectiveSelectionFromIntent,
    initialOperationSelection,
    selectedOperationIdsInCompareOrder,
} from '../../operation-selection';
import { buildSchemaMergePreview } from '../build-schema-merge-preview';
import { previewFieldId, previewTableId } from '../preview-id';
import { fieldIdentityKey, tableIdentityKey } from '../identity-key';
import {
    placementRectFromTable,
    PREVIEW_PLACEMENT_COLUMN_GAP,
    PREVIEW_PLACEMENT_VERTICAL_GAP,
    rectanglesOverlap,
} from '../preview-placement';
import { calcTableHeight } from '@/lib/domain/db-table';

const field = (
    id: string,
    name: string,
    overrides: Partial<DBField> = {}
): DBField => ({
    id,
    name,
    type: { id: 'varchar', name: 'varchar' },
    primaryKey: false,
    unique: false,
    nullable: true,
    createdAt: 0,
    ...overrides,
});

const table = (
    id: string,
    name: string,
    options: {
        schema?: string | null;
        x?: number;
        y?: number;
        fields?: DBField[];
        indexes?: DBIndex[];
        checkConstraints?: DBCheckConstraint[] | null;
        isView?: boolean;
        width?: number;
    } = {}
): DBTable => ({
    id,
    name,
    schema: options.schema ?? 'public',
    x: options.x ?? 0,
    y: options.y ?? 0,
    width: options.width ?? 280,
    fields: options.fields ?? [],
    indexes: options.indexes ?? [],
    checkConstraints: options.checkConstraints,
    color: '#8eb7ff',
    isView: options.isView ?? false,
    createdAt: 0,
});

const diagram = (
    tables: DBTable[] = [],
    relationships: DBRelationship[] = [],
    customTypes: DBCustomType[] = [],
    dependencies: DBDependency[] = []
): Diagram => ({
    id: 'd1',
    name: 'Test',
    databaseType: DatabaseType.POSTGRESQL,
    tables,
    relationships,
    customTypes,
    dependencies,
    createdAt: new Date(0),
    updatedAt: new Date(0),
});

const op = (value: DiffOperation): DiffOperation => value;

const build = (
    baseDiagram: Diagram,
    incomingDiagram: Diagram,
    operations: DiffOperation[],
    selected: string[]
) =>
    buildSchemaMergePreview({
        baseDiagram,
        incomingDiagram,
        operations,
        selectedOperationIds: new Set(selected),
        viewsCompared: true,
        defaultSchema: 'public',
    });

describe('buildSchemaMergePreview', () => {
    it('returns base diagram with empty decorations when nothing is selected', () => {
        const base = diagram([
            table('t1', 'users', { fields: [field('f1', 'email')] }),
        ]);
        const incoming = diagram();

        const result = build(base, incoming, [], []);

        expect(result.decorations).toEqual({
            tables: {},
            fields: {},
            relationships: {},
        });
        expect(result.diagram.tables?.[0]?.name).toBe('users');
        expect(result.diagram.tables?.[0]?.x).toBe(0);
    });

    it('does not mutate inputs', () => {
        const base = diagram([table('t1', 'users')]);
        const incoming = diagram([table('i1', 'invoices')]);
        const operations = [
            op({
                id: 'add-invoices',
                category: 'table',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: { kind: 'table', schema: 'public', name: 'invoices' },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
        ];

        const baseBefore = structuredClone(base);
        const incomingBefore = structuredClone(incoming);

        build(base, incoming, operations, ['add-invoices']);

        expect(base).toEqual(baseBefore);
        expect(incoming).toEqual(incomingBefore);
    });

    it('adds a selected table with deterministic preview id and placement', () => {
        const base = diagram([
            table('t1', 'users', { x: 100, y: 50, width: 280 }),
        ]);
        const incoming = diagram([
            table('incoming-id', 'invoices', {
                fields: [field('incoming-field', 'id', { primaryKey: true })],
            }),
        ]);
        const identity = {
            kind: 'table' as const,
            schema: 'public',
            name: 'invoices',
        };
        const operations = [
            op({
                id: 'add-table',
                category: 'table',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity,
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
        ];

        const first = build(base, incoming, operations, ['add-table']);
        const second = build(base, incoming, operations, ['add-table']);

        const added = first.diagram.tables?.find(
            (item) => item.name === 'invoices'
        );
        expect(added?.id).toBe(previewTableId(tableIdentityKey(identity)));
        expect(added?.id).not.toBe('incoming-id');
        expect(added?.x).toBe(100 + 280 + PREVIEW_PLACEMENT_COLUMN_GAP);
        expect(added?.y).toBe(50);
        expect(added?.fields).toEqual([]);
        expect(first.decorations.tables[added!.id]?.change).toBe('add');
        expect(base.tables?.[0]?.x).toBe(100);
        expect(
            second.diagram.tables?.find((t) => t.name === 'invoices')?.id
        ).toBe(added?.id);
    });

    it('omits unselected table add', () => {
        const base = diagram();
        const incoming = diagram([table('i1', 'invoices')]);
        const operations = [
            op({
                id: 'add-table',
                category: 'table',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: { kind: 'table', schema: 'public', name: 'invoices' },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
        ];

        const result = build(base, incoming, operations, []);

        expect(result.diagram.tables).toHaveLength(0);
    });

    it('does not duplicate fields when table add and field adds are both selected', () => {
        const base = diagram();
        const incoming = diagram([
            table('i1', 'invoices', {
                fields: [field('if1', 'id'), field('if2', 'amount')],
            }),
        ]);
        const operations = [
            op({
                id: 'add-table',
                category: 'table',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: { kind: 'table', schema: 'public', name: 'invoices' },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'add-field-id',
                category: 'field',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'field',
                    schema: 'public',
                    table: 'invoices',
                    name: 'id',
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: ['add-table'],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'add-field-amount',
                category: 'field',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'field',
                    schema: 'public',
                    table: 'invoices',
                    name: 'amount',
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: ['add-table'],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
        ];

        const result = build(base, incoming, operations, [
            'add-table',
            'add-field-id',
            'add-field-amount',
        ]);
        const invoices = result.diagram.tables?.find(
            (t) => t.name === 'invoices'
        );

        expect(invoices?.fields).toHaveLength(2);
    });

    it('adds a field to an existing parent', () => {
        const base = diagram([
            table('t1', 'users', { fields: [field('f1', 'id')] }),
        ]);
        const incoming = diagram([
            table('i1', 'users', {
                fields: [field('if1', 'id'), field('if2', 'nickname')],
            }),
        ]);
        const fieldIdentity = {
            kind: 'field' as const,
            schema: 'public',
            table: 'users',
            name: 'nickname',
        };
        const operations = [
            op({
                id: 'add-field',
                category: 'field',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: fieldIdentity,
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
        ];

        const result = build(base, incoming, operations, ['add-field']);
        const users = result.diagram.tables?.[0];

        expect(users?.fields).toHaveLength(2);
        const added = users?.fields.find((f) => f.name === 'nickname');
        expect(added?.id).toBe(previewFieldId(fieldIdentityKey(fieldIdentity)));
        expect(result.decorations.fields[added!.id]?.change).toBe('add');
    });

    it('applies selected field modify and keeps unselected modify at base value', () => {
        const base = diagram([
            table('t1', 'users', {
                fields: [field('f1', 'email', { nullable: false })],
            }),
        ]);
        const incoming = diagram();
        const operations = [
            op({
                id: 'modify-field',
                category: 'field',
                type: 'modify',
                entityId: 'f1',
                renameTo: null,
                identity: {
                    kind: 'field',
                    schema: 'public',
                    table: 'users',
                    name: 'email',
                },
                before: null,
                after: null,
                changes: [
                    {
                        attribute: 'nullable',
                        before: false,
                        after: true,
                    },
                ],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
        ];

        const selected = build(base, incoming, operations, ['modify-field']);
        const unselected = build(base, incoming, operations, []);

        expect(selected.diagram.tables?.[0]?.fields[0]?.nullable).toBe(true);
        expect(selected.decorations.fields.f1?.change).toBe('modify');
        expect(unselected.diagram.tables?.[0]?.fields[0]?.nullable).toBe(false);
        expect(unselected.decorations.fields).toEqual({});
    });

    it('renames table and field while preserving ids and layout', () => {
        const base = diagram([
            table('t1', 'users', {
                x: 40,
                y: 80,
                fields: [field('f1', 'name')],
            }),
        ]);
        const incoming = diagram();
        const operations = [
            op({
                id: 'rename-table',
                category: 'table',
                type: 'rename',
                entityId: 't1',
                renameTo: { kind: 'table', schema: 'public', name: 'accounts' },
                identity: { kind: 'table', schema: 'public', name: 'users' },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'rename-field',
                category: 'field',
                type: 'rename',
                entityId: 'f1',
                renameTo: {
                    kind: 'field',
                    schema: 'public',
                    table: 'accounts',
                    name: 'full_name',
                },
                identity: {
                    kind: 'field',
                    schema: 'public',
                    table: 'users',
                    name: 'name',
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: ['rename-table'],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
        ];

        const result = build(base, incoming, operations, [
            'rename-table',
            'rename-field',
        ]);
        const renamed = result.diagram.tables?.[0];

        expect(renamed?.id).toBe('t1');
        expect(renamed?.x).toBe(40);
        expect(renamed?.y).toBe(80);
        expect(renamed?.name).toBe('accounts');
        expect(renamed?.fields[0]?.id).toBe('f1');
        expect(renamed?.fields[0]?.name).toBe('full_name');
        expect(result.decorations.tables.t1?.change).toBe('rename');
        expect(result.decorations.fields.f1?.change).toBe('rename');
    });

    it('keeps rename decoration when rename also carries attribute changes', () => {
        const base = diagram([
            table('t1', 'users', {
                fields: [
                    field('f1', 'email', {
                        type: { id: 'varchar', name: 'varchar' },
                    }),
                ],
            }),
        ]);
        const operations = [
            op({
                id: 'rename-field',
                category: 'field',
                type: 'rename',
                entityId: 'f1',
                renameTo: {
                    kind: 'field',
                    schema: 'public',
                    table: 'users',
                    name: 'email_address',
                },
                identity: {
                    kind: 'field',
                    schema: 'public',
                    table: 'users',
                    name: 'email',
                },
                before: null,
                after: null,
                changes: [
                    {
                        attribute: 'type',
                        before: { id: 'varchar', name: 'varchar' },
                        after: { id: 'text', name: 'text' },
                    },
                ],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
        ];

        const result = build(base, diagram(), operations, ['rename-field']);

        expect(result.diagram.tables?.[0]?.fields[0]?.name).toBe(
            'email_address'
        );
        expect(result.diagram.tables?.[0]?.fields[0]?.type.name).toBe('text');
        expect(result.decorations.fields.f1?.change).toBe('rename');
    });

    it('decorates deletes without removing entities', () => {
        const base = diagram([
            table('t1', 'users', {
                fields: [field('f1', 'email'), field('f2', 'name')],
            }),
        ]);
        const operations = [
            op({
                id: 'delete-table',
                category: 'table',
                type: 'delete',
                entityId: 't1',
                renameTo: null,
                identity: { kind: 'table', schema: 'public', name: 'users' },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'delete-field',
                category: 'field',
                type: 'delete',
                entityId: 'f2',
                renameTo: null,
                identity: {
                    kind: 'field',
                    schema: 'public',
                    table: 'users',
                    name: 'name',
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
        ];

        const tableOnly = build(base, diagram(), operations, ['delete-table']);
        expect(tableOnly.diagram.tables).toHaveLength(1);
        expect(tableOnly.decorations.tables.t1?.change).toBe('delete');
        expect(tableOnly.decorations.fields).toEqual({});

        const fieldOnly = build(base, diagram(), operations, ['delete-field']);
        expect(fieldOnly.decorations.fields.f2?.change).toBe('delete');
        expect(fieldOnly.decorations.tables).toEqual({});
    });

    it('adds and modifies relationships using semantic endpoints', () => {
        const base = diagram(
            [
                table('t1', 'users', { fields: [field('f1', 'id')] }),
                table('t2', 'posts', { fields: [field('f2', 'user_id')] }),
            ],
            [
                {
                    id: 'r1',
                    name: 'users_posts',
                    sourceTableId: 't1',
                    targetTableId: 't2',
                    sourceFieldId: 'f1',
                    targetFieldId: 'f2',
                    sourceCardinality: 'one',
                    targetCardinality: 'many',
                    createdAt: 0,
                },
            ]
        );

        const addOp = op({
            id: 'rel-add',
            category: 'relationship',
            type: 'add',
            entityId: null,
            renameTo: null,
            identity: {
                kind: 'relationship',
                source: {
                    schema: 'public',
                    table: 'users',
                    field: 'id',
                },
                target: {
                    schema: 'public',
                    table: 'comments',
                    field: 'user_id',
                },
            },
            before: null,
            after: null,
            changes: [],
            dependsOn: [],
            conflictsWith: [],
            requiresSelected: [],
            defaultSelected: true,
            blocked: false,
            warnings: [],
        } as DiffOperation);

        const incomingWithComments = diagram(
            [
                table('i1', 'users', { fields: [field('if1', 'id')] }),
                table('i3', 'comments', { fields: [field('if3', 'user_id')] }),
            ],
            [
                {
                    id: 'incoming-rel',
                    name: 'users_comments',
                    sourceTableId: 'i1',
                    targetTableId: 'i3',
                    sourceFieldId: 'if1',
                    targetFieldId: 'if3',
                    sourceCardinality: 'one',
                    targetCardinality: 'many',
                    createdAt: 0,
                },
            ]
        );

        const addResult = build(
            diagram(
                [
                    table('t1', 'users', { fields: [field('f1', 'id')] }),
                    table('t3', 'comments', {
                        fields: [field('f3', 'user_id')],
                    }),
                ],
                []
            ),
            incomingWithComments,
            [addOp],
            ['rel-add']
        );

        expect(addResult.diagram.relationships).toHaveLength(1);
        expect(addResult.diagram.relationships?.[0]?.id).not.toBe(
            'incoming-rel'
        );
        expect(addResult.decorations.relationships).toBeDefined();

        const modifyOp = op({
            id: 'rel-mod',
            category: 'relationship',
            type: 'modify',
            entityId: 'r1',
            renameTo: null,
            identity: {
                kind: 'relationship',
                source: {
                    schema: 'public',
                    table: 'users',
                    field: 'id',
                },
                target: {
                    schema: 'public',
                    table: 'posts',
                    field: 'user_id',
                },
            },
            before: null,
            after: null,
            changes: [
                {
                    attribute: 'onDelete',
                    before: null,
                    after: 'cascade',
                },
            ],
            dependsOn: [],
            conflictsWith: [],
            requiresSelected: [],
            defaultSelected: true,
            blocked: false,
            warnings: [],
        } as DiffOperation);

        const modifyResult = build(base, diagram(), [modifyOp], ['rel-mod']);

        expect(modifyResult.diagram.relationships?.[0]?.id).toBe('r1');
        expect(modifyResult.diagram.relationships?.[0]?.onDelete).toBe(
            'cascade'
        );
        expect(modifyResult.decorations.relationships.r1?.change).toBe(
            'modify'
        );
    });

    it('resolves relationship ADD when source field was renamed (old endpoint identity)', () => {
        const base = diagram([
            table('t1', 'users', { fields: [field('f-name', 'name')] }),
            table('t2', 'invoices', { fields: [field('f-user', 'user_id')] }),
        ]);
        const incoming = diagram(
            [
                table('i1', 'users', {
                    fields: [field('if-name', 'full_name')],
                }),
                table('i2', 'invoices', {
                    fields: [field('if-user', 'user_id')],
                }),
            ],
            [
                {
                    id: 'incoming-rel',
                    name: 'users_invoices',
                    sourceTableId: 'i1',
                    targetTableId: 'i2',
                    sourceFieldId: 'if-name',
                    targetFieldId: 'if-user',
                    sourceCardinality: 'one',
                    targetCardinality: 'many',
                    createdAt: 0,
                },
            ]
        );

        const operations = [
            op({
                id: 'rename-name',
                category: 'field',
                type: 'rename',
                entityId: 'f-name',
                renameTo: {
                    kind: 'field',
                    schema: 'public',
                    table: 'users',
                    name: 'full_name',
                },
                identity: {
                    kind: 'field',
                    schema: 'public',
                    table: 'users',
                    name: 'name',
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'rel-add',
                category: 'relationship',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'relationship',
                    source: {
                        schema: 'public',
                        table: 'users',
                        field: 'name',
                    },
                    target: {
                        schema: 'public',
                        table: 'invoices',
                        field: 'user_id',
                    },
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: ['rename-name'],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
        ];

        const result = build(base, incoming, operations, [
            'rename-name',
            'rel-add',
        ]);

        expect(result.diagram.relationships).toHaveLength(1);
        const rel = result.diagram.relationships?.[0];
        expect(rel?.sourceFieldId).toBe('f-name');
        expect(rel?.targetFieldId).toBe('f-user');
        expect(
            result.diagram.tables?.[0]?.fields.find((f) => f.id === 'f-name')
                ?.name
        ).toBe('full_name');
    });

    it('resolves relationship ADD after combined table and field rename', () => {
        const base = diagram([
            table('t1', 'users', {
                fields: [field('f1', 'name')],
            }),
            table('t2', 'invoices', { fields: [field('f2', 'user_id')] }),
        ]);
        const incoming = diagram(
            [
                table('i1', 'accounts', {
                    fields: [field('if1', 'full_name')],
                }),
                table('i2', 'invoices', { fields: [field('if2', 'user_id')] }),
            ],
            [
                {
                    id: 'incoming-rel',
                    name: 'rel',
                    sourceTableId: 'i1',
                    targetTableId: 'i2',
                    sourceFieldId: 'if1',
                    targetFieldId: 'if2',
                    sourceCardinality: 'one',
                    targetCardinality: 'many',
                    createdAt: 0,
                },
            ]
        );

        const operations = [
            op({
                id: 'rename-table',
                category: 'table',
                type: 'rename',
                entityId: 't1',
                renameTo: { kind: 'table', schema: 'public', name: 'accounts' },
                identity: { kind: 'table', schema: 'public', name: 'users' },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'rename-field',
                category: 'field',
                type: 'rename',
                entityId: 'f1',
                renameTo: {
                    kind: 'field',
                    schema: 'public',
                    table: 'accounts',
                    name: 'full_name',
                },
                identity: {
                    kind: 'field',
                    schema: 'public',
                    table: 'users',
                    name: 'name',
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: ['rename-table'],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'rel-add',
                category: 'relationship',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'relationship',
                    source: {
                        schema: 'public',
                        table: 'users',
                        field: 'name',
                    },
                    target: {
                        schema: 'public',
                        table: 'invoices',
                        field: 'user_id',
                    },
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: ['rename-field'],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
        ];

        const result = build(base, incoming, operations, [
            'rename-table',
            'rename-field',
            'rel-add',
        ]);

        expect(result.diagram.relationships).toHaveLength(1);
        expect(result.diagram.relationships?.[0]?.sourceFieldId).toBe('f1');
    });

    it('resolves relationship ADD when target FK field was renamed', () => {
        const base = diagram([
            table('t1', 'users', { fields: [field('f-id', 'id')] }),
            table('t2', 'posts', { fields: [field('f-user', 'user_id')] }),
        ]);
        const incoming = diagram(
            [
                table('i1', 'users', { fields: [field('if-id', 'id')] }),
                table('i2', 'posts', {
                    fields: [field('if-author', 'author_id')],
                }),
            ],
            [
                {
                    id: 'incoming-rel',
                    name: 'posts_users',
                    sourceTableId: 'i1',
                    targetTableId: 'i2',
                    sourceFieldId: 'if-id',
                    targetFieldId: 'if-author',
                    sourceCardinality: 'one',
                    targetCardinality: 'many',
                    createdAt: 0,
                },
            ]
        );

        const operations = [
            op({
                id: 'rename-fk',
                category: 'field',
                type: 'rename',
                entityId: 'f-user',
                renameTo: {
                    kind: 'field',
                    schema: 'public',
                    table: 'posts',
                    name: 'author_id',
                },
                identity: {
                    kind: 'field',
                    schema: 'public',
                    table: 'posts',
                    name: 'user_id',
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'rel-add',
                category: 'relationship',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'relationship',
                    source: {
                        schema: 'public',
                        table: 'users',
                        field: 'id',
                    },
                    target: {
                        schema: 'public',
                        table: 'posts',
                        field: 'user_id',
                    },
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: ['rename-fk'],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
        ];

        const result = build(base, incoming, operations, [
            'rename-fk',
            'rel-add',
        ]);

        expect(result.diagram.relationships).toHaveLength(1);
        expect(result.diagram.relationships?.[0]?.targetFieldId).toBe('f-user');
    });

    it('keeps relationship DELETE decoration when endpoint field is renamed', () => {
        const base = diagram(
            [
                table('t1', 'users', { fields: [field('f1', 'id')] }),
                table('t2', 'posts', { fields: [field('f2', 'user_id')] }),
            ],
            [
                {
                    id: 'r1',
                    name: 'rel',
                    sourceTableId: 't1',
                    targetTableId: 't2',
                    sourceFieldId: 'f1',
                    targetFieldId: 'f2',
                    sourceCardinality: 'one',
                    targetCardinality: 'many',
                    createdAt: 0,
                },
            ]
        );

        const operations = [
            op({
                id: 'rename-fk',
                category: 'field',
                type: 'rename',
                entityId: 'f2',
                renameTo: {
                    kind: 'field',
                    schema: 'public',
                    table: 'posts',
                    name: 'author_id',
                },
                identity: {
                    kind: 'field',
                    schema: 'public',
                    table: 'posts',
                    name: 'user_id',
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'rel-delete',
                category: 'relationship',
                type: 'delete',
                entityId: 'r1',
                renameTo: null,
                identity: {
                    kind: 'relationship',
                    source: {
                        schema: 'public',
                        table: 'users',
                        field: 'id',
                    },
                    target: {
                        schema: 'public',
                        table: 'posts',
                        field: 'user_id',
                    },
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
        ];

        const result = build(base, diagram(), operations, [
            'rename-fk',
            'rel-delete',
        ]);

        expect(result.decorations.relationships.r1?.change).toBe('delete');
        expect(result.diagram.relationships?.[0]?.targetFieldId).toBe('f2');
    });

    it('resolves relationship endpoints after table rename', () => {
        const base = diagram([
            table('t1', 'users', { fields: [field('f1', 'id')] }),
            table('t2', 'invoices', { fields: [field('f2', 'user_id')] }),
        ]);
        const incoming = diagram(
            [
                table('i1', 'accounts', { fields: [field('if1', 'id')] }),
                table('i2', 'invoices', { fields: [field('if2', 'user_id')] }),
            ],
            [
                {
                    id: 'incoming-rel',
                    name: 'accounts_invoices',
                    sourceTableId: 'i1',
                    targetTableId: 'i2',
                    sourceFieldId: 'if1',
                    targetFieldId: 'if2',
                    sourceCardinality: 'one',
                    targetCardinality: 'many',
                    createdAt: 0,
                },
            ]
        );

        const operations = [
            op({
                id: 'rename-users',
                category: 'table',
                type: 'rename',
                entityId: 't1',
                renameTo: { kind: 'table', schema: 'public', name: 'accounts' },
                identity: { kind: 'table', schema: 'public', name: 'users' },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'rel-add',
                category: 'relationship',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'relationship',
                    source: {
                        schema: 'public',
                        table: 'accounts',
                        field: 'id',
                    },
                    target: {
                        schema: 'public',
                        table: 'invoices',
                        field: 'user_id',
                    },
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: ['rename-users'],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
        ];

        const result = build(base, incoming, operations, [
            'rename-users',
            'rel-add',
        ]);

        expect(result.diagram.relationships).toHaveLength(1);
        expect(result.diagram.relationships?.[0]?.sourceTableId).toBe('t1');
    });

    it('skips relationship add when endpoints cannot be resolved', () => {
        const base = diagram([
            table('t1', 'users', { fields: [field('f1', 'id')] }),
        ]);
        const incoming = diagram(
            [
                table('i1', 'users', { fields: [field('if1', 'id')] }),
                table('i2', 'orphan', { fields: [field('if2', 'user_id')] }),
            ],
            [
                {
                    id: 'incoming-rel',
                    name: 'rel',
                    sourceTableId: 'i1',
                    targetTableId: 'i2',
                    sourceFieldId: 'if1',
                    targetFieldId: 'if2',
                    sourceCardinality: 'one',
                    targetCardinality: 'many',
                    createdAt: 0,
                },
            ]
        );

        const operations = [
            op({
                id: 'rel-add',
                category: 'relationship',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'relationship',
                    source: {
                        schema: 'public',
                        table: 'users',
                        field: 'id',
                    },
                    target: {
                        schema: 'public',
                        table: 'orphan',
                        field: 'user_id',
                    },
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
        ];

        const result = build(base, incoming, operations, ['rel-add']);

        expect(result.diagram.relationships ?? []).toHaveLength(0);
    });

    it('copies custom types required by selected field type changes', () => {
        const custom: DBCustomType = {
            id: 'ct-incoming',
            name: 'status_enum',
            kind: DBCustomTypeKind.enum,
            values: ['open', 'closed'],
        };
        const base = diagram([
            table('t1', 'users', {
                fields: [
                    field('f1', 'status', {
                        type: { id: 'status_enum', name: 'status_enum' },
                    }),
                ],
            }),
        ]);
        const incoming = diagram(
            [
                table('i1', 'users', {
                    fields: [
                        field('if1', 'status', {
                            type: {
                                id: 'status_enum',
                                name: 'status_enum',
                            },
                        }),
                    ],
                }),
            ],
            [],
            [custom]
        );

        const operations = [
            op({
                id: 'modify-field',
                category: 'field',
                type: 'modify',
                entityId: 'f1',
                renameTo: null,
                identity: {
                    kind: 'field',
                    schema: 'public',
                    table: 'users',
                    name: 'status',
                },
                before: null,
                after: null,
                changes: [
                    {
                        attribute: 'type',
                        before: { id: 'varchar', name: 'varchar' },
                        after: {
                            id: 'status_enum',
                            name: 'status_enum',
                            customType: {
                                name: 'status_enum',
                                kind: 'enum',
                                values: ['open', 'closed'],
                            },
                        },
                    },
                ],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
        ];

        const result = build(base, incoming, operations, ['modify-field']);

        expect(
            result.diagram.customTypes?.some((t) => t.name === 'status_enum')
        ).toBe(true);
    });

    it('places multiple new tables deterministically on an empty base', () => {
        const incoming = diagram([table('i1', 'a'), table('i2', 'b')]);
        const operations = [
            op({
                id: 'add-a',
                category: 'table',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: { kind: 'table', schema: 'public', name: 'a' },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'add-b',
                category: 'table',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: { kind: 'table', schema: 'public', name: 'b' },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
        ];

        const result = build(diagram(), incoming, operations, [
            'add-a',
            'add-b',
        ]);
        const positions = (result.diagram.tables ?? []).map((t) => ({
            name: t.name,
            x: t.x,
            y: t.y,
        }));

        const heightA = calcTableHeight(
            (result.diagram.tables ?? []).find((t) => t.name === 'a')!
        );
        expect(positions).toEqual([
            { name: 'a', x: 0, y: 0 },
            {
                name: 'b',
                x: 0,
                y: heightA + PREVIEW_PLACEMENT_VERTICAL_GAP,
            },
        ]);
    });

    it('does not overlap variable-height preview adds (QA regression)', () => {
        const mkFields = (prefix: string, count: number): DBField[] =>
            Array.from({ length: count }, (_, index) =>
                field(`${prefix}${index}`, `${prefix}_col_${index}`)
            );

        const base = diagram([
            table('users', 'users', {
                x: 0,
                y: 0,
                fields: [field('u1', 'id')],
            }),
            table('teams', 'teams', {
                x: 320,
                y: 0,
                fields: [field('t1', 'id')],
            }),
            table('team_members', 'team_members', {
                x: 640,
                y: 0,
                fields: [field('tm1', 'id')],
            }),
            table('posts', 'posts', {
                x: 0,
                y: 180,
                fields: [field('p1', 'id')],
            }),
            table('comments', 'comments', {
                x: 320,
                y: 180,
                fields: [field('c1', 'id')],
            }),
        ]);

        const incoming = diagram([
            table('i-ii', 'invoice_items', {
                fields: mkFields('ii', 12),
            }),
            table('i-inv', 'invoices', {
                fields: mkFields('inv', 3),
            }),
            table('i-prof', 'profiles', {
                fields: mkFields('prof', 6),
            }),
            table('i-ud', 'user_directory', {
                fields: mkFields('ud', 10),
            }),
        ]);

        const tableNames = [
            'invoice_items',
            'invoices',
            'profiles',
            'user_directory',
        ] as const;

        const operations = tableNames.map((name) =>
            op({
                id: `add-${name}`,
                category: 'table',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: { kind: 'table', schema: 'public', name },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation)
        );

        const result = build(
            base,
            incoming,
            operations,
            operations.map((o) => o.id)
        );
        const tables = result.diagram.tables ?? [];
        const baseBefore = structuredClone(base.tables);

        for (const original of baseBefore ?? []) {
            const after = tables.find((t) => t.id === original.id);
            expect(after?.x).toBe(original.x);
            expect(after?.y).toBe(original.y);
        }

        const rects = tables.map(placementRectFromTable);
        for (let i = 0; i < rects.length; i += 1) {
            for (let j = i + 1; j < rects.length; j += 1) {
                expect(rectanglesOverlap(rects[i], rects[j])).toBe(false);
            }
        }

        const rightmost = Math.max(
            ...(base.tables ?? []).map((t) => t.x + (t.width ?? 280))
        );
        for (const name of tableNames) {
            const added = tables.find((t) => t.name === name);
            expect(added?.x).toBeGreaterThanOrEqual(
                rightmost + PREVIEW_PLACEMENT_COLUMN_GAP - 1
            );
        }

        const withoutProfiles = build(
            base,
            incoming,
            operations,
            operations
                .filter((operation) => operation.id !== 'add-profiles')
                .map((operation) => operation.id)
        );
        const profiles = (withoutProfiles.diagram.tables ?? []).find(
            (t) => t.name === 'profiles'
        );
        expect(profiles).toBeUndefined();

        const withProfilesAgain = build(
            base,
            incoming,
            operations,
            operations.map((operation) => operation.id)
        );
        const profilesAgain = (withProfilesAgain.diagram.tables ?? []).find(
            (t) => t.name === 'profiles'
        );
        const profilesFirst = tables.find((t) => t.name === 'profiles');
        expect(profilesAgain?.x).toBe(profilesFirst?.x);
        expect(profilesAgain?.y).toBe(profilesFirst?.y);
    });

    it('treats delete-ghost tables as placement obstacles', () => {
        const base = diagram([
            table('t1', 'users', {
                x: 200,
                y: 0,
                width: 280,
                fields: Array.from({ length: 10 }, (_, i) =>
                    field(`u${i}`, `c${i}`)
                ),
            }),
        ]);
        const incoming = diagram([
            table('i1', 'invoices', { fields: [field('f1', 'id')] }),
        ]);
        const operations = [
            op({
                id: 'del-users',
                category: 'table',
                type: 'delete',
                entityId: 't1',
                renameTo: null,
                identity: { kind: 'table', schema: 'public', name: 'users' },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'add-inv',
                category: 'table',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: { kind: 'table', schema: 'public', name: 'invoices' },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
        ];

        const result = build(base, incoming, operations, [
            'del-users',
            'add-inv',
        ]);
        const added = result.diagram.tables?.find((t) => t.name === 'invoices');
        expect(added?.x).toBeGreaterThanOrEqual(
            200 + 280 + PREVIEW_PLACEMENT_COLUMN_GAP - 1
        );
        expect(result.decorations.tables.t1?.change).toBe('delete');
    });

    it('places added view without overlapping existing tables', () => {
        const base = diagram([
            table('t1', 'users', {
                x: 50,
                y: 100,
                fields: [field('f1', 'id')],
            }),
        ]);
        const incoming = diagram([
            table('iv', 'active_users', {
                isView: true,
                fields: Array.from({ length: 8 }, (_, i) =>
                    field(`vf${i}`, `c${i}`)
                ),
            }),
        ]);
        const operations = [
            op({
                id: 'add-view',
                category: 'view',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'view',
                    schema: 'public',
                    name: 'active_users',
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
        ];

        const result = build(base, incoming, operations, ['add-view']);
        const rects = (result.diagram.tables ?? []).map(placementRectFromTable);
        for (let i = 0; i < rects.length; i += 1) {
            for (let j = i + 1; j < rects.length; j += 1) {
                expect(rectanglesOverlap(rects[i], rects[j])).toBe(false);
            }
        }
    });

    it('projects default-schema additions when incoming tables omit schema', () => {
        const baseUsers = table('t-users', 'users', {
            fields: [field('f-id', 'id', { primaryKey: true })],
        });
        const incomingTable1: DBTable = {
            ...table('in-1', 'table_1', {
                fields: [
                    field('in-1-id', 'id', { primaryKey: true }),
                    field('in-1-fk', 'table_b_id'),
                ],
            }),
            schema: null,
        };
        const incomingTableB: DBTable = {
            ...table('in-b', 'table_b', {
                fields: [field('in-b-id', 'id', { primaryKey: true })],
            }),
            schema: null,
        };
        const incomingAudit: DBTable = {
            ...table('in-audit', 'table_1', {
                schema: 'audit',
                fields: [field('in-audit-id', 'id', { primaryKey: true })],
            }),
        };
        const base = diagram([baseUsers]);
        const incoming = diagram(
            [incomingTable1, incomingTableB, incomingAudit],
            [
                {
                    id: 'in-rel',
                    name: 'table_1_table_b',
                    sourceTableId: 'in-1',
                    targetTableId: 'in-b',
                    sourceFieldId: 'in-1-fk',
                    targetFieldId: 'in-b-id',
                    sourceSchema: null,
                    targetSchema: null,
                    sourceCardinality: 'many',
                    targetCardinality: 'one',
                    createdAt: 0,
                },
            ]
        );
        const operations: DiffOperation[] = [
            op({
                id: 'add-table-1',
                category: 'table',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: { kind: 'table', schema: 'public', name: 'table_1' },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'add-table-b',
                category: 'table',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: { kind: 'table', schema: 'public', name: 'table_b' },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'add-field-table-1-id',
                category: 'field',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'field',
                    schema: 'public',
                    table: 'table_1',
                    name: 'id',
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: ['add-table-1'],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'add-field-fk',
                category: 'field',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'field',
                    schema: 'public',
                    table: 'table_1',
                    name: 'table_b_id',
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: ['add-table-1'],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'add-field-table-b-id',
                category: 'field',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'field',
                    schema: 'public',
                    table: 'table_b',
                    name: 'id',
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: ['add-table-b'],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'add-rel',
                category: 'relationship',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'relationship',
                    source: {
                        schema: 'public',
                        table: 'table_1',
                        field: 'table_b_id',
                    },
                    target: {
                        schema: 'public',
                        table: 'table_b',
                        field: 'id',
                    },
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: [
                    'add-table-1',
                    'add-table-b',
                    'add-field-fk',
                    'add-field-table-b-id',
                ],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
        ];

        const selected = build(base, incoming, operations, [
            'add-table-1',
            'add-table-b',
            'add-field-table-1-id',
            'add-field-fk',
            'add-field-table-b-id',
            'add-rel',
        ]);
        const addedTable1 = selected.diagram.tables?.find(
            (item) => item.name === 'table_1' && item.schema === 'public'
        );
        const addedTableB = selected.diagram.tables?.find(
            (item) => item.name === 'table_b'
        );

        expect(base.tables).toHaveLength(1);
        expect(incoming.tables?.[0]?.schema).toBeNull();
        expect(
            selected.diagram.tables?.some((item) => item.id === 't-users')
        ).toBe(true);
        expect(addedTable1).toBeTruthy();
        expect(addedTableB).toBeTruthy();
        expect(addedTable1?.fields.map((item) => item.name)).toEqual([
            'id',
            'table_b_id',
        ]);
        expect(selected.decorations.tables[addedTable1!.id]?.change).toBe(
            'add'
        );
        expect(
            selected.diagram.tables?.some(
                (item) => item.name === 'table_1' && item.schema === 'audit'
            )
        ).toBe(false);

        const addedRelationship = selected.diagram.relationships?.find(
            (item) => item.sourceTableId === addedTable1?.id
        );
        expect(addedRelationship?.targetTableId).toBe(addedTableB?.id);
        expect(
            addedTable1?.fields.some(
                (item) => item.id === addedRelationship?.sourceFieldId
            )
        ).toBe(true);
        expect(
            addedTableB?.fields.some(
                (item) => item.id === addedRelationship?.targetFieldId
            )
        ).toBe(true);

        const withoutTableB = build(base, incoming, operations, [
            'add-table-1',
            'add-field-table-1-id',
            'add-field-fk',
        ]);
        expect(
            withoutTableB.diagram.tables?.some(
                (item) => item.name === 'table_b'
            )
        ).toBe(false);
        expect(
            withoutTableB.diagram.tables?.some(
                (item) => item.name === 'table_1'
            )
        ).toBe(true);

        const restored = build(base, incoming, operations, [
            'add-table-1',
            'add-table-b',
            'add-field-table-1-id',
            'add-field-fk',
            'add-field-table-b-id',
            'add-rel',
        ]);
        expect(
            restored.diagram.tables?.some((item) => item.name === 'table_b')
        ).toBe(true);
    });

    it('keeps new-table preview fields aligned with effective field selection', () => {
        const table6Fields = [
            'field_2',
            'field_3',
            'field_4',
            'id',
            'remember_token',
            'created_at',
            'updated_at',
            'deleted_at',
        ] as const;
        const incomingTable6 = table('in-table-6', 'table_6', {
            schema: null,
            fields: table6Fields.map((name) =>
                field(`in-table-6-${name}`, name, {
                    primaryKey: name === 'id',
                })
            ),
            indexes: [
                {
                    id: 'in-table-6-pk',
                    name: 'table_6_pkey',
                    unique: true,
                    fieldIds: ['in-table-6-id'],
                    createdAt: 0,
                    isPrimaryKey: true,
                },
                {
                    id: 'in-table-6-field-2-idx',
                    name: 'table_6_field_2_idx',
                    unique: false,
                    fieldIds: ['in-table-6-field_2'],
                    createdAt: 0,
                },
            ],
            checkConstraints: [
                {
                    id: 'in-table-6-check',
                    expression: 'id IS NOT NULL',
                    createdAt: 0,
                },
            ],
        });
        const incomingTable3 = table('in-table-3', 'table_3', {
            schema: null,
            fields: [
                field('in-table-3-id', 'id', { primaryKey: true }),
                field('in-table-3-note', 'note'),
            ],
        });
        const incomingTableB = table('in-table-b', 'table_b', {
            schema: null,
            fields: [field('in-table-b-id', 'id', { primaryKey: true })],
        });
        const base = diagram([
            table('t-users', 'users', {
                fields: [field('f-id', 'id', { primaryKey: true })],
            }),
        ]);
        const incoming = diagram(
            [incomingTable6, incomingTable3, incomingTableB],
            [
                {
                    id: 'in-rel-table-3',
                    name: 'table_3_table_b',
                    sourceTableId: 'in-table-3',
                    targetTableId: 'in-table-b',
                    sourceFieldId: 'in-table-3-id',
                    targetFieldId: 'in-table-b-id',
                    sourceSchema: null,
                    targetSchema: null,
                    sourceCardinality: 'many',
                    targetCardinality: 'one',
                    createdAt: 0,
                },
            ]
        );
        const fieldAdd = (
            id: string,
            tableName: string,
            fieldName: string,
            dependsOn: string[]
        ): DiffOperation =>
            op({
                id,
                category: 'field',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'field',
                    schema: 'public',
                    table: tableName,
                    name: fieldName,
                },
                before: null,
                after: null,
                changes: [],
                dependsOn,
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation);
        const operations: DiffOperation[] = [
            op({
                id: 'add-table-6',
                category: 'table',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: { kind: 'table', schema: 'public', name: 'table_6' },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            ...table6Fields.map((name) =>
                fieldAdd(`add-table-6-${name}`, 'table_6', name, [
                    'add-table-6',
                ])
            ),
            op({
                id: 'add-table-3',
                category: 'table',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: { kind: 'table', schema: 'public', name: 'table_3' },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            fieldAdd('add-table-3-id', 'table_3', 'id', ['add-table-3']),
            fieldAdd('add-table-3-note', 'table_3', 'note', ['add-table-3']),
            op({
                id: 'add-table-b',
                category: 'table',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: { kind: 'table', schema: 'public', name: 'table_b' },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            fieldAdd('add-table-b-id', 'table_b', 'id', ['add-table-b']),
            op({
                id: 'add-rel-table-3',
                category: 'relationship',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'relationship',
                    source: {
                        schema: 'public',
                        table: 'table_3',
                        field: 'id',
                    },
                    target: {
                        schema: 'public',
                        table: 'table_b',
                        field: 'id',
                    },
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: [
                    'add-table-3',
                    'add-table-b',
                    'add-table-3-id',
                    'add-table-b-id',
                ],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'add-table-6-index',
                category: 'index',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'index',
                    schema: 'public',
                    table: 'table_6',
                    parentKind: 'table',
                    name: 'table_6_field_2_idx',
                },
                before: null,
                after: null,
                changes: [
                    {
                        attribute: 'fields',
                        before: null,
                        after: ['field_2'],
                    },
                ],
                dependsOn: ['add-table-6', 'add-table-6-field_2'],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'add-table-6-check',
                category: 'check',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'check',
                    schema: 'public',
                    table: 'table_6',
                    parentKind: 'table',
                    expression: 'id IS NOT NULL',
                    occurrence: 0,
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: ['add-table-6', 'add-table-6-id'],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'add-users-email',
                category: 'field',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'field',
                    schema: 'public',
                    table: 'users',
                    name: 'email',
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
        ];
        const incomingWithEmail = diagram(
            [
                incomingTable6,
                incomingTable3,
                incomingTableB,
                table('in-users', 'users', {
                    schema: null,
                    fields: [
                        field('in-users-id', 'id', { primaryKey: true }),
                        field('in-users-email', 'email'),
                    ],
                }),
            ],
            incoming.relationships
        );
        const graph = buildOperationSelectionGraph(operations);
        const project = (intent: Set<string>) => {
            const effective = effectiveSelectionFromIntent(intent, graph);
            expect(effective.status).toBe('ok');
            if (effective.status !== 'ok') {
                throw new Error('selection graph failed');
            }

            const selectedIds = selectedOperationIdsInCompareOrder(
                effective.selected,
                operations
            );
            const preview = build(
                base,
                incomingWithEmail,
                operations,
                selectedIds
            );
            const table6 = preview.diagram.tables?.find(
                (item) => item.name === 'table_6'
            );

            return {
                effective: effective.selected,
                selectedIds,
                preview,
                table6,
            };
        };
        const fieldNames = (previewTable: DBTable | undefined): string[] =>
            previewTable?.fields.map((item) => item.name) ?? [];

        const intent = initialOperationSelection(operations);
        const allSelected = project(intent);
        expect(fieldNames(allSelected.table6)).toEqual([...table6Fields]);
        expect(allSelected.table6?.indexes.map((item) => item.name)).toEqual([
            'table_6_field_2_idx',
            'pk',
        ]);
        expect(
            allSelected.table6?.indexes.every((index) =>
                index.fieldIds.every((fieldId) =>
                    allSelected.table6?.fields.some(
                        (item) => item.id === fieldId
                    )
                )
            )
        ).toBe(true);
        expect(
            allSelected.table6?.checkConstraints?.map((item) => item.expression)
        ).toEqual(['id IS NOT NULL']);
        expect(
            allSelected.preview.diagram.tables
                ?.find((item) => item.name === 'users')
                ?.fields.some((item) => item.name === 'email')
        ).toBe(true);
        expect(allSelected.selectedIds).toEqual(
            selectedOperationIdsInCompareOrder(
                allSelected.effective,
                operations
            )
        );

        intent.delete('add-table-6-field_2');
        const withoutField2 = project(intent);
        expect(fieldNames(withoutField2.table6)).toEqual([
            'field_3',
            'field_4',
            'id',
            'remember_token',
            'created_at',
            'updated_at',
            'deleted_at',
        ]);
        expect(withoutField2.table6?.indexes.map((item) => item.name)).toEqual([
            'pk',
        ]);
        expect(
            withoutField2.table6?.checkConstraints?.map(
                (item) => item.expression
            )
        ).toEqual(['id IS NOT NULL']);

        intent.delete('add-table-6-field_3');
        const withoutField3 = project(intent);
        expect(fieldNames(withoutField3.table6)).toEqual([
            'field_4',
            'id',
            'remember_token',
            'created_at',
            'updated_at',
            'deleted_at',
        ]);

        intent.delete('add-table-6');
        const withoutTable6 = project(intent);
        expect(withoutTable6.table6).toBeUndefined();
        expect(withoutTable6.effective.has('add-table-6-field_4')).toBe(false);

        intent.add('add-table-6');
        const restoredTable6 = project(intent);
        expect(fieldNames(restoredTable6.table6)).toEqual([
            'field_4',
            'id',
            'remember_token',
            'created_at',
            'updated_at',
            'deleted_at',
        ]);

        intent.add('add-table-6-field_2');
        const restoredField2 = project(intent);
        expect(fieldNames(restoredField2.table6)).toEqual([
            'field_2',
            'field_4',
            'id',
            'remember_token',
            'created_at',
            'updated_at',
            'deleted_at',
        ]);

        intent.add('add-table-6-field_3');
        const restoredField3 = project(intent);
        expect(fieldNames(restoredField3.table6)).toEqual([...table6Fields]);

        for (const name of table6Fields) {
            intent.delete(`add-table-6-${name}`);
        }
        const emptyShell = project(intent);
        expect(emptyShell.table6).toBeTruthy();
        expect(emptyShell.table6?.fields).toEqual([]);
        expect(emptyShell.table6?.indexes).toEqual([]);
        expect(emptyShell.table6?.checkConstraints).toEqual([]);
        expect(emptyShell.effective.has('add-table-6-check')).toBe(false);
        expect(emptyShell.effective.has('add-table-6-index')).toBe(false);

        intent.delete('add-table-3-note');
        intent.delete('add-table-3');
        intent.add('add-table-3');
        const restoredTable3 = project(intent);
        const table3 = restoredTable3.preview.diagram.tables?.find(
            (item) => item.name === 'table_3'
        );
        expect(fieldNames(table3)).toEqual(['id']);
        expect(restoredTable3.effective.has('add-table-3-note')).toBe(false);
        expect(restoredTable3.effective.has('add-table-3-id')).toBe(true);
        expect(restoredTable3.effective.has('add-rel-table-3')).toBe(true);
        expect(
            restoredTable3.preview.diagram.relationships?.some(
                (item) => item.sourceTableId === table3?.id
            )
        ).toBe(true);

        intent.delete('add-table-3-id');
        const withoutRelationshipField = project(intent);
        expect(withoutRelationshipField.effective.has('add-rel-table-3')).toBe(
            false
        );
        expect(
            withoutRelationshipField.preview.diagram.relationships ?? []
        ).toHaveLength(0);
        expect(
            fieldNames(
                withoutRelationshipField.preview.diagram.tables?.find(
                    (item) => item.name === 'table_3'
                )
            )
        ).toEqual([]);

        intent.delete('add-users-email');
        const withoutExistingField = project(intent);
        expect(
            withoutExistingField.preview.diagram.tables
                ?.find((item) => item.name === 'users')
                ?.fields.some((item) => item.name === 'email')
        ).toBe(false);
        expect(base.tables?.[0]?.fields.map((item) => item.name)).toEqual([
            'id',
        ]);
        expect(
            incomingWithEmail.tables?.find((item) => item.name === 'table_6')
                ?.fields
        ).toHaveLength(8);
    });

    it('places new tables from selected projected fields', () => {
        const incomingFields = Array.from({ length: 12 }, (_, index) =>
            field(`in-${index}`, `col_${index}`)
        );
        const incoming = diagram([
            table('in-wide', 'wide', { fields: incomingFields }),
            table('in-next', 'next', {
                fields: [field('in-next-id', 'id')],
            }),
        ]);
        const operations: DiffOperation[] = [
            op({
                id: 'add-wide',
                category: 'table',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: { kind: 'table', schema: 'public', name: 'wide' },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'add-wide-col-0',
                category: 'field',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'field',
                    schema: 'public',
                    table: 'wide',
                    name: 'col_0',
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: ['add-wide'],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'add-next',
                category: 'table',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: { kind: 'table', schema: 'public', name: 'next' },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'add-next-id',
                category: 'field',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'field',
                    schema: 'public',
                    table: 'next',
                    name: 'id',
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: ['add-next'],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
        ];

        const selected = build(diagram(), incoming, operations, [
            'add-wide',
            'add-wide-col-0',
            'add-next',
            'add-next-id',
        ]);
        const wide = selected.diagram.tables?.find(
            (item) => item.name === 'wide'
        );
        const next = selected.diagram.tables?.find(
            (item) => item.name === 'next'
        );

        expect(wide?.fields).toHaveLength(1);
        expect(next?.y).toBe(
            calcTableHeight(wide!) + PREVIEW_PLACEMENT_VERTICAL_GAP
        );
        expect(next?.y).toBeLessThan(
            calcTableHeight({
                ...wide!,
                fields: incomingFields,
            }) + PREVIEW_PLACEMENT_VERTICAL_GAP
        );
    });

    it('projects selected independent index and check operations', () => {
        const base = diagram([
            table('t-users', 'users', {
                fields: [
                    field('f-id', 'id', { primaryKey: true }),
                    field('f-email', 'email'),
                ],
                indexes: [
                    {
                        id: 'idx-email',
                        name: 'users_email_idx',
                        unique: false,
                        fieldIds: ['f-email'],
                        createdAt: 0,
                    },
                ],
                checkConstraints: [
                    {
                        id: 'chk-email',
                        expression: 'email IS NOT NULL',
                        createdAt: 0,
                    },
                ],
            }),
        ]);
        const operations = [
            op({
                id: 'delete-index',
                category: 'index',
                type: 'delete',
                entityId: 'idx-email',
                renameTo: null,
                identity: {
                    kind: 'index',
                    schema: 'public',
                    table: 'users',
                    parentKind: 'table',
                    name: 'users_email_idx',
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'add-index',
                category: 'index',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'index',
                    schema: 'public',
                    table: 'users',
                    parentKind: 'table',
                    name: 'users_email_unique',
                },
                before: null,
                after: null,
                changes: [
                    {
                        attribute: 'name',
                        before: null,
                        after: 'users_email_unique',
                    },
                    { attribute: 'unique', before: null, after: true },
                    { attribute: 'fields', before: null, after: ['email'] },
                    { attribute: 'comment', before: null, after: 'lookup' },
                ],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'delete-check',
                category: 'check',
                type: 'delete',
                entityId: 'chk-email',
                renameTo: null,
                identity: {
                    kind: 'check',
                    schema: 'public',
                    table: 'users',
                    parentKind: 'table',
                    expression: 'email IS NOT NULL',
                    occurrence: 0,
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'add-check',
                category: 'check',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'check',
                    schema: 'public',
                    table: 'users',
                    parentKind: 'table',
                    expression: "email <> ''",
                    occurrence: 0,
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
        ];

        const selected = build(base, base, operations, [
            'delete-index',
            'add-index',
            'delete-check',
            'add-check',
        ]);
        const users = selected.diagram.tables?.[0];
        expect(
            users?.indexes.filter((index) => !index.isPrimaryKey)
        ).toHaveLength(1);
        expect(users?.indexes.find((index) => !index.isPrimaryKey)?.name).toBe(
            'users_email_unique'
        );
        expect(
            users?.indexes.find((index) => !index.isPrimaryKey)?.fieldIds
        ).toEqual(['f-email']);
        expect(users?.checkConstraints?.[0]?.expression).toBe("email <> ''");

        const unselected = build(base, base, operations, []);
        expect(unselected.diagram.tables?.[0]?.indexes[0]?.id).toBe(
            'idx-email'
        );
        expect(
            unselected.diagram.tables?.[0]?.checkConstraints?.[0]?.expression
        ).toBe('email IS NOT NULL');
        expect(base.tables?.[0]?.indexes[0]?.id).toBe('idx-email');
    });

    it('projects schema-qualified table and view dependencies', () => {
        const publicUsers = table('t-public-users', 'users', {
            schema: 'public',
            fields: [field('f-public-id', 'id')],
        });
        const auditUsers = table('t-audit-users', 'users', {
            schema: 'audit',
            fields: [field('f-audit-id', 'id')],
        });
        const existingView = table('t-report', 'user_report', {
            isView: true,
            fields: [field('f-report-id', 'id')],
        });
        const incomingView = table('in-audit-report', 'audit_report', {
            schema: null,
            isView: true,
            fields: [field('in-audit-report-id', 'id')],
        });
        const incomingNewTable = table('in-accounts', 'accounts', {
            schema: null,
            fields: [field('in-accounts-id', 'id')],
        });
        const incomingNewView = table('in-account-view', 'account_view', {
            schema: null,
            isView: true,
            fields: [field('in-account-view-id', 'id')],
        });
        const base = diagram(
            [publicUsers, auditUsers, existingView],
            [],
            [],
            [
                {
                    id: 'dep-existing',
                    tableId: 't-public-users',
                    dependentTableId: 't-report',
                    createdAt: 0,
                },
            ]
        );
        const incoming = diagram(
            [
                publicUsers,
                auditUsers,
                existingView,
                incomingView,
                incomingNewTable,
                incomingNewView,
            ],
            [],
            [],
            [
                {
                    id: 'in-dep-audit',
                    tableId: 't-audit-users',
                    dependentTableId: 'in-audit-report',
                    createdAt: 0,
                },
                {
                    id: 'in-dep-new-existing',
                    tableId: 't-public-users',
                    dependentTableId: 'in-account-view',
                    createdAt: 0,
                },
                {
                    id: 'in-dep-new-new',
                    tableId: 'in-accounts',
                    dependentTableId: 'in-account-view',
                    createdAt: 0,
                },
                {
                    id: 'in-dep-missing',
                    tableId: 'missing-table',
                    dependentTableId: 'in-audit-report',
                    createdAt: 0,
                },
            ]
        );
        const operations: DiffOperation[] = [
            op({
                id: 'modify-report',
                category: 'view',
                type: 'modify',
                entityId: 't-report',
                renameTo: null,
                identity: {
                    kind: 'view',
                    schema: 'public',
                    name: 'user_report',
                },
                before: null,
                after: null,
                changes: [
                    {
                        attribute: 'dependencies',
                        before: [{ schema: 'public', table: 'users' }],
                        after: [{ schema: 'audit', table: 'users' }],
                    },
                ],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'add-audit-report',
                category: 'view',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'view',
                    schema: 'public',
                    name: 'audit_report',
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'add-accounts',
                category: 'table',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'table',
                    schema: 'public',
                    name: 'accounts',
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'add-account-view',
                category: 'view',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'view',
                    schema: 'public',
                    name: 'account_view',
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
        ];

        const selected = build(base, incoming, operations, [
            'modify-report',
            'add-audit-report',
            'add-accounts',
            'add-account-view',
        ]);
        const projectedAuditReport = selected.diagram.tables?.find(
            (item) => item.name === 'audit_report'
        );
        const projectedAccounts = selected.diagram.tables?.find(
            (item) => item.name === 'accounts'
        );
        const projectedAccountView = selected.diagram.tables?.find(
            (item) => item.name === 'account_view'
        );
        const deps = selected.diagram.dependencies ?? [];

        expect(
            deps.some(
                (item) =>
                    item.dependentTableId === 't-report' &&
                    item.tableId === 't-audit-users'
            )
        ).toBe(true);
        expect(
            deps.some(
                (item) =>
                    item.dependentTableId === 't-report' &&
                    item.tableId === 't-public-users'
            )
        ).toBe(false);
        expect(
            deps.some(
                (item) =>
                    item.dependentTableId === projectedAuditReport?.id &&
                    item.tableId === 't-audit-users'
            )
        ).toBe(true);
        expect(
            deps.some(
                (item) =>
                    item.dependentTableId === projectedAccountView?.id &&
                    item.tableId === 't-public-users'
            )
        ).toBe(true);
        expect(
            deps.some(
                (item) =>
                    item.dependentTableId === projectedAccountView?.id &&
                    item.tableId === projectedAccounts?.id
            )
        ).toBe(true);
        expect(
            deps.every((item) =>
                (selected.diagram.tables ?? []).some(
                    (table) => table.id === item.tableId
                )
            )
        ).toBe(true);
        expect(
            deps.every((item) =>
                (selected.diagram.tables ?? []).some(
                    (table) => table.id === item.dependentTableId
                )
            )
        ).toBe(true);

        const withoutAccounts = build(base, incoming, operations, [
            'modify-report',
            'add-audit-report',
            'add-account-view',
        ]);
        expect(
            (withoutAccounts.diagram.dependencies ?? []).some(
                (item) => item.tableId === projectedAccounts?.id
            )
        ).toBe(false);

        const unselected = build(base, incoming, operations, []);
        expect(unselected.diagram.dependencies).toEqual(base.dependencies);
        expect(base.dependencies?.[0]?.tableId).toBe('t-public-users');
    });

    it('projects an independent CHECK only while its field prerequisite stays selected', () => {
        const incoming = diagram([
            table('in-products', 'products', {
                schema: null,
                fields: [
                    field('in-products-id', 'id', { primaryKey: true }),
                    field('in-products-price', 'price'),
                ],
                checkConstraints: [
                    {
                        id: 'in-products-check',
                        expression: 'price > 0',
                        createdAt: 0,
                    },
                ],
            }),
        ]);
        const operations: DiffOperation[] = [
            op({
                id: 'add-products',
                category: 'table',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'table',
                    schema: 'public',
                    name: 'products',
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'add-products-id',
                category: 'field',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'field',
                    schema: 'public',
                    table: 'products',
                    name: 'id',
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: ['add-products'],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'add-products-price',
                category: 'field',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'field',
                    schema: 'public',
                    table: 'products',
                    name: 'price',
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: ['add-products'],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'add-products-check',
                category: 'check',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'check',
                    schema: 'public',
                    table: 'products',
                    parentKind: 'table',
                    expression: 'price > 0',
                    occurrence: 0,
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: ['add-products', 'add-products-price'],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
        ];

        const withPrice = build(diagram(), incoming, operations, [
            'add-products',
            'add-products-id',
            'add-products-price',
            'add-products-check',
        ]);
        expect(
            withPrice.diagram.tables?.find((item) => item.name === 'products')
                ?.checkConstraints?.[0]?.expression
        ).toBe('price > 0');

        const withoutPrice = build(diagram(), incoming, operations, [
            'add-products',
            'add-products-id',
        ]);
        const products = withoutPrice.diagram.tables?.find(
            (item) => item.name === 'products'
        );
        expect(products?.fields.map((item) => item.name)).toEqual(['id']);
        expect(products?.checkConstraints).toEqual([]);
    });

    it('adds selected fields onto a newly added view', () => {
        const incoming = diagram([
            table('in-view', 'active_users', {
                schema: null,
                isView: true,
                fields: [field('in-view-id', 'id')],
            }),
        ]);
        const operations: DiffOperation[] = [
            op({
                id: 'add-view',
                category: 'view',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'view',
                    schema: 'public',
                    name: 'active_users',
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'add-view-id',
                category: 'field',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'field',
                    schema: 'public',
                    table: 'active_users',
                    name: 'id',
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: ['add-view'],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
        ];

        const result = build(diagram(), incoming, operations, [
            'add-view',
            'add-view-id',
        ]);
        const added = result.diagram.tables?.find(
            (item) => item.name === 'active_users'
        );
        expect(added?.isView).toBe(true);
        expect(added?.fields.map((item) => item.name)).toEqual(['id']);
    });

    it('keeps existing custom field order and appends incoming adds', () => {
        const base = diagram([
            table('items', 'items', {
                fields: [field('zeta', 'zeta'), field('alpha', 'alpha')],
            }),
        ]);
        const incoming = diagram([
            table('items-in', 'items', {
                fields: [
                    field('zeta-in', 'zeta'),
                    field('alpha-in', 'alpha'),
                    field('beta-in', 'beta'),
                    field('gamma-in', 'gamma'),
                ],
            }),
        ]);
        const operations = [
            op({
                id: 'add-gamma',
                category: 'field',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'field',
                    schema: 'public',
                    table: 'items',
                    name: 'gamma',
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
            op({
                id: 'add-beta',
                category: 'field',
                type: 'add',
                entityId: null,
                renameTo: null,
                identity: {
                    kind: 'field',
                    schema: 'public',
                    table: 'items',
                    name: 'beta',
                },
                before: null,
                after: null,
                changes: [],
                dependsOn: [],
                conflictsWith: [],
                requiresSelected: [],
                defaultSelected: true,
                blocked: false,
                warnings: [],
            } as DiffOperation),
        ];

        const result = build(base, incoming, operations, [
            'add-gamma',
            'add-beta',
        ]);

        expect(
            result.diagram.tables?.[0]?.fields.map((item) => item.name)
        ).toEqual(['zeta', 'alpha', 'beta', 'gamma']);
    });
});
