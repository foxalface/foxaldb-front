import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { DatabaseType } from '@/lib/domain/database-type';
import type { Diagram } from '@/lib/domain/diagram';
import type { DBField } from '@/lib/domain/db-field';
import type { DBRelationship } from '@/lib/domain/db-relationship';
import type { DBTable } from '@/lib/domain/db-table';
import {
    createFilterGroup,
    type FilterCondition,
} from '@/lib/domain/filter-expression';
import { buildVisualExportFlowElements } from '@/lib/visual-export/build-visual-export-flow-elements';
import { getCompleteDiagramCaptureLayout } from '@/lib/visual-export/visual-export-capture-layout';
import { getVisualExportOutputDimensions } from '@/lib/visual-export/visual-export-options';
import {
    visualExportPresentationViewport,
    visualExportViewportFromCaptureTransform,
} from '@/lib/visual-export/visual-export-viewport-snapshot';
import {
    diagramToFlowElements,
    relationshipEdgesFromDiagram,
} from '../diagram-flow-elements';
import type { RelationshipEdgeType } from '../relationship-edge/relationship-edge';

const createdAt = new Date(0);
const here = dirname(fileURLToPath(import.meta.url));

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

const table = (
    id: string,
    name: string,
    fields: DBField[],
    extras: Partial<DBTable> = {}
): DBTable => ({
    id,
    name,
    schema: 'public',
    x: extras.x ?? 0,
    y: extras.y ?? 0,
    fields,
    indexes: [],
    color: '#fff',
    isView: false,
    createdAt: 1,
    ...extras,
});

const relationship = (
    id: string,
    sourceTableId: string,
    targetTableId: string,
    sourceFieldId: string,
    targetFieldId: string
): DBRelationship => ({
    id,
    name: id,
    sourceTableId,
    targetTableId,
    sourceFieldId,
    targetFieldId,
    sourceCardinality: 'one',
    targetCardinality: 'many',
    createdAt: 1,
});

const geometryDiagram = (): Diagram => ({
    id: 'geometry-integrity',
    name: 'Geometry integrity',
    databaseType: DatabaseType.POSTGRESQL,
    createdAt,
    updatedAt: createdAt,
    tables: [
        table('users', 'users', [field('users-id', 'id')], {
            x: 40,
            y: 40,
            width: 224,
            expanded: true,
        }),
        table(
            'posts',
            'posts',
            [
                field('posts-id', 'id'),
                field('posts-title', 'title'),
                field('posts-body', 'body'),
                field('posts-status', 'status'),
                field('posts-user-id', 'user_id'),
            ],
            { x: 420, y: 40, width: 360, expanded: true }
        ),
        table(
            'categories',
            'categories',
            [
                field('categories-id', 'id'),
                field('categories-name', 'name'),
                field('categories-parent-id', 'parent_id'),
            ],
            { x: 40, y: 320, width: 280, expanded: true }
        ),
        table(
            'orders',
            'orders',
            [
                field('orders-id', 'id'),
                field('orders-user-id', 'user_id'),
                field('orders-billing-user-id', 'billing_user_id'),
            ],
            {
                x: 420,
                y: 320,
                width: 240,
                expanded: true,
                parentAreaId: 'area-commerce',
            }
        ),
        table(
            'audit_log',
            'audit_log',
            Array.from({ length: 12 }, (_, index) =>
                field(`audit-${index}`, `col_${index}`)
            ),
            { x: 40, y: 560, width: 520, expanded: false }
        ),
    ],
    areas: [
        {
            id: 'area-commerce',
            name: 'Commerce',
            x: 380,
            y: 280,
            width: 320,
            height: 220,
            color: '#88c',
        },
    ],
    relationships: [
        relationship(
            'rel-posts-user',
            'users',
            'posts',
            'users-id',
            'posts-user-id'
        ),
        relationship(
            'rel-categories-parent',
            'categories',
            'categories',
            'categories-parent-id',
            'categories-id'
        ),
        relationship(
            'rel-orders-user',
            'users',
            'orders',
            'users-id',
            'orders-user-id'
        ),
        relationship(
            'rel-orders-billing',
            'users',
            'orders',
            'users-id',
            'orders-billing-user-id'
        ),
    ],
});

