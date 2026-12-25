import { describe, expect, it } from 'vitest';
import type { DBTable } from '../../db-table';
import { checkAnalysisFingerprintHex } from '../fingerprint';
import {
    buildCheckAnalysisSnapshot,
    createTableOccurrenceIdAllocator,
    listFieldCheckOccurrences,
    listTableCheckOccurrences,
} from '../snapshot';
import { buildProductsExportDiagram } from './products-export-fixture';
import { checkOccurrenceKey } from '../types';

const tableShell = (
    overrides: Partial<DBTable> & Pick<DBTable, 'id'>
): DBTable => ({
    id: overrides.id,
    name: overrides.name ?? 't',
    x: 0,
    y: 0,
    fields: overrides.fields ?? [],
    indexes: [],
    color: '#fff',
    isView: false,
    createdAt: 1,
    checkConstraints: overrides.checkConstraints,
});

describe('CHECK occurrence ID allocation', () => {
    it('disambiguates duplicate persisted IDs without colliding with :2-shaped ids', () => {
        const allocate = createTableOccurrenceIdAllocator();
        const table = tableShell({
            id: 't1',
            checkConstraints: [
                { id: 'dup', expression: 'a > 0', createdAt: 1 },
                { id: 'dup', expression: 'b > 0', createdAt: 1 },
                { id: 'dup:2', expression: 'c > 0', createdAt: 1 },
                { id: 'dup:3', expression: 'd > 0', createdAt: 1 },
            ],
        });

        const occurrences = listTableCheckOccurrences(table, allocate);
        const ids = occurrences.map((entry) => entry.occurrenceId);
        const unique = new Set(ids);

        expect(unique.size).toBe(ids.length);
        expect(ids[0]).toBe('dup');
        expect(ids).toContain('dup:2');
        expect(ids).toContain('dup:3');
        expect(ids.some((id) => id.startsWith('__foxaldb:dup:'))).toBe(true);
    });

    it('keeps table and field scopes distinct under shared allocation', () => {
        const allocate = createTableOccurrenceIdAllocator();
        const fieldId = '12345';
        const table = tableShell({
            id: 't-shared',
            fields: [
                {
                    id: fieldId,
                    name: 'amount',
                    type: { id: 'int', name: 'int' },
                    primaryKey: false,
                    unique: false,
                    nullable: true,
                    createdAt: 1,
                    check: 'amount > 0',
                },
            ],
            checkConstraints: [
                { id: fieldId, expression: 'amount > 0', createdAt: 1 },
            ],
        });

        const tableOcc = listTableCheckOccurrences(table, allocate);
        const fieldOcc = listFieldCheckOccurrences(table, allocate);

        expect(tableOcc[0]?.occurrenceId).toBe(fieldId);
        expect(fieldOcc[0]?.occurrenceId).not.toBe(fieldId);
        expect(
            checkOccurrenceKey({
                tableId: table.id,
                scope: 'table',
                occurrenceId: tableOcc[0]?.occurrenceId ?? '',
            })
        ).not.toBe(
            checkOccurrenceKey({
                tableId: table.id,
                scope: 'field',
                occurrenceId: fieldOcc[0]?.occurrenceId ?? '',
                fieldId,
            })
        );
    });

    it('preserves distinct identities for identical SQL with different ids', () => {
        const table = tableShell({
            id: 't-expr',
            checkConstraints: [
                { id: 'a', expression: 'x > 0', createdAt: 1 },
                { id: 'b', expression: 'x > 0', createdAt: 1 },
            ],
        });

        const { snapshot } = buildCheckAnalysisSnapshot({
            ...buildProductsExportDiagram(),
            tables: [table],
        });

        const checks = snapshot.tables[0]?.checks ?? [];
        const ids = checks.map((check) => check.id);

        expect(new Set(ids).size).toBe(2);
    });

    it('remains deterministic for the same source', () => {
        const diagram = buildProductsExportDiagram();
        const first = buildCheckAnalysisSnapshot(diagram);
        const second = buildCheckAnalysisSnapshot(diagram);

        expect(first.identities).toEqual(second.identities);
        expect(checkAnalysisFingerprintHex(diagram)).toBe(
            checkAnalysisFingerprintHex(diagram)
        );
    });

    it('keeps generated occurrence ids within the backend 255-byte cap', () => {
        const longId = 'x'.repeat(250);
        const allocate = createTableOccurrenceIdAllocator();
        const table = tableShell({
            id: 't-long',
            checkConstraints: [
                { id: longId, expression: 'a > 0', createdAt: 1 },
                { id: longId, expression: 'b > 0', createdAt: 1 },
            ],
        });

        const ids = listTableCheckOccurrences(table, allocate).map(
            (entry) => entry.occurrenceId
        );
        const encoder = new TextEncoder();

        expect(ids).toHaveLength(2);
        expect(new Set(ids).size).toBe(2);
        for (const id of ids) {
            expect(encoder.encode(id).length).toBeLessThanOrEqual(255);
        }
        expect(ids[1]?.startsWith('__foxaldb:')).toBe(true);
    });
});
