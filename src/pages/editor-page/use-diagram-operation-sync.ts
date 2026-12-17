import type { ChartDBEvent } from '@/context/chartdb-context/chartdb-context';
import type { DiagramTag } from '@/lib/domain/diagram-tag';
import { useAuth } from '@/hooks/use-auth';
import { useDiagramAccess } from '@/hooks/use-diagram-access';
import { useChartDB } from '@/hooks/use-chartdb';
import { useOnlineDiagramId } from '@/hooks/use-diagram-location';
import {
    enqueueOnlineOperation,
    getBoundOnlineOperationTable,
    readOnlineOperationActor,
    registerOperationDrainer,
    registerOperationFlusher,
    requestOnlineOperationDrain,
    setOnlineOperationActor,
} from '@/lib/diagram/online-operation-queue';
import {
    drainOnlineOperations,
    invalidateOnlineOperationSends,
} from '@/lib/diagram/online-operation-drain';
import {
    notifyDiagramSaveFailure,
    resumeScheduledDiagramAutosave,
} from '@/lib/diagram-autosave/diagram-autosave-controller';
import {
    beginOnlineEnqueue,
    finishOnlineEnqueue,
    markOnlineQueueUndurable,
} from '@/lib/diagram/diagram-write-pending';
import { getClientId } from '@/lib/realtime/client-id';
import type { DiagramOperationRequest } from '@/lib/realtime/diagram-operations';
import {
    isOutboundReplayActive,
    setClearPendingDiagramOperationSyncTimers,
    setRemoteSyncSettledHandler,
} from '@/lib/realtime/diagram-sync-state';
import { useCallback, useEffect } from 'react';

// Remote apply must not drop a real edit. Undo/redo still replays through
// its own history batch, so those local events stay suppressed.
const shouldSkipOutboundSync = (): boolean => isOutboundReplayActive();

const UPDATE_DIAGRAM_NAME_DEBOUNCE_MS = 150;
const UPDATE_TABLE_DEBOUNCE_MS = 120;
const UPDATE_FIELD_DEBOUNCE_MS = 150;
const UPDATE_RELATIONSHIP_DEBOUNCE_MS = 150;
const UPDATE_NOTE_DEBOUNCE_MS = 150;
const UPDATE_AREA_DEBOUNCE_MS = 150;
const UPDATE_DEPENDENCY_DEBOUNCE_MS = 150;
const UPDATE_TAG_DEBOUNCE_MS = 150;

// One client's HTTP posts stay in the local queue order.
const diagramOperationTails = new Map<string, Promise<void>>();
let enqueueTail: Promise<void> = Promise.resolve();
let syncGeneration = 0;

export const clearPendingDiagramOperationSyncTimers = (): void => {
    syncGeneration += 1;
    diagramOperationTails.clear();
    enqueueTail = Promise.resolve();
    invalidateOnlineOperationSends();
};

const tagAttributePresent = (value: string | undefined): boolean =>
    typeof value === 'string' && value.trim().length > 0;

const supportedTagAttributes = (
    tag: Partial<Pick<DiagramTag, 'name'>>
): { name?: string } => {
    const attributes: { name?: string } = {};

    if (tagAttributePresent(tag.name)) {
        attributes.name = tag.name;
    }

    return attributes;
};

