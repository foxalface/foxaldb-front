import {
    readDiagramContentHashFromApi,
    readDiagramRevisionFromApi,
} from '@/lib/api/diagram-content-hash';
import {
    fetchCommittedOperations,
    fetchDiagramRevision,
    getDiagram,
    postDiagramOperations,
} from '@/lib/api/diagrams';
import { normalizeDiagramFromApi } from '@/lib/api/normalize-diagram-from-api';
import { getClientId } from '@/lib/realtime/client-id';
import type { CommittedAction } from './apply-committed-actions';
import {
    applyCatchUpPatch,
    currentRecoveryEpoch,
    installConfirmedSnapshot,
    noteCommittedRevision,
    publishRenderedOnlineDocument,
    readOnlineConfirmedDocument,
} from './online-confirmed-document';
import {
    adoptStaleOnlineOperations,
    deleteOnlineOperation,
    getBoundOnlineOperationTable,
    listOnlineOperations,
    readOnlineOperationActor,
    updateOwnedOnlineOperation,
    type OnlineOperationRecord,
} from './online-operation-queue';
import { overlayInSequence } from './confirmed-revision';
import {
    isDomainOperationError,
    isPausedOperationError,
    operationErrorCode,
} from './operation-errors';
import { settleHistoryOperation } from './history-operation-settlement';
import {
    notifyDuplicateTagNameConflict,
    notifySavedFilterConflict,
} from '@/lib/diagram-autosave/diagram-autosave-controller';

let recoveryTail: Promise<void> = Promise.resolve();

const isCurrent = (
    epoch: number,
    diagramId: string,
    userId: string
): boolean => {
    if (epoch !== currentRecoveryEpoch()) {
        return false;
    }

    const actor = readOnlineOperationActor();

    if (!actor) {
        return true;
    }

    return actor.diagramId === diagramId && actor.userId === userId;
};

const overlayFrom = (rows: readonly OnlineOperationRecord[]) =>
    overlayInSequence(
        rows.flatMap((row) =>
            row.sequence === undefined
                ? []
                : [
                      {
                          sequence: row.sequence,
                          clientOperationId: row.clientOperationId,
                          status: row.status,
                          acceptedRevision: row.acceptedRevision,
                          actions: row.actions,
                      },
                  ]
        )
    );

const dropSettledRows = async (
    diagramId: string,
    revision: number
): Promise<void> => {
    const table = getBoundOnlineOperationTable();

    if (!table) {
        return;
    }

    const rows = await listOnlineOperations(table, diagramId);

    for (const row of rows) {
        if (row.sequence === undefined) {
            continue;
        }

        const incorporated =
            row.status === 'accepted' &&
            row.acceptedRevision !== null &&
            row.acceptedRevision <= revision;

        if (incorporated || row.status === 'rejected') {
            await deleteOnlineOperation(table, row.sequence);
        }
    }
};

const publishQueue = async (
    diagramId: string,
    reason: 'canonical' | 'snapshot' | 'rejected'
): Promise<void> => {
    const table = getBoundOnlineOperationTable();
    const session = readOnlineConfirmedDocument();
    const rows = table ? await listOnlineOperations(table, diagramId) : [];
    publishRenderedOnlineDocument(overlayFrom(rows), reason);

    if (session && session.diagramId === diagramId) {
        await dropSettledRows(diagramId, session.revision);
    }
};

const rememberAcceptance = async (
    diagramId: string,
    _userId: string,
    row: OnlineOperationRecord,
    acceptance: {
        acceptedRevision: number;
        currentRevision: number;
        currentContentHash: string;
        recovery: 'patch' | 'snapshot';
        actions: CommittedAction[];
    }
): Promise<'applied' | 'buffered' | 'snapshot' | 'duplicate' | 'ignored'> => {
    const table = getBoundOnlineOperationTable();

    if (table && row.sequence !== undefined) {
        await updateOwnedOnlineOperation(
            table,
            row.sequence,
            getClientId(),
            Date.now(),
            {
                status: 'accepted',
                acceptedRevision: acceptance.acceptedRevision,
            }
        );
    }

    const noted = noteCommittedRevision({
        diagramId,
        revision: acceptance.acceptedRevision,
        actions: acceptance.actions,
        contentHash: acceptance.currentContentHash,
    });

    settleHistoryOperation(row.clientOperationId, 'accepted');

    if (noted === 'applied') {
        await publishQueue(diagramId, 'canonical');
    }

    return noted;
};

