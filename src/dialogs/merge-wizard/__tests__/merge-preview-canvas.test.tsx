import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DatabaseType } from '@/lib/domain/database-type';
import type { Diagram } from '@/lib/domain/diagram';
import { emptyMergePreviewDecorations } from '@/lib/schema-merge/preview/preview-types';
import { buildSchemaMergePreview } from '@/lib/schema-merge/preview/build-schema-merge-preview';
import type { DiffOperation } from '@/lib/schema-merge/diff-types';
import type { DBField } from '@/lib/domain/db-field';
import type { DBTable } from '@/lib/domain/db-table';
import { LocalConfigProvider } from '@/context/local-config-context/local-config-provider';
import { ThemeProvider } from '@/context/theme-context/theme-provider';
import { MergePreviewCanvas } from '../merge-preview-canvas';
import { diagramToFlowElements } from '@/pages/editor-page/canvas/diagram-flow-elements';
import { projectCanvasVisibility } from '@/pages/editor-page/canvas/canvas-filter-visibility';
import { emptyFilterGroup } from '@/lib/domain/filter-expression';

vi.mock('react-i18next', () => ({
    useTranslation: () => ({
        t: (key: string) => key,
    }),
}));

const diagram: Diagram = {
    id: 'preview-diagram',
    name: 'Preview',
    databaseType: DatabaseType.POSTGRESQL,
    tables: [
        {
            id: 't-users',
            name: 'users',
            schema: 'public',
            x: 0,
            y: 0,
            fields: [
                {
                    id: 'f-id',
                    name: 'id',
                    type: { id: 'int', name: 'int' },
                    primaryKey: true,
                    unique: false,
                    nullable: false,
                    createdAt: 0,
                },
            ],
            indexes: [],
            color: '#8eb7ff',
            isView: false,
            createdAt: 0,
        },
        {
            id: 'v-active',
            name: 'active_users',
            schema: 'public',
            x: 300,
            y: 0,
            fields: [],
            indexes: [],
            color: '#b0b0b0',
            isView: true,
            createdAt: 0,
        },
    ],
    relationships: [
        {
            id: 'r1',
            name: 'users_posts',
            sourceTableId: 't-users',
            targetTableId: 't-users',
            sourceFieldId: 'f-id',
            targetFieldId: 'f-id',
            sourceCardinality: 'one',
            targetCardinality: 'many',
            createdAt: 0,
        },
    ],
    createdAt: new Date(0),
    updatedAt: new Date(0),
};

const renderPreview = () =>
    render(
        <ThemeProvider>
            <LocalConfigProvider>
                <div className="h-96 w-full">
                    <MergePreviewCanvas
                        diagram={diagram}
                        decorations={emptyMergePreviewDecorations()}
                    />
                </div>
            </LocalConfigProvider>
        </ThemeProvider>
    );