const shouldPostDiagramSyncEvent = (event: ChartDBEvent): boolean => {
    switch (event.action) {
        case 'update_diagram_name':
            return event.data.name.trim().length > 0;
        case 'add_tables':
            return event.data.tables.length > 0;
        case 'remove_tables':
            return event.data.tableIds.length > 0;
        case 'update_table':
            return (
                event.data.id.length > 0 &&
                Object.keys(event.data.table).length > 0
            );
        case 'add_field':
            return (
                event.data.tableId.length > 0 && event.data.field.id.length > 0
            );
        case 'remove_field':
            return (
                event.data.tableId.length > 0 && event.data.fieldId.length > 0
            );
        case 'update_field':
            return (
                event.data.tableId.length > 0 &&
                event.data.fieldId.length > 0 &&
                Object.keys(event.data.field).length > 0
            );
        case 'add_relationships':
            return event.data.relationships.length > 0;
        case 'remove_relationships':
            return event.data.relationshipIds.length > 0;
        case 'update_relationship':
            return (
                event.data.id.length > 0 &&
                Object.keys(event.data.relationship).length > 0
            );
        case 'add_notes':
            return event.data.notes.length > 0;
        case 'remove_notes':
            return event.data.noteIds.length > 0;
        case 'update_note':
            return (
                event.data.id.length > 0 &&
                Object.keys(event.data.note).length > 0
            );
        case 'add_areas':
            return event.data.areas.length > 0;
        case 'remove_areas':
            return event.data.areaIds.length > 0;
        case 'update_area':
            return (
                event.data.id.length > 0 &&
                Object.keys(event.data.area).length > 0
            );
        case 'add_dependencies':
            return event.data.dependencies.length > 0;
        case 'remove_dependencies':
            return event.data.dependencyIds.length > 0;
        case 'update_dependency':
            return (
                event.data.id.length > 0 &&
                Object.keys(event.data.dependency).length > 0
            );
        case 'add_tags':
            return event.data.tags.length > 0;
        case 'remove_tags':
            return event.data.tagIds.length > 0;
        case 'update_tag':
            return (
                event.data.id.length > 0 &&
                tagAttributePresent(event.data.tag.name)
            );
        case 'add_tag_assignments':
            return event.data.assignments.length > 0;
        case 'remove_tag_assignments':
            return event.data.assignmentIds.length > 0;
        case 'add_saved_filters':
            return event.data.filters.length > 0;
        case 'remove_saved_filters':
            return (
                event.data.savedFilterIds.length > 0 &&
                event.data.savedFilterIds.every(
                    (id) =>
                        event.data.baseDefinitionHashes[id]?.length === 64 &&
                        event.data.baseDefinitions[id]?.length > 0
                )
            );
        case 'update_saved_filter':
            return (
                event.data.id.length > 0 &&
                event.data.baseDefinitionHash.length > 0
            );
        case 'apply_operation_batch':
            return event.data.actions.length > 0;
        case 'load_diagram':
            return false;
    }
};

