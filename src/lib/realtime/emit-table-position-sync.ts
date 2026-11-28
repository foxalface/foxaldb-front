import type { ChartDBEvent } from '@/context/chartdb-context/chartdb-context';
import type { EventEmitter } from 'ahooks/lib/useEventEmitter';

interface BatchAction {
    action: string;
    data: Record<string, unknown>;
}

let stagedActions: BatchAction[] = [];

export const stageOperationActions = (
    actions: readonly BatchAction[]
): void => {
    stagedActions.push(...actions);
};

export const flushStagedOperationBatch = (
    events: EventEmitter<ChartDBEvent>
): void => {
    const actions = stagedActions;
    stagedActions = [];

    if (actions.length === 0) {
        return;
    }

    events.emit({
        action: 'apply_operation_batch',
        data: {
            coalesceKey: null,
            actions,
        },
    });
};

export interface TablePositionUpdate {
    id: string;
    x: number;
    y: number;
}

const isValidTableId = (id: string): boolean => id.length > 0;

const isFinitePosition = (value: number): boolean => Number.isFinite(value);

export const emitTablePositionSync = (
    _events: EventEmitter<ChartDBEvent>,
    updates: readonly TablePositionUpdate[]
): void => {
    const dedupedUpdates = new Map<string, TablePositionUpdate>();

    for (const update of updates) {
        if (!isValidTableId(update.id)) {
            continue;
        }

        if (!isFinitePosition(update.x) || !isFinitePosition(update.y)) {
            continue;
        }

        dedupedUpdates.set(update.id, {
            id: update.id,
            x: update.x,
            y: update.y,
        });
    }

    stageOperationActions(
        [...dedupedUpdates.values()].map((update) => ({
            action: 'update_table',
            data: {
                id: update.id,
                table: {
                    x: update.x,
                    y: update.y,
                },
            },
        }))
    );
};
