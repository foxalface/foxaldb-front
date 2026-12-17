import { postDiagramOperations } from '@/lib/api/diagrams';
import {
    notifyDuplicateTagNameConflict,
    notifySavedFilterConflict,
} from '@/lib/diagram-autosave/diagram-autosave-controller';
import { getClientId } from '@/lib/realtime/client-id';
import type { CommittedAction } from './apply-committed-actions';
import { settleHistoryOperation } from './history-operation-settlement';
import {
    publishRenderedOnlineDocument,
    readOnlineConfirmedDocument,
} from './online-confirmed-document';
import {
    noteAcceptedOperation,
    reconcileOnlineDocument,
} from './online-document-recovery';
import {
    adoptStaleOnlineOperations,
    getBoundOnlineOperationTable,
    listOnlineOperations,
    readOnlineOperationActor,
    updateOwnedOnlineOperation,
    type OnlineOperationAction,
    type OnlineOperationRecord,
} from './online-operation-queue';
import { overlayInSequence } from './confirmed-revision';
import {
    isDomainOperationError,
    isPausedOperationError,
    operationErrorCode,
} from './operation-errors';

const tails = new Map<string, Promise<void>>();
let sendGeneration = 0;

export const invalidateOnlineOperationSends = (): void => {
    sendGeneration += 1;
    tails.clear();
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
    typeof value === 'object' && value !== null && !Array.isArray(value);

const tagIdsIn = (row: OnlineOperationRecord): string[] =>
    row.actions.flatMap((action) => {
        if (action.action !== 'add_tags' || !Array.isArray(action.data.tags)) {
            return [];
        }

        return action.data.tags.flatMap((tag) =>
            isRecord(tag) && typeof tag.id === 'string' ? [tag.id] : []
        );
    });

const referencesRejectedTag = (
    row: OnlineOperationRecord,
    tagIds: ReadonlySet<string>
): boolean =>
    row.actions.some((action) => {
        if (
            action.action === 'update_tag' &&
            typeof action.data.id === 'string'
        ) {
            return tagIds.has(action.data.id);
        }

        if (
            action.action !== 'add_tag_assignments' ||
            !Array.isArray(action.data.assignments)
        ) {
            return false;
        }

        return action.data.assignments.some(
            (assignment) =>
                isRecord(assignment) &&
                typeof assignment.tagId === 'string' &&
                tagIds.has(assignment.tagId)
        );
    });

const rejectDependents = async (
    diagramId: string,
    rejected: OnlineOperationRecord
): Promise<void> => {
    const tagIds = new Set(tagIdsIn(rejected));

    if (tagIds.size === 0) {
        return;
    }

    const table = getBoundOnlineOperationTable();

    if (!table) {
        return;
    }

    const rows = await listOnlineOperations(table, diagramId);

    for (const row of rows) {
        if (
            row.sequence === undefined ||
            row.sequence === rejected.sequence ||
            row.status !== 'queued' ||
            !referencesRejectedTag(row, tagIds)
        ) {
            continue;
        }

        await updateOwnedOnlineOperation(
            table,
            row.sequence,
            getClientId(),
            Date.now(),
            {
                status: 'rejected',
                rejectionCode: 'dependent_on_rejected',
            }
        );
    }
};

const stampReplacement = async (
    row: OnlineOperationRecord
): Promise<OnlineOperationAction[]> => {
    const session = readOnlineConfirmedDocument();
    const table = getBoundOnlineOperationTable();
    const actions = row.actions.map((action) => {
        if (action.action !== 'replace_document' || !session) {
            return action;
        }

        return {
            ...action,
            data: {
                ...action.data,
                baseRevision: session.revision,
            },
        };
    });

    if (
        table &&
        row.sequence !== undefined &&
        JSON.stringify(actions) !== JSON.stringify(row.actions)
    ) {
        await updateOwnedOnlineOperation(
            table,
            row.sequence,
            getClientId(),
            Date.now(),
            { actions }
        );
    }

    return actions;
};

const sendReady = async (
    diagramId: string,
    generation: number,
    immediate: boolean
): Promise<void> => {
    const table = getBoundOnlineOperationTable();
    const actor = readOnlineOperationActor();

    if (!table || !actor || actor.diagramId !== diagramId) {
        return;
    }

    await adoptStaleOnlineOperations(
        table,
        diagramId,
        getClientId(),
        Date.now()
    );

    const rows = await listOnlineOperations(table, diagramId);

    for (const row of rows) {
        if (generation !== sendGeneration || row.sequence === undefined) {
            return;
        }

        const latest = await table.get(row.sequence);

        if (
            !latest ||
            latest.userId !== actor.userId ||
            latest.ownerId !== getClientId() ||
            (latest.status !== 'queued' && latest.status !== 'inflight') ||
            latest.sequence === undefined
        ) {
            continue;
        }

        const retrying = latest.status === 'inflight';

        if (
            !retrying &&
            !immediate &&
            latest.coalesceKey !== null &&
            Date.now() - latest.updatedAt < 150
        ) {
            continue;
        }

        if (!retrying) {
            const claimed = await updateOwnedOnlineOperation(
                table,
                latest.sequence,
                getClientId(),
                Date.now(),
                { status: 'inflight' }
            );

            if (!claimed) {
                continue;
            }
        }

        // An interrupted send keeps the stored payload and operation id.
        const actions = retrying
            ? latest.actions
            : await stampReplacement(latest);

        let serverAcceptance: {
            acceptedRevision: number;
            currentRevision: number;
        } | null = null;

        try {
            const acceptance = await postDiagramOperations(diagramId, {
                clientOperationId: row.clientOperationId,
                clientId: getClientId(),
                actions,
            });
            serverAcceptance = acceptance;

            if (generation !== sendGeneration) {
                return;
            }

            const noted = await noteAcceptedOperation(
                diagramId,
                actor.userId,
                latest,
                {
                    ...acceptance,
                    actions: acceptance.actions as CommittedAction[],
                }
            );

            if (
                acceptance.recovery === 'snapshot' ||
                noted === 'snapshot' ||
                noted === 'buffered' ||
                acceptance.currentRevision > acceptance.acceptedRevision
            ) {
                await reconcileOnlineDocument(diagramId, actor.userId);
            }
        } catch (error: unknown) {
            if (serverAcceptance !== null && latest.sequence !== undefined) {
                await updateOwnedOnlineOperation(
                    table,
                    latest.sequence,
                    getClientId(),
                    Date.now(),
                    {
                        status: 'accepted',
                        acceptedRevision: serverAcceptance.acceptedRevision,
                    }
                );

                try {
                    await reconcileOnlineDocument(diagramId, actor.userId);
                } catch (reconcileError: unknown) {
                    console.warn(
                        '[DiagramOperation] Failed to reconcile an accepted operation',
                        reconcileError
                    );
                }

                continue;
            }

            if (
                generation !== sendGeneration ||
                isPausedOperationError(error)
            ) {
                await updateOwnedOnlineOperation(
                    table,
                    latest.sequence,
                    getClientId(),
                    Date.now(),
                    { status: 'queued' }
                );
                return;
            }

            if (!isDomainOperationError(error)) {
                await updateOwnedOnlineOperation(
                    table,
                    latest.sequence,
                    getClientId(),
                    Date.now(),
                    { status: 'queued' }
                );
                console.warn(
                    '[DiagramOperation] Failed to post operation',
                    error
                );
                return;
            }

            await updateOwnedOnlineOperation(
                table,
                latest.sequence,
                getClientId(),
                Date.now(),
                {
                    status: 'rejected',
                    rejectionCode: operationErrorCode(error),
                }
            );
            await rejectDependents(diagramId, latest);
            settleHistoryOperation(latest.clientOperationId, 'rejected');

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

            const refreshed = await listOnlineOperations(table, diagramId);
            publishRenderedOnlineDocument(
                overlayInSequence(
                    refreshed.flatMap((item) =>
                        item.sequence === undefined
                            ? []
                            : [
                                  {
                                      sequence: item.sequence,
                                      clientOperationId: item.clientOperationId,
                                      status: item.status,
                                      acceptedRevision: item.acceptedRevision,
                                      actions: item.actions,
                                  },
                              ]
                    )
                ),
                'rejected'
            );

            try {
                await reconcileOnlineDocument(diagramId, actor.userId);
            } catch (reconcileError: unknown) {
                console.warn(
                    '[DiagramOperation] Failed to reconcile rejected operation',
                    reconcileError
                );
            }
        }
    }
};

export const drainOnlineOperations = (
    diagramId: string,
    options?: { immediate?: boolean }
): Promise<void> => {
    const generation = sendGeneration;
    const immediate = options?.immediate === true;
    const previous = tails.get(diagramId) ?? Promise.resolve();
    const pending = previous.then(
        () => sendReady(diagramId, generation, immediate),
        () => sendReady(diagramId, generation, immediate)
    );
    tails.set(
        diagramId,
        pending.then(
            () => undefined,
            () => undefined
        )
    );

    return pending;
};
