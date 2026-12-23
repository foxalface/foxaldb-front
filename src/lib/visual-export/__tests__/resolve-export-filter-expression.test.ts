import { describe, expect, it } from 'vitest';
import { resolveExportFilterExpression } from '@/lib/visual-export/resolve-export-filter-expression';
import { DatabaseType } from '@/lib/domain/database-type';
import type { Diagram } from '@/lib/domain/diagram';
import { emptyFilterGroup } from '@/lib/domain/filter-expression';

const now = new Date(0);

const diagram: Diagram = {
    id: 'd1',
    name: 'Test',
    databaseType: DatabaseType.POSTGRESQL,
    createdAt: now,
    updatedAt: now,
    tables: [],
};

describe('resolveExportFilterExpression', () => {
    it('blocks current selection when editor filter is inactive', () => {
        const result = resolveExportFilterExpression({
            selection: { kind: 'current' },
            diagram,
            editorExpression: emptyFilterGroup(),
            editorPreservesReferences: false,
            savedFilters: [],
        });

        expect(result.exportBlocked).toBe(true);
        expect(result.blockReason).toBe('current_inactive');
    });

    it('allows all selection without an expression', () => {
        const result = resolveExportFilterExpression({
            selection: { kind: 'all' },
            diagram,
            editorExpression: emptyFilterGroup(),
            editorPreservesReferences: false,
            savedFilters: [],
        });

        expect(result.exportBlocked).toBe(false);
        expect(result.expression).toBeNull();
    });
});
