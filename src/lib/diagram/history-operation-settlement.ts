import type { RedoUndoAction } from '@/context/history-context/redo-undo-action';

export interface HistoryOperationSettlement {
    direction: 'undo' | 'redo';
    action: RedoUndoAction;
}

type SettlementListener = (
    settlement: HistoryOperationSettlement,
    result: 'accepted' | 'rejected'
) => void;

const pending = new Map<string, HistoryOperationSettlement>();
const listeners = new Set<SettlementListener>();

export const trackHistoryOperation = (
    clientOperationId: string,
    settlement: HistoryOperationSettlement
): void => {
    pending.set(clientOperationId, settlement);
};

export const settleHistoryOperation = (
    clientOperationId: string,
    result: 'accepted' | 'rejected'
): void => {
    const settlement = pending.get(clientOperationId);

    if (!settlement) {
        return;
    }

    pending.delete(clientOperationId);

    for (const listener of listeners) {
        listener(settlement, result);
    }
};

export const subscribeHistoryOperationSettlement = (
    listener: SettlementListener
): (() => void) => {
    listeners.add(listener);

    return () => {
        listeners.delete(listener);
    };
};