const retryInFlight = async (
    diagramId: string,
    userId: string,
    epoch: number
): Promise<'ok' | 'paused' | 'retry'> => {
    const table = getBoundOnlineOperationTable();

    if (!table) {
        return 'ok';
    }

    await adoptStaleOnlineOperations(
        table,
        diagramId,
        getClientId(),
        Date.now()
    );
    const rows = await listOnlineOperations(table, diagramId);

    for (const row of rows) {
        if (!isCurrent(epoch, diagramId, userId)) {
            return 'paused';
        }

        if (
            row.userId !== userId ||
            row.status !== 'inflight' ||
            row.ownerId !== getClientId()
        ) {
            continue;
        }

        try {
            const acceptance = await postDiagramOperations(diagramId, {
                clientOperationId: row.clientOperationId,
                clientId: getClientId(),
                actions: row.actions,
            });
            await rememberAcceptance(diagramId, userId, row, acceptance);
        } catch (error: unknown) {
            if (isPausedOperationError(error)) {
                return 'paused';
            }

            if (!isDomainOperationError(error)) {
                return 'retry';
            }

            if (table && row.sequence !== undefined) {
                await updateOwnedOnlineOperation(
                    table,
                    row.sequence,
                    getClientId(),
                    Date.now(),
                    {
                        status: 'rejected',
                        rejectionCode: operationErrorCode(error),
                    }
                );
            }

            settleHistoryOperation(row.clientOperationId, 'rejected');

            const rejectionCode = operationErrorCode(error);

            if (rejectionCode === 'duplicate_tag_name') {
                notifyDuplicateTagNameConflict();
            }

            if (
                rejectionCode === 'duplicate_saved_filter_name' ||
                rejectionCode === 'stale_saved_filter' ||
                rejectionCode === 'invalid_saved_filter'
            ) {
                notifySavedFilterConflict(rejectionCode);
            }

            await publishQueue(diagramId, 'rejected');
        }
    }

    return 'ok';
};

const recover = async (diagramId: string, userId: string): Promise<unknown> => {
    const epoch = currentRecoveryEpoch();
    const retry = await retryInFlight(diagramId, userId, epoch);

    if (retry !== 'ok' || !isCurrent(epoch, diagramId, userId)) {
        return null;
    }

    const revision = await fetchDiagramRevision(diagramId);

    if (!isCurrent(epoch, diagramId, userId)) {
        return null;
    }

    const session = readOnlineConfirmedDocument();
    const sameDocument =
        session?.diagramId === diagramId &&
        session.userId === userId &&
        session.revision === revision.revision &&
        session.contentHash === revision.contentHash;

    if (sameDocument) {
        return null;
    }

    if (
        session &&
        session.diagramId === diagramId &&
        session.userId === userId &&
        session.revision < revision.revision
    ) {
        const catchUp = await fetchCommittedOperations(
            diagramId,
            session.revision
        );

        if (!isCurrent(epoch, diagramId, userId)) {
            return null;
        }

        if (catchUp.recovery === 'patch') {
            const applied = applyCatchUpPatch({
                diagramId,
                actions: catchUp.actions,
                currentRevision: catchUp.currentRevision,
                contentHash: catchUp.contentHash,
            });

            if (applied) {
                await publishQueue(diagramId, 'canonical');
                return null;
            }
        }
    }

    const raw = await getDiagram(diagramId);

    if (!isCurrent(epoch, diagramId, userId)) {
        return null;
    }

    const snapshotRevision =
        readDiagramRevisionFromApi(raw) ?? revision.revision;
    const installed = installConfirmedSnapshot({
        diagramId,
        userId,
        diagram: normalizeDiagramFromApi(raw, diagramId),
        revision: snapshotRevision,
        contentHash: readDiagramContentHashFromApi(raw),
    });

    if (!installed) {
        return null;
    }

    await publishQueue(diagramId, 'snapshot');

    return raw;
};

export const publishOnlineOverlay = (
    diagramId: string,
    reason: 'canonical' | 'snapshot' | 'rejected'
): Promise<void> => publishQueue(diagramId, reason);

export interface OperationBroadcast {
    clientId: string;
    clientOperationId: string | null;
    revision: number;
    currentRevision: number;
    contentHash: string | null;
    recovery: 'patch' | 'snapshot';
    actions: CommittedAction[];
}

export const handleOperationBroadcast = async (
    diagramId: string,
    payload: OperationBroadcast
): Promise<void> => {
    const actor = readOnlineOperationActor();

    if (actor && actor.diagramId !== diagramId) {
        return;
    }

    const userId =
        actor?.userId ?? readOnlineConfirmedDocument()?.userId ?? 'session';

    if (
        payload.recovery === 'snapshot' ||
        payload.actions.some(
            (action) =>
                action.action === 'snapshot_boundary' ||
                action.action === 'replace_document'
        )
    ) {
        await reconcileOnlineDocument(diagramId, userId);
        return;
    }

    const noted = noteCommittedRevision({
        diagramId,
        revision: payload.revision,
        actions: payload.actions,
        contentHash: payload.contentHash,
    });

    if (
        noted === 'ignored' ||
        noted === 'buffered' ||
        noted === 'snapshot' ||
        payload.currentRevision > payload.revision
    ) {
        await reconcileOnlineDocument(diagramId, userId);
        return;
    }

    if (noted === 'applied' || noted === 'duplicate') {
        await publishQueue(diagramId, 'canonical');
    }
};

export const reconcileOnlineDocument = (
    diagramId: string,
    userId: string
): Promise<unknown> => {
    const run = recoveryTail.then(() => recover(diagramId, userId));
    recoveryTail = run.then(
        () => undefined,
        () => undefined
    );

    return run;
};

export const noteAcceptedOperation = rememberAcceptance;