export const useDiagramOperationSync = (): void => {
    const { isAuthenticated, isLoading, user } = useAuth();
    const { diagramAccess } = useDiagramAccess();
    const { events } = useChartDB();
    const onlineDiagramId = useOnlineDiagramId();

    const handleChartDBEvent = useCallback(
        (event: ChartDBEvent) => {
            if (isLoading || !isAuthenticated) return;
            if (onlineDiagramId === null) return;
            if (diagramAccess !== null && diagramAccess.can_edit === false) {
                return;
            }
            if (shouldSkipOutboundSync()) {
                return;
            }
            if (!shouldPostDiagramSyncEvent(event)) return;

            const diagramId = onlineDiagramId;

            const postActions = (
                actions: { action: string; data: Record<string, unknown> }[],
                delayMs = 0,
                coalesceKey: string | null = null
            ): void => {
                const table = getBoundOnlineOperationTable();
                const actorId = user?.id;

                if (!table || actorId === undefined) {
                    markOnlineQueueUndurable();
                    notifyDiagramSaveFailure();
                    console.error(
                        '[DiagramOperation] Refusing to send without a durable queue'
                    );
                    return;
                }

                beginOnlineEnqueue();
                const prepared = enqueueTail.then(() =>
                    enqueueOnlineOperation(table, {
                        diagramId,
                        userId: String(actorId),
                        ownerId: getClientId(),
                        coalesceKey,
                        actions,
                        now: Date.now(),
                    })
                );
                enqueueTail = prepared.then(
                    () => {
                        finishOnlineEnqueue(true);
                    },
                    (error: unknown) => {
                        finishOnlineEnqueue(false);
                        notifyDiagramSaveFailure();
                        console.error(
                            '[DiagramOperation] Queue write failed',
                            error
                        );
                    }
                );

                const generation = syncGeneration;
                const runSend = async (): Promise<void> => {
                    if (generation !== syncGeneration) {
                        return;
                    }

                    const wait =
                        delayMs > 0
                            ? new Promise((resolve) => {
                                  setTimeout(resolve, delayMs);
                              })
                            : Promise.resolve();

                    try {
                        await Promise.all([prepared, wait]);
                    } catch {
                        return;
                    }

                    if (generation !== syncGeneration) {
                        return;
                    }

                    await drainOnlineOperations(diagramId, { immediate: true });
                };

                const previous =
                    diagramOperationTails.get(diagramId) ?? Promise.resolve();
                const pending = previous.then(runSend, runSend);
                diagramOperationTails.set(diagramId, pending);
            };

            const postOperation = (
                body: DiagramOperationRequest,
                delayMs = 0,
                coalesceKey: string | null = null
            ): void => {
                postActions(
                    [
                        {
                            action: body.action,
                            data: body.data as Record<string, unknown>,
                        },
                    ],
                    delayMs,
                    coalesceKey
                );
            };

            if (event.action === 'apply_operation_batch') {
                postActions(
                    event.data.actions,
                    event.data.delayMs ??
                        (event.data.coalesceKey ? UPDATE_FIELD_DEBOUNCE_MS : 0),
                    event.data.coalesceKey
                );
                return;
            }

            if (event.action === 'update_diagram_name') {
                postOperation(
                    {
                        action: 'update_diagram_name',
                        data: { name: event.data.name },
                        clientId: getClientId(),
                    },
                    UPDATE_DIAGRAM_NAME_DEBOUNCE_MS,
                    `name:${diagramId}`
                );
                return;
            }

            // ===== TABLE =====

            if (
                event.action === 'add_tables' ||
                event.action === 'remove_tables'
            ) {
                postOperation({
                    action: event.action,
                    data: event.data,
                    clientId: getClientId(),
                });
                return;
            }

            if (event.action === 'update_table') {
                postOperation(
                    {
                        action: 'update_table',
                        data: event.data,
                        clientId: getClientId(),
                    },
                    UPDATE_TABLE_DEBOUNCE_MS,
                    `table:${event.data.id}`
                );
                return;
            }

            // ===== FIELD =====

            if (
                event.action === 'add_field' ||
                event.action === 'remove_field'
            ) {
                postOperation({
                    action: event.action,
                    data: event.data,
                    clientId: getClientId(),
                });
                return;
            }

            if (event.action === 'update_field') {
                postOperation(
                    {
                        action: 'update_field',
                        data: {
                            tableId: event.data.tableId,
                            fieldId: event.data.fieldId,
                            attributes: event.data.field,
                        },
                        clientId: getClientId(),
                    },
                    UPDATE_FIELD_DEBOUNCE_MS,
                    `field:${event.data.tableId}:${event.data.fieldId}`
                );
                return;
            }

            // ===== RELATIONSHIP =====

            if (
                event.action === 'add_relationships' ||
                event.action === 'remove_relationships'
            ) {
                postOperation({
                    action: event.action,
                    data: event.data,
                    clientId: getClientId(),
                });
                return;
            }

            if (event.action === 'update_relationship') {
                postOperation(
                    {
                        action: 'update_relationship',
                        data: {
                            id: event.data.id,
                            attributes: event.data.relationship,
                        },
                        clientId: getClientId(),
                    },
                    UPDATE_RELATIONSHIP_DEBOUNCE_MS,
                    `relationship:${event.data.id}`
                );
                return;
            }

            // ===== NOTE =====

            if (
                event.action === 'add_notes' ||
                event.action === 'remove_notes'
            ) {
                postOperation({
                    action: event.action,
                    data: event.data,
                    clientId: getClientId(),
                });
                return;
            }

            if (event.action === 'update_note') {
                postOperation(
                    {
                        action: 'update_note',
                        data: {
                            id: event.data.id,
                            attributes: event.data.note,
                        },
                        clientId: getClientId(),
                    },
                    UPDATE_NOTE_DEBOUNCE_MS,
                    `note:${event.data.id}`
                );
                return;
            }

            // ===== AREA =====

            if (
                event.action === 'add_areas' ||
                event.action === 'remove_areas'
            ) {
                postOperation({
                    action: event.action,
                    data: event.data,
                    clientId: getClientId(),
                });
                return;
            }

            if (event.action === 'update_area') {
                postOperation(
                    {
                        action: 'update_area',
                        data: {
                            id: event.data.id,
                            attributes: event.data.area,
                        },
                        clientId: getClientId(),
                    },
                    UPDATE_AREA_DEBOUNCE_MS,
                    `area:${event.data.id}`
                );
                return;
            }

            // ===== DEPENDENCY =====

            if (
                event.action === 'add_dependencies' ||
                event.action === 'remove_dependencies'
            ) {
                postOperation({
                    action: event.action,
                    data: event.data,
                    clientId: getClientId(),
                });
                return;
            }

            if (event.action === 'update_dependency') {
                postOperation(
                    {
                        action: 'update_dependency',
                        data: {
                            id: event.data.id,
                            attributes: event.data.dependency,
                        },
                        clientId: getClientId(),
                    },
                    UPDATE_DEPENDENCY_DEBOUNCE_MS,
                    `dependency:${event.data.id}`
                );
                return;
            }

            if (
                event.action === 'add_tags' ||
                event.action === 'remove_tags' ||
                event.action === 'add_tag_assignments' ||
                event.action === 'remove_tag_assignments'
            ) {
                postOperation({
                    action: event.action,
                    data: event.data,
                    clientId: getClientId(),
                });
                return;
            }

            if (event.action === 'update_tag') {
                postOperation(
                    {
                        action: 'update_tag',
                        data: {
                            id: event.data.id,
                            attributes: supportedTagAttributes(event.data.tag),
                        },
                        clientId: getClientId(),
                    },
                    UPDATE_TAG_DEBOUNCE_MS,
                    `tag:${event.data.id}`
                );
                return;
            }

            if (
                event.action === 'add_saved_filters' ||
                event.action === 'remove_saved_filters' ||
                event.action === 'update_saved_filter'
            ) {
                postOperation({
                    action: event.action,
                    data: event.data,
                    clientId: getClientId(),
                });
            }
        },
        [onlineDiagramId, diagramAccess, isAuthenticated, isLoading, user]
    );

    events.useSubscription(handleChartDBEvent);

    useEffect(() => {
        setClearPendingDiagramOperationSyncTimers(
            clearPendingDiagramOperationSyncTimers
        );
        registerOperationFlusher((diagramId) =>
            drainOnlineOperations(diagramId)
        );
        registerOperationDrainer((diagramId) =>
            drainOnlineOperations(diagramId)
        );
        setRemoteSyncSettledHandler(() => {
            const actor = readOnlineOperationActor();

            if (actor !== null) {
                void requestOnlineOperationDrain(actor.diagramId);
            }

            resumeScheduledDiagramAutosave();
        });

        return () => {
            setClearPendingDiagramOperationSyncTimers(null);
            setRemoteSyncSettledHandler(null);
            registerOperationFlusher(null);
            registerOperationDrainer(null);
            clearPendingDiagramOperationSyncTimers();
            setOnlineOperationActor(null);
        };
    }, []);

    useEffect(() => {
        if (
            isLoading ||
            !isAuthenticated ||
            onlineDiagramId === null ||
            user?.id === undefined
        ) {
            setOnlineOperationActor(null);
            return;
        }

        const diagramId = onlineDiagramId;
        const userId = String(user.id);
        setOnlineOperationActor({ diagramId, userId });
        void drainOnlineOperations(diagramId);

        const heartbeat = window.setInterval(() => {
            void drainOnlineOperations(diagramId);
        }, 5_000);

        return () => {
            window.clearInterval(heartbeat);
            setOnlineOperationActor(null);
        };
    }, [isAuthenticated, isLoading, onlineDiagramId, user?.id]);
};
