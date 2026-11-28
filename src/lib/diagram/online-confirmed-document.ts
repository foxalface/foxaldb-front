import type { Diagram } from '@/lib/domain/diagram';
import {
    applyCommittedActions,
    replayOverlayActions,
    type CommittedAction,
} from './apply-committed-actions';
import {
    overlayUntilIncorporated,
    type OverlayOperation,
} from './confirmed-revision';

export interface OnlineConfirmedDocument {
    diagramId: string;
    userId: string;
    diagram: Diagram;
    revision: number;
    contentHash: string | null;
    pendingRemote: Map<number, readonly CommittedAction[]>;
}

export interface RenderedOnlineDocument {
    diagram: Diagram;
    revision: number;
    contentHash: string | null;
    reason: 'canonical' | 'snapshot' | 'rejected';
}

type Listener = (rendered: RenderedOnlineDocument) => void;

let session: OnlineConfirmedDocument | null = null;
const listeners = new Set<Listener>();
let recoveryEpoch = 0;

export const currentRecoveryEpoch = (): number => recoveryEpoch;

export const bumpRecoveryEpoch = (): number => {
    recoveryEpoch += 1;
    return recoveryEpoch;
};

export const readOnlineConfirmedDocument = (): OnlineConfirmedDocument | null =>
    session;

export const clearOnlineConfirmedDocument = (): void => {
    session = null;
    bumpRecoveryEpoch();
};

export const subscribeRenderedOnlineDocument = (
    listener: Listener
): (() => void) => {
    listeners.add(listener);

    return () => {
        listeners.delete(listener);
    };
};

const publish = (rendered: RenderedOnlineDocument): void => {
    for (const listener of listeners) {
        listener(rendered);
    }
};

export const seedOnlineConfirmedDocument = (input: {
    diagramId: string;
    userId: string;
    diagram: Diagram;
    revision: number;
    contentHash: string | null;
}): boolean => {
    if (
        session &&
        session.diagramId === input.diagramId &&
        session.userId === input.userId &&
        input.revision < session.revision
    ) {
        return false;
    }

    session = {
        diagramId: input.diagramId,
        userId: input.userId,
        diagram: structuredClone(input.diagram),
        revision: input.revision,
        contentHash: input.contentHash,
        pendingRemote: new Map(),
    };

    return true;
};

const needsSnapshot = (actions: readonly CommittedAction[]): boolean =>
    actions.some(
        (action) =>
            action.action === 'snapshot_boundary' ||
            action.action === 'replace_document'
    );

/**
 * Incorporates one committed revision without skipping a gap.
 * Returns whether the caller must load a snapshot or catch up.
 */
export const noteCommittedRevision = (input: {
    diagramId: string;
    revision: number;
    actions: readonly CommittedAction[];
    contentHash: string | null;
}): 'applied' | 'buffered' | 'snapshot' | 'duplicate' | 'ignored' => {
    if (!session || session.diagramId !== input.diagramId) {
        return 'ignored';
    }

    if (input.revision <= session.revision) {
        return 'duplicate';
    }

    if (needsSnapshot(input.actions)) {
        return 'snapshot';
    }

    session.pendingRemote.set(input.revision, input.actions);

    if (!session.pendingRemote.has(session.revision + 1)) {
        return 'buffered';
    }

    while (session.pendingRemote.has(session.revision + 1)) {
        const revision = session.revision + 1;
        const actions = session.pendingRemote.get(revision) ?? [];
        session.pendingRemote.delete(revision);

        if (needsSnapshot(actions)) {
            session.pendingRemote.set(revision, actions);
            return 'snapshot';
        }

        const applied = applyCommittedActions(session.diagram, actions);
        session.diagram = applied.diagram;
        session.revision = revision;

        if (input.contentHash && revision === input.revision) {
            session.contentHash = input.contentHash;
        }
    }

    return 'applied';
};

export const installConfirmedSnapshot = (input: {
    diagramId: string;
    userId: string;
    diagram: Diagram;
    revision: number;
    contentHash: string | null;
}): boolean => {
    if (
        session &&
        session.diagramId === input.diagramId &&
        session.userId === input.userId &&
        input.revision < session.revision
    ) {
        return false;
    }

    session = {
        diagramId: input.diagramId,
        userId: input.userId,
        diagram: structuredClone(input.diagram),
        revision: input.revision,
        contentHash: input.contentHash,
        pendingRemote: new Map(),
    };

    return true;
};

export const renderConfirmedOverlay = (
    operations: readonly OverlayOperation[]
): Diagram | null => {
    if (!session) {
        return null;
    }

    const overlay = overlayUntilIncorporated(session.revision, operations);

    return replayOverlayActions(session.diagram, overlay);
};

export const applyCatchUpPatch = (input: {
    diagramId: string;
    actions: readonly CommittedAction[];
    currentRevision: number;
    contentHash: string | null;
}): boolean => {
    if (!session || session.diagramId !== input.diagramId) {
        return false;
    }

    if (input.currentRevision < session.revision) {
        return false;
    }

    if (needsSnapshot(input.actions)) {
        return false;
    }

    const applied = applyCommittedActions(session.diagram, input.actions);
    session.diagram = applied.diagram;
    session.revision = input.currentRevision;
    session.contentHash = input.contentHash;
    session.pendingRemote = new Map();

    return true;
};

export const publishRenderedOnlineDocument = (
    operations: readonly OverlayOperation[],
    reason: RenderedOnlineDocument['reason']
): void => {
    if (!session) {
        return;
    }

    const diagram = renderConfirmedOverlay(operations);

    if (!diagram) {
        return;
    }

    publish({
        diagram,
        revision: session.revision,
        contentHash: session.contentHash,
        reason,
    });
};
