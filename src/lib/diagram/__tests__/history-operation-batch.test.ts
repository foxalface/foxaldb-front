import { describe, expect, it } from 'vitest';
import type { RedoUndoAction } from '@/context/history-context/redo-undo-action';
import { historyActionToBatch } from '../history-operation-batch';

describe('historyActionToBatch', () => {
    it.each([
        [
            'undo index removal',
            'undo' as const,
            {
                action: 'removeIndex',
                undoData: {
                    tableId: 't1',
                    index: {
                        id: 'ix1',
                        name: 'users_email',
                        unique: true,
                        fieldIds: ['email'],
                        isPrimaryKey: false,
                        createdAt: 1,
                    },
                },
                redoData: {
                    tableId: 't1',
                    indexId: 'ix1',
                },
            } satisfies RedoUndoAction,
            ['add_index'],
        ],
        [
            'undo check constraint removal',
            'undo' as const,
            {
                action: 'removeCheckConstraint',
                undoData: {
                    tableId: 't1',
                    constraint: {
                        id: 'chk1',
                        expression: 'amount > 0',
                        createdAt: 1,
                    },
                },
                redoData: { tableId: 't1', constraintId: 'chk1' },
            } satisfies RedoUndoAction,
            ['add_check_constraint'],
        ],
    ])(
        'maps %s to authoritative actions',
        (_label, direction, entry, expected) => {
            const batch = historyActionToBatch(direction, entry);
            expect(batch.map((item) => item.action)).toEqual(expected);
        }
    );
});
