import { describe, expect, it } from 'vitest';
import { queueableOperationIds } from '../canvas-operation-echo';

describe('canvas operation echoes', () => {
    it('keeps a user position edit while remote sync is active', () => {
        expect(
            queueableOperationIds(
                ['table-1', 'table-2'],
                new Set(['table-1']),
                true
            )
        ).toEqual(['table-1']);
    });

    it('drops a remote position echo while remote sync is active', () => {
        expect(
            queueableOperationIds(['table-2'], new Set(['table-1']), true)
        ).toEqual([]);
    });

    it('queues every edit when remote sync is idle', () => {
        expect(queueableOperationIds(['table-2'], new Set(), false)).toEqual([
            'table-2',
        ]);
    });
});