const relationshipEdges = (
    edges: ReturnType<typeof diagramToFlowElements>['edges']
): RelationshipEdgeType[] =>
    edges.filter(
        (edge): edge is RelationshipEdgeType =>
            edge.type === 'relationship-edge'
    );

const readSource = (relativeFromCanvas: string): string =>
    readFileSync(join(here, relativeFromCanvas), 'utf8');

describe('React Flow geometry integrity', () => {
    it('keeps stable node ids and world positions independent of preview size', () => {
        const diagram = geometryDiagram();
        const flow = diagramToFlowElements(diagram, {
            databaseType: diagram.databaseType,
            forceShowTables: true,
            showDBViews: true,
            includeAreas: true,
            includeNotes: false,
            includeDependencies: false,
        });

        expect(flow.nodes.map((node) => node.id).sort()).toEqual(
            [
                'area-commerce',
                'audit_log',
                'categories',
                'orders',
                'posts',
                'users',
            ].sort()
        );
        expect(
            flow.nodes.find((node) => node.id === 'users')?.position
        ).toEqual({ x: 40, y: 40 });
        expect(
            flow.nodes.find((node) => node.id === 'posts')?.position
        ).toEqual({ x: 420, y: 40 });
        expect(
            flow.nodes.find((node) => node.id === 'orders')?.position
        ).toEqual({ x: 420, y: 320 });
        expect(
            flow.nodes.find((node) => node.id === 'audit_log')?.position
        ).toEqual({ x: 40, y: 560 });
    });

    it('maps ordinary, self-referencing, multi-edge and deep-field handles', () => {
        const edges = relationshipEdgesFromDiagram(
            geometryDiagram().relationships ?? []
        );

        expect(
            edges.map((edge) => ({
                id: edge.id,
                source: edge.source,
                target: edge.target,
                sourceHandle: edge.sourceHandle,
                targetHandle: edge.targetHandle,
            }))
        ).toEqual([
            {
                id: 'rel-posts-user',
                source: 'users',
                target: 'posts',
                sourceHandle: 'left_rel_users-id',
                targetHandle: 'target_rel_0_posts-user-id',
            },
            {
                id: 'rel-categories-parent',
                source: 'categories',
                target: 'categories',
                sourceHandle: 'left_rel_categories-parent-id',
                targetHandle: 'target_rel_0_categories-id',
            },
            {
                id: 'rel-orders-user',
                source: 'users',
                target: 'orders',
                sourceHandle: 'left_rel_users-id',
                targetHandle: 'target_rel_0_orders-user-id',
            },
            {
                id: 'rel-orders-billing',
                source: 'users',
                target: 'orders',
                sourceHandle: 'left_rel_users-id',
                targetHandle: 'target_rel_0_orders-billing-user-id',
            },
        ]);
    });

    it('assigns distinct target handles when two relationships share a field', () => {
        const edges = relationshipEdgesFromDiagram([
            relationship(
                'rel-a',
                'users',
                'posts',
                'users-id',
                'posts-user-id'
            ),
            relationship(
                'rel-b',
                'users',
                'posts',
                'users-id',
                'posts-user-id'
            ),
        ]);

        expect(edges[0]?.targetHandle).toBe('target_rel_0_posts-user-id');
        expect(edges[1]?.targetHandle).toBe('target_rel_1_posts-user-id');
        expect(edges[0]?.sourceHandle).toBe(edges[1]?.sourceHandle);
    });

    it('keeps editor and visual-export relationship handles identical after filters', () => {
        const diagram = geometryDiagram();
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
        const editor = diagramToFlowElements(diagram, {
            databaseType: diagram.databaseType,
            forceShowTables: false,
            showDBViews: true,
            includeAreas: true,
            includeNotes: false,
            includeDependencies: false,
        });
        const exported = buildVisualExportFlowElements({
            diagram,
            filterExpression,
            showViews: true,
            showAreas: true,
            showNotes: false,
        });
        const editorSelfRef = relationshipEdges(editor.edges).find(
            (edge) => edge.id === 'rel-categories-parent'
        );
        const exportedSelfRef = relationshipEdges(exported.edges).find(
            (edge) => edge.id === 'rel-categories-parent'
        );
        const exportedOrdinary = relationshipEdges(exported.edges).find(
            (edge) => edge.id === 'rel-posts-user'
        );

        expect(exported.nodes.find((node) => node.id === 'posts')?.hidden).toBe(
            true
        );
        expect(exportedOrdinary?.hidden).toBe(true);
        expect(exportedSelfRef?.hidden).toBe(false);
        expect(exportedSelfRef?.sourceHandle).toBe(editorSelfRef?.sourceHandle);
        expect(exportedSelfRef?.targetHandle).toBe(editorSelfRef?.targetHandle);
        expect(
            exported.nodes.find((node) => node.id === 'area-commerce')?.hidden
        ).toBe(true);
    });

    it('keeps capture layout independent of preview presentation scale', () => {
        const layout = getCompleteDiagramCaptureLayout(
            { x: 40, y: 40, width: 900, height: 700 },
            32
        );
        const captureViewport =
            visualExportViewportFromCaptureTransform(layout);

        expect(layout.transform.endsWith('scale(1)')).toBe(true);
        expect(visualExportPresentationViewport(layout, 0.2)).toEqual({
            x: captureViewport.x * 0.2,
            y: captureViewport.y * 0.2,
            zoom: 0.2,
        });
        expect(visualExportPresentationViewport(layout, 0.8)).toEqual({
            x: captureViewport.x * 0.8,
            y: captureViewport.y * 0.8,
            zoom: 0.8,
        });
        expect(layout.width).toBe(964);
        expect(layout.height).toBe(764);
    });

    it('changes raster output size with pixel ratio only', () => {
        const oneX = getVisualExportOutputDimensions(800, 400, 'png', 1);
        const twoX = getVisualExportOutputDimensions(800, 400, 'png', 2);
        const svg = getVisualExportOutputDimensions(800, 400, 'svg', 2);

        expect(oneX).toEqual({ width: 800, height: 400 });
        expect(twoX).toEqual({ width: 1600, height: 800 });
        expect(svg).toEqual({ width: 800, height: 400 });
    });

    it('does not apply ancestor CSS scale above the visual export React Flow stage', () => {
        const stage = readSource(
            '../../../../dialogs/export-wizard/visual/visual-export-stage.tsx'
        );
        const stageCss = readSource(
            '../../../../dialogs/export-wizard/visual/visual-export-stage.css'
        );
        const previewPanel = readSource(
            '../../../../dialogs/export-wizard/visual/visual-export-preview-panel.tsx'
        );

        expect(stage).toContain('visualExportPresentationViewport');
        expect(stage).toContain('setViewport(viewport, { duration: 0 })');
        expect(stage).not.toMatch(/transform:\s*`?scale\(/);
        expect(stageCss).not.toMatch(/transform:\s*scale\(/);
        expect(previewPanel).not.toMatch(/transform:\s*scale\(/);
        expect(stage).toContain('layout.width * presentationScale');
        expect(stage).toContain('layout.height * presentationScale');
    });

    it('keeps relationship routing based on measured node geometry', () => {
        const edgeSource = readSource(
            '../relationship-edge/relationship-edge.tsx'
        );

        expect(edgeSource).toContain('sourceNode?.measured.width');
        expect(edgeSource).toContain('targetNode?.measured.width');
        expect(edgeSource).toContain('RIGHT_HANDLE_ID_PREFIX');
        expect(edgeSource).toContain('leftToLeft');
        expect(edgeSource).toContain('rightToRight');
        expect(edgeSource).not.toMatch(
            /source === target[\s\S]{0,80}sourceSide:\s*'left'/
        );
    });
});