describe('MergePreviewCanvas', () => {
    afterEach(() => {
        cleanup();
    });

    it('mounts an isolated preview canvas with controls', () => {
        renderPreview();

        expect(
            screen.getByTestId('merge-preview-canvas-root')
        ).toBeInTheDocument();
        expect(screen.getByTestId('merge-preview-canvas')).toBeInTheDocument();
        expect(
            screen.getByTestId('merge-preview-controls')
        ).toBeInTheDocument();
        expect(screen.getByLabelText('toolbar.zoom_in')).toBeInTheDocument();
        expect(screen.getByLabelText('toolbar.zoom_out')).toBeInTheDocument();
        expect(screen.getByLabelText('toolbar.show_all')).toBeInTheDocument();
    });

    it('renders table and view nodes', () => {
        renderPreview();

        expect(screen.getByText('users')).toBeInTheDocument();
        expect(screen.getByText('active_users')).toBeInTheDocument();
    });

    it('does not mutate the source diagram while rendering the isolated preview', () => {
        const snapshot = structuredClone(diagram);

        renderPreview();

        expect(diagram).toEqual(snapshot);
        expect(diagram.tables?.[0]?.x).toBe(0);
        expect(diagram.tables?.[0]?.y).toBe(0);
        expect(diagram.relationships?.[0]?.sourceFieldId).toBe('f-id');
    });

    it('remounts a fresh isolated preview without leaking the previous canvas', () => {
        const first = renderPreview();

        expect(screen.getByTestId('merge-preview-canvas')).toBeInTheDocument();
        first.unmount();

        expect(
            screen.queryByTestId('merge-preview-canvas')
        ).not.toBeInTheDocument();

        renderPreview();

        expect(screen.getByTestId('merge-preview-canvas')).toBeInTheDocument();
        expect(screen.getByText('users')).toBeInTheDocument();
    });

    it('keeps editor relationship handle identities on the isolated preview canvas', () => {
        const flow = diagramToFlowElements(diagram, {
            databaseType: diagram.databaseType,
            forceShowTables: true,
            showDBViews: true,
        });
        const relationship = flow.edges.find((edge) => edge.id === 'r1');

        expect(relationship?.source).toBe('t-users');
        expect(relationship?.target).toBe('t-users');
        expect(relationship?.sourceHandle).toBe('left_rel_f-id');
        expect(relationship?.targetHandle).toBe('target_rel_0_f-id');
    });

    it('renders buildSchemaMergePreview output with decoration semantics', () => {
        const previewField = (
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

        const previewTable = (
            id: string,
            name: string,
            fields: DBField[]
        ): DBTable => ({
            id,
            name,
            schema: 'public',
            x: 0,
            y: 0,
            fields,
            indexes: [],
            color: '#8eb7ff',
            isView: false,
            createdAt: 0,
        });

        const baseDiagram: Diagram = {
            id: 'base',
            name: 'Base',
            databaseType: DatabaseType.POSTGRESQL,
            tables: [
                previewTable('t1', 'users', [
                    previewField('f1', 'name'),
                    previewField('f2', 'legacy'),
                ]),
            ],
            relationships: [
                {
                    id: 'r-del',
                    name: 'rel',
                    sourceTableId: 't1',
                    targetTableId: 't1',
                    sourceFieldId: 'f1',
                    targetFieldId: 'f1',
                    sourceCardinality: 'one',
                    targetCardinality: 'many',
                    createdAt: 0,
                },
            ],
            createdAt: new Date(0),
            updatedAt: new Date(0),
        };

        const operations: DiffOperation[] = [
            {
                id: 'rename-field',
                category: 'field',
                type: 'rename',
                entityId: 'f1',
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
            },
            {
                id: 'delete-field',
                category: 'field',
                type: 'delete',
                entityId: 'f2',
                renameTo: null,
                identity: {
                    kind: 'field',
                    schema: 'public',
                    table: 'users',
                    name: 'legacy',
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
            },
            {
                id: 'delete-rel',
                category: 'relationship',
                type: 'delete',
                entityId: 'r-del',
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
                        table: 'users',
                        field: 'name',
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
            },
        ];

        const projection = buildSchemaMergePreview({
            baseDiagram,
            incomingDiagram: {
                ...baseDiagram,
                id: 'incoming',
            },
            operations,
            selectedOperationIds: new Set([
                'rename-field',
                'delete-field',
                'delete-rel',
            ]),
            viewsCompared: false,
            defaultSchema: 'public',
        });

        render(
            <ThemeProvider>
                <LocalConfigProvider>
                    <div className="h-96 w-full">
                        <MergePreviewCanvas
                            diagram={projection.diagram}
                            decorations={projection.decorations}
                        />
                    </div>
                </LocalConfigProvider>
            </ThemeProvider>
        );

        expect(screen.getByText('full_name')).toBeInTheDocument();
        expect(screen.getByText('legacy')).toBeInTheDocument();
        expect(
            document.querySelector('[data-merge-change="rename"]')
        ).toBeTruthy();
        expect(
            document.querySelector('[data-merge-change="delete"]')
        ).toBeTruthy();
        expect(
            screen.getByLabelText('merge_wizard.result.change.rename')
        ).toBeInTheDocument();
    });

    it('renders default-schema additions when incoming tables omit schema', () => {
        const previewField = (
            id: string,
            name: string,
            overrides: Partial<DBField> = {}
        ): DBField => ({
            id,
            name,
            type: { id: 'bigint', name: 'bigint' },
            primaryKey: name === 'id',
            unique: false,
            nullable: name !== 'id',
            createdAt: 0,
            ...overrides,
        });
        const previewTable = (
            id: string,
            name: string,
            schema: string | null,
            fields: DBField[]
        ): DBTable => ({
            id,
            name,
            schema,
            x: 0,
            y: 0,
            width: 280,
            fields,
            indexes: [],
            color: '#8eb7ff',
            isView: false,
            createdAt: 0,
        });
        const baseDiagram: Diagram = {
            id: 'base',
            name: 'Base',
            databaseType: DatabaseType.POSTGRESQL,
            tables: [
                previewTable('t-users', 'users', 'public', [
                    previewField('f-id', 'id'),
                ]),
            ],
            relationships: [],
            createdAt: new Date(0),
            updatedAt: new Date(0),
        };
        const incomingDiagram: Diagram = {
            ...baseDiagram,
            id: 'incoming',
            tables: [
                previewTable('in-1', 'table_1', null, [
                    previewField('in-1-id', 'id'),
                    previewField('in-1-fk', 'table_b_id'),
                ]),
                previewTable('in-b', 'table_b', null, [
                    previewField('in-b-id', 'id'),
                ]),
            ],
            relationships: [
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
            ],
        };
        const operations: DiffOperation[] = [
            {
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
            },
            {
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
            },
            {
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
            },
            {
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
            },
            {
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
            },
            {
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
            },
        ];
        const projection = buildSchemaMergePreview({
            baseDiagram,
            incomingDiagram,
            operations,
            selectedOperationIds: new Set([
                'add-table-1',
                'add-table-b',
                'add-field-table-1-id',
                'add-field-fk',
                'add-field-table-b-id',
                'add-rel',
            ]),
            viewsCompared: false,
            defaultSchema: 'public',
        });
        const addedIds = (projection.diagram.tables ?? [])
            .filter(
                (table) => table.name === 'table_1' || table.name === 'table_b'
            )
            .map((table) => table.id);
        const flow = diagramToFlowElements(projection.diagram, {
            databaseType: projection.diagram.databaseType,
            forceShowTables: true,
            showDBViews: true,
        });
        const visibility = projectCanvasVisibility({
            diagram: projection.diagram,
            expression: emptyFilterGroup(),
            showViews: true,
            forceShownTableIds: new Set(),
        });

        expect(addedIds).toHaveLength(2);
        expect(
            flow.nodes
                .filter((node) => addedIds.includes(node.id))
                .every((node) => node.hidden !== true)
        ).toBe(true);
        expect(visibility).toBeNull();
        expect(baseDiagram.tables).toHaveLength(1);

        render(
            <ThemeProvider>
                <LocalConfigProvider>
                    <div className="h-96 w-full">
                        <MergePreviewCanvas
                            diagram={projection.diagram}
                            decorations={projection.decorations}
                        />
                    </div>
                </LocalConfigProvider>
            </ThemeProvider>
        );

        expect(screen.getByText('users')).toBeInTheDocument();
        expect(screen.getByText('table_1')).toBeInTheDocument();
        expect(screen.getByText('table_b')).toBeInTheDocument();
        expect(screen.getByText('table_b_id')).toBeInTheDocument();
        expect(
            document.querySelector('[data-merge-change="add"]')
        ).toBeTruthy();
    });
});

describe('merge preview flow props', () => {
    it('documents readonly interaction policy', async () => {
        const module = await import('../merge-preview-canvas');

        expect(module.MergePreviewCanvas).toBeDefined();
    });
});
