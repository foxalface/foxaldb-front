import { describe, expect, it } from 'vitest';
import { buildVisualExportFlowElements } from '@/lib/visual-export/build-visual-export-flow-elements';
import { DatabaseType } from '@/lib/domain/database-type';
import type { Diagram } from '@/lib/domain/diagram';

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
