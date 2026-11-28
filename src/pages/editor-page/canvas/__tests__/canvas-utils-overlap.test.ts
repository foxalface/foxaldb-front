import { describe, expect, it } from 'vitest';
import type { DBTable } from '@/lib/domain/db-table';
import { MIN_TABLE_SIZE } from '@/lib/domain/db-table';
import { findOverlappingTables, findTableOverlapping } from '../canvas-utils';

const tableAt = (id: string, x: number, y: number): DBTable => ({
    id,
    name: id,
    x,
    y,
    fields: [
        {
            id: `${id}-pk`,
            name: 'id',
            type: { id: 'int', name: 'int' },
            unique: true,
            nullable: false,
            primaryKey: true,
            createdAt: 0,
        },
    ],
    indexes: [],
    color: '#fff',
    isView: false,
    createdAt: 0,
    width: MIN_TABLE_SIZE,
});

describe('table overlap detection', () => {
    it('reports no overlap for tables placed apart', () => {
        const tables = [
            tableAt('a', 0, 0),
            tableAt('b', MIN_TABLE_SIZE + 80, 0),
        ];
        const graph = findOverlappingTables({ tables });

        expect(graph.graph.get('a') ?? []).toEqual([]);
        expect(graph.graph.get('b') ?? []).toEqual([]);
    });

    it('reports overlap when table rects intersect', () => {
        const tables = [tableAt('a', 0, 0), tableAt('b', 40, 40)];
        const graph = findOverlappingTables({ tables });

        expect(graph.graph.get('a')).toContain('b');
        expect(graph.graph.get('b')).toContain('a');
    });

    it('uses DBTable geometry when updating overlap for a newly added table', () => {
        const existing = tableAt('a', 100, 100);
        const added = tableAt('b', 900, 100);
        let graph = findOverlappingTables({ tables: [existing] });

        graph = findTableOverlapping(
            { table: added },
            { tables: [existing, added] },
            graph
        );

        expect(graph.graph.get('b') ?? []).toEqual([]);
        expect(graph.graph.get('a') ?? []).toEqual([]);
    });
});
