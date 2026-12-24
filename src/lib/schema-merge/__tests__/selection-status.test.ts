import { describe, expect, it } from 'vitest';
import type { DiffOperation } from '../diff-types';
import { evaluateMergeSelectionStatus } from '../selection-status';

const operation = (
    id: string,
    extras: Partial<DiffOperation> = {}
): DiffOperation =>
    ({
        id,
        category: 'field',
        type: 'rename',
        entityId: id,
        renameTo: {
            kind: 'field',
            schema: 'public',
            table: 'products',
            name: 'amount',
        },
        identity: {
            kind: 'field',
            schema: 'public',
            table: 'products',
            name: 'price',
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
        ...extras,
    }) as DiffOperation;

describe('evaluateMergeSelectionStatus', () => {
    it('counts a symmetric conflictsWith pair once', () => {
        const operations = [
            operation('left', { conflictsWith: ['right'] }),
            operation('right', { conflictsWith: ['left'] }),
        ];

        const status = evaluateMergeSelectionStatus(
            operations,
            new Set(['left', 'right'])
        );

        expect(status.conflicts).toHaveLength(1);
        expect(status.blocking).toBe(true);
    });

    it('blocks merge when requiresSelected is unsatisfied', () => {
        const operations = [
            operation('rename', { requiresSelected: ['check-delete'] }),
            operation('check-delete', { type: 'delete', renameTo: null }),
        ];

        expect(
            evaluateMergeSelectionStatus(operations, new Set(['rename']))
                .blocking
        ).toBe(true);
        expect(
            evaluateMergeSelectionStatus(
                operations,
                new Set(['rename', 'check-delete'])
            ).blocking
        ).toBe(false);
    });

    it('does not block merge for an unselected blocked operation', () => {
        const operations = [
            operation('safe'),
            operation('blocked', { blocked: true, defaultSelected: false }),
        ];

        expect(
            evaluateMergeSelectionStatus(operations, new Set(['safe'])).blocking
        ).toBe(false);
    });
});
