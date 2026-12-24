import { describe, expect, it } from 'vitest';
import { buildVisualExportFlowElements } from '@/lib/visual-export/build-visual-export-flow-elements';
import { DatabaseType } from '@/lib/domain/database-type';
import type { Diagram } from '@/lib/domain/diagram';
import type { DBField } from '@/lib/domain/db-field';
import {
    createFilterGroup,
    type FilterCondition,
} from '@/lib/domain/filter-expression';
import {
    diagramToFlowElements,
    relationshipEdgesFromDiagram,
} from '@/pages/editor-page/canvas/diagram-flow-elements';
import type { RelationshipEdgeType } from '@/pages/editor-page/canvas/relationship-edge/relationship-edge';

const createdAt = new Date(0);

const diagram: Diagram = {
    id: 'd1',
    name: 'Test',
    databaseType: DatabaseType.POSTGRESQL,
    createdAt,
    updatedAt: createdAt,
    tables: [
        {
            id: 'users',
            name: 'users',
            x: 100,
            y: 200,
            fields: [
                {
                    id: 'users-id',
                    name: 'id',
                    type: { id: 'bigint', name: 'bigint' },
                    primaryKey: true,
                    unique: true,
                    nullable: false,
                    createdAt: 1,
                },
            ],
            indexes: [],
            color: '#fff',
            isView: false,
            createdAt: 1,
        },
        {
            id: 'orders',
            name: 'orders',
            x: 400,
            y: 200,
            parentAreaId: 'area-1',
            fields: [
                {
                    id: 'orders-id',
                    name: 'id',
                    type: { id: 'bigint', name: 'bigint' },
                    primaryKey: true,
                    unique: true,
                    nullable: false,
                    createdAt: 1,
                },
            ],
            indexes: [],
            color: '#fff',
            isView: false,
            createdAt: 1,
        },
    ],
    areas: [
        {
            id: 'area-1',
            name: 'Commerce',
            x: 350,
            y: 150,
            width: 300,
            height: 200,
            color: '#88c',
        },
    ],
    notes: [
        {
            id: 'note-1',
            x: 50,
            y: 50,
            width: 120,
            height: 80,
            color: '#ff0',
            content: 'Check',
        },
    ],
};

describe('buildVisualExportFlowElements', () => {
    it('omits area nodes when areas disabled and keeps table positions', () => {
        const result = buildVisualExportFlowElements({
            diagram,
            filterExpression: null,
            showViews: true,
            showAreas: false,
            showNotes: true,
        });

        const users = result.nodes.find((n) => n.id === 'users');
        const orders = result.nodes.find((n) => n.id === 'orders');

        expect(result.nodes.some((n) => n.type === 'area')).toBe(false);
        expect(users?.position).toEqual({ x: 100, y: 200 });
        expect(orders?.position).toEqual({ x: 400, y: 200 });
    });

    it('omits note nodes when showNotes is false', () => {
        const result = buildVisualExportFlowElements({
            diagram,
            filterExpression: null,
            showViews: true,
            showAreas: true,
            showNotes: false,
        });

        expect(result.nodes.some((n) => n.type === 'note')).toBe(false);
    });

    it('hides relationships that reference a hidden view', () => {
        const result = buildVisualExportFlowElements({
            diagram: {
                ...diagram,
                tables: [
                    ...(diagram.tables ?? []),
                    {
                        id: 'active_users',
                        name: 'active_users',
                        x: 0,
                        y: 500,
                        fields: [
                            {
                                id: 'active-users-id',
                                name: 'id',
                                type: { id: 'bigint', name: 'bigint' },
                                primaryKey: true,
                                unique: true,
                                nullable: false,
                                createdAt: 1,
                            },
                        ],
                        indexes: [],
                        color: '#fff',
                        isView: true,
                        createdAt: 1,
                    },
                ],
                relationships: [
                    {
                        id: 'rel-users-view',
                        name: 'users_view',
                        sourceTableId: 'users',
                        targetTableId: 'active_users',
                        sourceFieldId: 'users-id',
                        targetFieldId: 'active-users-id',
                        sourceCardinality: 'one',
                        targetCardinality: 'one',
                        createdAt: 1,
                    },
                ],
            },
            filterExpression: null,
            showViews: false,
            showAreas: true,
            showNotes: true,
        });

        const view = result.nodes.find((node) => node.id === 'active_users');
        const relationship = result.edges.find(
            (edge) => edge.id === 'rel-users-view'
        );

        expect(view?.hidden).toBe(true);
        expect(relationship?.hidden).toBe(true);
    });
});

