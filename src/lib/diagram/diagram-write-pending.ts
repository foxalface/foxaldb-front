let pendingWrites = 0;
let pendingOnlineEnqueues = 0;
let onlineQueueUndurable = false;

export const trackDiagramWrite = async <T>(
    work: () => Promise<T>
): Promise<T> => {
    pendingWrites += 1;

    try {
        return await work();
    } finally {
        pendingWrites = Math.max(0, pendingWrites - 1);
    }
};

export const hasPendingDiagramWrites = (): boolean => pendingWrites > 0;

export const beginOnlineEnqueue = (): void => {
    pendingOnlineEnqueues += 1;
};

export const finishOnlineEnqueue = (stored: boolean): void => {
    pendingOnlineEnqueues = Math.max(0, pendingOnlineEnqueues - 1);

    if (!stored) {
        onlineQueueUndurable = true;
    }
};

export const markOnlineQueueUndurable = (): void => {
    onlineQueueUndurable = true;
};

export const clearOnlineQueueDurabilityFailure = (): void => {
    onlineQueueUndurable = false;
};

export const hasPendingOnlineEnqueues = (): boolean =>
    pendingOnlineEnqueues > 0;

export const isOnlineQueueUndurable = (): boolean => onlineQueueUndurable;

export const hasNonDurableDiagramEdits = (): boolean =>
    pendingWrites > 0 || pendingOnlineEnqueues > 0 || onlineQueueUndurable;
