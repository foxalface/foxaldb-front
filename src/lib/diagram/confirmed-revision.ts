export interface OverlayOperation {
    sequence: number;
    clientOperationId: string;
    status: 'queued' | 'inflight' | 'accepted' | 'rejected';
    acceptedRevision: number | null;
    actions: readonly { action: string; data: Record<string, unknown> }[];
}

export interface ConfirmedRevision {
    revision: number;
    contentHash: string | null;
    pendingRemote: Map<number, readonly { action: string }[]>;
}

export const emptyConfirmedRevision = (): ConfirmedRevision => ({
    revision: 0,
    contentHash: null,
    pendingRemote: new Map(),
});

/**
 * Advances the confirmed prefix only when the next revision is present.
 * An acknowledgement at N does not skip a missing revision.
 */
export const incorporateRevision = (
    state: ConfirmedRevision,
    revision: number,
    actions: readonly { action: string }[]
): ConfirmedRevision => {
    if (revision <= state.revision) {
        return state;
    }

    const pendingRemote = new Map(state.pendingRemote);
    pendingRemote.set(revision, actions);

    let next = state.revision;

    while (pendingRemote.has(next + 1)) {
        next += 1;
        pendingRemote.delete(next);
    }

    return {
        revision: next,
        contentHash: state.contentHash,
        pendingRemote,
    };
};

/**
 * A slower snapshot must not replace a newer confirmed document.
 */
export const installSnapshotRevision = (
    state: ConfirmedRevision,
    revision: number,
    contentHash: string
): ConfirmedRevision | null => {
    if (revision < state.revision) {
        return null;
    }

    return {
        revision,
        contentHash,
        pendingRemote: new Map(),
    };
};

/**
 * Replay local operations in the order they were created.
 * Accepted and pending rows stay in one sequence.
 */
export const overlayInSequence = (
    operations: readonly OverlayOperation[]
): OverlayOperation[] =>
    operations
        .filter((operation) => operation.status !== 'rejected')
        .slice()
        .sort((left, right) => left.sequence - right.sequence);

export const overlayUntilIncorporated = (
    confirmedRevision: number,
    operations: readonly OverlayOperation[]
): OverlayOperation[] =>
    overlayInSequence(operations).filter(
        (operation) =>
            operation.acceptedRevision === null ||
            operation.acceptedRevision > confirmedRevision
    );