const field = (
    id: string,
    name: string,
    extras: Partial<DBField> = {}
): DBField => ({
    id,
    name,
    type: { id: 'bigint', name: 'bigint' },
    primaryKey: name === 'id',
    unique: name === 'id',
    nullable: name !== 'id',
    createdAt: 1,
    ...extras,
});

const relationshipDiagram = (): Diagram => ({
    id: 'export-geometry',
    name: 'Geometry',
    databaseType: DatabaseType.POSTGRESQL,
    createdAt,
    updatedAt: createdAt,
    tables: [
        {
            id: 'b3_r2_1793308060254',
            name: 'b3_r2_1793308060254',
            x: 40,
            y: 80,
            width: 224,
            expanded: true,
            fields: [field('b3-id', 'id')],
            indexes: [],
            color: '#fff',
            isView: false,
            createdAt: 1,
        },
        {
            id: 'posts',
            name: 'posts',
            x: 420,
            y: 80,
            width: 260,
            expanded: false,
            fields: [
                field('posts-id', 'id'),
                field('posts-title', 'title'),
                field('posts-user-id', 'user_id'),
                field('posts-status', 'status'),
            ],
            indexes: [],
            color: '#fff',
            isView: false,
            createdAt: 1,
        },
        {
            id: 'categories',
            name: 'categories',
            x: 40,
            y: 320,
            width: 280,
            expanded: true,
            fields: [
                field('categories-id', 'id'),
                field('categories-name', 'name'),
                field('categories-parent-id', 'parent_id'),
            ],
            indexes: [],
            color: '#fff',
            isView: false,
            createdAt: 1,
        },
    ],
    relationships: [
        {
            id: 'rel-posts-user',
            name: 'posts_user',
            sourceTableId: 'b3_r2_1793308060254',
            targetTableId: 'posts',
            sourceFieldId: 'b3-id',
            targetFieldId: 'posts-user-id',
            sourceCardinality: 'one',
            targetCardinality: 'many',
            createdAt: 1,
        },
        {
            id: 'rel-categories-parent',
            name: 'categories_parent',
            sourceTableId: 'categories',
            targetTableId: 'categories',
            sourceFieldId: 'categories-parent-id',
            targetFieldId: 'categories-id',
            sourceCardinality: 'many',
            targetCardinality: 'one',
            createdAt: 1,
        },
    ],
});

const relationshipEdges = (
    edges: ReturnType<typeof buildVisualExportFlowElements>['edges']
): RelationshipEdgeType[] =>
    edges.filter(
        (edge): edge is RelationshipEdgeType =>
            edge.type === 'relationship-edge'
    );

const tableNodeData = (
    nodes: ReturnType<typeof buildVisualExportFlowElements>['nodes'],
    tableId: string
) => {
    const node = nodes.find((item) => item.id === tableId);

    if (!node || node.type !== 'table') {
        return null;
    }

    return node.data;
};

