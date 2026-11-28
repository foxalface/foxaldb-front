import { EventEmitter } from 'ahooks/lib/useEventEmitter';
import { describe, expect, it } from 'vitest';
import type { ChartDBEvent } from '@/context/chartdb-context/chartdb-context';
import {
    emitTablePositionSync,
    flushStagedOperationBatch,
    stageOperationActions,
} from '../emit-table-position-sync';

describe('emitTablePositionSync', () => {
    it('stages drag-end table positions into one apply_operation_batch', () => {
        const events = new EventEmitter<ChartDBEvent>();
        const seen: ChartDBEvent[] = [];
        const emit = events.emit.bind(events);
        events.emit = (event: ChartDBEvent) => {
            seen.push(event);
            return emit(event);
        };

        emitTablePositionSync(events, [
            { id: 't-a', x: 10, y: 20 },
            { id: 't-b', x: 30, y: 40 },
        ]);
        stageOperationActions([
            {
                action: 'update_area',
                data: { id: 'area-1', attributes: { x: 1, y: 2 } },
            },
        ]);
        flushStagedOperationBatch(events);

        expect(seen).toHaveLength(1);
        expect(seen[0]?.action).toBe('apply_operation_batch');
        const batch = seen[0];
        expect(batch?.action).toBe('apply_operation_batch');
        if (batch?.action !== 'apply_operation_batch') {
            throw new Error('expected operation batch');
        }
        const actions = batch.data.actions;
        expect(actions.map((item) => item.action)).toEqual([
            'update_table',
            'update_table',
            'update_area',
        ]);
        expect(actions[0]?.data).toMatchObject({
            id: 't-a',
            table: { x: 10, y: 20 },
        });
    });
});