describe('visual export relationship handle identity', () => {
    it('reuses editor source and target handles for ordinary and self-referencing relationships', () => {
        const diagram = relationshipDiagram();
        const exported = buildVisualExportFlowElements({
            diagram,
            filterExpression: null,
            showViews: true,
            showAreas: true,
            showNotes: true,
        });
        const editorEdges = relationshipEdgesFromDiagram(
            diagram.relationships ?? []
        );
        const exportEdges = relationshipEdges(exported.edges);

        expect(exportEdges).toHaveLength(2);
        expect(
            exportEdges.map((edge) => ({
                id: edge.id,
                source: edge.source,
                target: edge.target,
                sourceHandle: edge.sourceHandle,
                targetHandle: edge.targetHandle,
            }))
        ).toEqual(
            editorEdges.map((edge) => ({
                id: edge.id,
                source: edge.source,
                target: edge.target,
                sourceHandle: edge.sourceHandle,
                targetHandle: edge.targetHandle,
            }))
        );

        const ordinary = exportEdges.find(
            (edge) => edge.id === 'rel-posts-user'
        );
        const selfRef = exportEdges.find(
            (edge) => edge.id === 'rel-categories-parent'
        );

        expect(ordinary?.sourceHandle).toBe('left_rel_b3-id');
        expect(ordinary?.targetHandle).toBe('target_rel_0_posts-user-id');
        expect(selfRef?.source).toBe('categories');
        expect(selfRef?.target).toBe('categories');
        expect(selfRef?.sourceHandle).toBe('left_rel_categories-parent-id');
        expect(selfRef?.targetHandle).toBe('target_rel_0_categories-id');
        expect(selfRef?.sourceHandle).not.toBe(selfRef?.targetHandle);
    });

    it('keeps relationship handles when a collapsed table still exposes related fields', () => {
        const diagram = relationshipDiagram();
        const posts = diagram.tables?.find((table) => table.id === 'posts');

        expect(posts?.expanded).toBe(false);
        expect(posts?.fields.map((item) => item.id)).toContain('posts-user-id');

        const exported = buildVisualExportFlowElements({
            diagram,
            filterExpression: null,
            showViews: true,
            showAreas: false,
            showNotes: false,
        });
        const ordinary = relationshipEdges(exported.edges).find(
            (edge) => edge.id === 'rel-posts-user'
        );

        expect(ordinary?.hidden).toBe(false);
        expect(ordinary?.targetHandle).toBe('target_rel_0_posts-user-id');
        expect(tableNodeData(exported.nodes, 'posts')).toMatchObject({
            visibleFieldIds: null,
        });
    });

    it('hides filtered tables and keeps remaining relationship handles aligned with the editor', () => {
        const diagram = relationshipDiagram();
        const filterExpression = createFilterGroup(
            'and',
            [
                {
                    kind: 'condition',
                    id: 'categories-only',
                    target: 'table',
                    property: 'name',
                    operator: 'is',
                    value: 'categories',
                } satisfies FilterCondition,
            ],
            'root'
        );
        const exported = buildVisualExportFlowElements({
            diagram,
            filterExpression,
            showViews: true,
            showAreas: false,
            showNotes: false,
        });
        const editor = diagramToFlowElements(diagram, {
            databaseType: diagram.databaseType,
            showDBViews: true,
            forceShowTables: false,
            includeAreas: false,
            includeNotes: false,
            includeDependencies: false,
        });

        expect(exported.nodes.find((node) => node.id === 'posts')?.hidden).toBe(
            true
        );
        expect(
            exported.nodes.find((node) => node.id === 'categories')?.hidden
        ).toBe(false);

        const exportedSelfRef = relationshipEdges(exported.edges).find(
            (edge) => edge.id === 'rel-categories-parent'
        );
        const editorSelfRef = relationshipEdges(editor.edges).find(
            (edge) => edge.id === 'rel-categories-parent'
        );
        const exportedOrdinary = relationshipEdges(exported.edges).find(
            (edge) => edge.id === 'rel-posts-user'
        );

        expect(exportedOrdinary?.hidden).toBe(true);
        expect(exportedSelfRef?.hidden).toBe(false);
        expect(exportedSelfRef?.sourceHandle).toBe(editorSelfRef?.sourceHandle);
        expect(exportedSelfRef?.targetHandle).toBe(editorSelfRef?.targetHandle);
        expect(tableNodeData(exported.nodes, 'categories')).toMatchObject({
            visibleFieldIds: expect.any(Set),
        });
    });

    it('keeps self-reference handles when a relationship filter hides unrelated fields', () => {
        const diagram = relationshipDiagram();
        const filterExpression = createFilterGroup(
            'and',
            [
                {
                    kind: 'condition',
                    id: 'parent-rel',
                    target: 'relationship',
                    property: 'name',
                    operator: 'is',
                    value: 'categories_parent',
                } satisfies FilterCondition,
            ],
            'root'
        );
        const exported = buildVisualExportFlowElements({
            diagram,
            filterExpression,
            showViews: true,
            showAreas: false,
            showNotes: false,
        });
        const selfRef = relationshipEdges(exported.edges).find(
            (edge) => edge.id === 'rel-categories-parent'
        );
        const categories = tableNodeData(exported.nodes, 'categories');

        expect(selfRef?.hidden).toBe(false);
        expect(selfRef?.sourceHandle).toBe('left_rel_categories-parent-id');
        expect(selfRef?.targetHandle).toBe('target_rel_0_categories-id');
        expect([...(categories?.visibleFieldIds ?? [])].sort()).toEqual([
            'categories-id',
            'categories-parent-id',
        ]);
        expect(categories?.visibleFieldIds?.has('categories-name')).toBe(false);
    });
});
