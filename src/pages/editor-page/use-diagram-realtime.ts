import { useAuth } from '@/hooks/use-auth';
import { useChartDB } from '@/hooks/use-chartdb';
import { useOnlineDiagramId } from '@/hooks/use-diagram-location';
import { readDiagramContentHashFromApi } from '@/lib/api/diagram-content-hash';
import { getDiagram } from '@/lib/api/diagrams';
import { normalizeDiagramFromApi } from '@/lib/api/normalize-diagram-from-api';
import { setDiagramAutosaveContentHash } from '@/lib/diagram-autosave/diagram-autosave-controller';
import { cancelPendingDiagramAutosave } from '@/lib/diagram-autosave/diagram-autosave-controller';
import { useRealtime } from '@/hooks/use-realtime';
import type { DiagramPrivateEventChannel } from '@/lib/realtime/diagram-private-channel';
import {
    handleApplySchemaMergeEvent,
    isApplySchemaMergeAction,
    parseApplySchemaMergeEvent,
    resetSchemaMergeRefresh,
} from '@/lib/realtime/schema-merge-refresh';
import { handleOperationBroadcast } from '@/lib/diagram/online-document-recovery';
import type { OperationBroadcast } from '@/lib/diagram/online-document-recovery';
import {
    remoteSyncDepthRef,
    syncRemoteApplyState,
} from '@/lib/realtime/diagram-sync-state';
import { useEffect, useRef } from 'react';

const isRecord = (value: unknown): value is Record<string, unknown> =>
    typeof value === 'object' && value !== null && !Array.isArray(value);

const parseOperationBroadcast = (value: unknown): OperationBroadcast | null => {
    if (!isRecord(value) || typeof value.clientId !== 'string') {
        return null;
    }

    const revision =
        typeof value.revision === 'number'
            ? value.revision
            : typeof value.action === 'string'
              ? 1
              : null;
    const currentRevision =
        typeof value.currentRevision === 'number'
            ? value.currentRevision
            : revision;

    if (revision === null || currentRevision === null) {
        return null;
    }

    const fromList = Array.isArray(value.actions)
        ? value.actions.flatMap((item) => {
              if (
                  !isRecord(item) ||
                  typeof item.action !== 'string' ||
                  !isRecord(item.data)
              ) {
                  return [];
              }

              return [{ action: item.action, data: item.data }];
          })
        : [];
    const actions =
        fromList.length > 0
            ? fromList
            : typeof value.action === 'string' && isRecord(value.data)
              ? [{ action: value.action, data: value.data }]
              : [];

    if (actions.length === 0 && value.recovery !== 'snapshot') {
        return null;
    }

    return {
        clientId: value.clientId,
        clientOperationId:
            typeof value.clientOperationId === 'string'
                ? value.clientOperationId
                : null,
        revision,
        currentRevision,
        contentHash:
            typeof value.contentHash === 'string' ? value.contentHash : null,
        recovery: value.recovery === 'snapshot' ? 'snapshot' : 'patch',
        actions,
    };
};

export const useDiagramRealtime = (): void => {
    const { isAuthenticated, isLoading } = useAuth();
    const diagramId = useOnlineDiagramId();
    const {
        connectionStatus,
        currentDiagramId: joinedDiagramId,
        getDiagramPrivateChannel,
        onReconnect,
    } = useRealtime();
    const { replaceDiagram } = useChartDB();

    const diagramIdRef = useRef<string | null>(diagramId);
    diagramIdRef.current = diagramId;

    const replaceDiagramRef = useRef(replaceDiagram);
    replaceDiagramRef.current = replaceDiagram;

    const bindRef = useRef<() => void>(() => undefined);

    useEffect(() => {
        return () => {
            resetSchemaMergeRefresh();
        };
    }, [isAuthenticated, diagramId]);

    // Registered before the reconnect refresh hook, and not torn down when
    // connection status changes, so rebind stays ahead of the authoritative GET.
    useEffect(() => {
        if (isLoading || !isAuthenticated) {
            return;
        }

        return onReconnect(() => {
            bindRef.current();
        });
    }, [isLoading, isAuthenticated, onReconnect]);

    useEffect(() => {
        if (
            isLoading ||
            !isAuthenticated ||
            diagramId === null ||
            connectionStatus === 'idle' ||
            joinedDiagramId !== diagramId
        ) {
            bindRef.current = () => undefined;
            return;
        }

        const boundDiagramId = diagramId;
        let activeChannel: DiagramPrivateEventChannel | null = null;

        const handleRealtimePing = (payload: unknown): void => {
            console.log('[Realtime.Ping]', payload);
        };

        const handleDiagramOperation = (value: unknown): void => {
            if (diagramIdRef.current !== boundDiagramId) {
                return;
            }

            if (isApplySchemaMergeAction(value)) {
                const mergeEvent = parseApplySchemaMergeEvent(value);

                if (mergeEvent === null) {
                    console.warn(
                        '[DiagramOperation] Invalid schema merge payload',
                        value
                    );
                    return;
                }

                const activeDiagramId = diagramIdRef.current;

                if (activeDiagramId === null) {
                    return;
                }

                void handleApplySchemaMergeEvent(mergeEvent, activeDiagramId, {
                    fetchDiagram: async (id) => {
                        const raw = await getDiagram(id);
                        const contentHash = readDiagramContentHashFromApi(raw);

                        if (contentHash !== null) {
                            setDiagramAutosaveContentHash(id, contentHash);
                        }

                        return normalizeDiagramFromApi(raw, id);
                    },
                    replaceDiagram: (diagram) =>
                        replaceDiagramRef.current(diagram, {
                            updateHistory: false,
                            authoritative: true,
                            resetHistory: true,
                        }),
                    cancelPendingAutosave: cancelPendingDiagramAutosave,
                }).catch((error: unknown) => {
                    console.warn(
                        '[DiagramOperation] Failed to refresh merged diagram',
                        error
                    );
                });
                return;
            }

            const payload = parseOperationBroadcast(value);

            if (payload === null) {
                console.warn('[DiagramOperation] Invalid payload', value);
                return;
            }

            const activeDiagramId = diagramIdRef.current;
            if (activeDiagramId === null) {
                return;
            }

            remoteSyncDepthRef.current += 1;
            syncRemoteApplyState();

            void handleOperationBroadcast(activeDiagramId, payload)
                .catch((error: unknown) => {
                    console.warn(
                        '[DiagramOperation] Failed to apply operation',
                        error
                    );
                })
                .finally(() => {
                    remoteSyncDepthRef.current = Math.max(
                        0,
                        remoteSyncDepthRef.current - 1
                    );
                    syncRemoteApplyState();
                });
        };

        const unbind = (): void => {
            if (activeChannel === null) {
                return;
            }

            const channel = activeChannel;
            activeChannel = null;

            try {
                channel.stopListening('.Realtime.Ping', handleRealtimePing);
                channel.stopListening(
                    '.DiagramOperation',
                    handleDiagramOperation
                );
            } catch (error) {
                console.warn(
                    `[DiagramRealtime] failed to remove listeners (diagram.${boundDiagramId})`,
                    error
                );
            }
        };

        const bind = (): void => {
            unbind();

            const channel = getDiagramPrivateChannel();
            if (channel === null) {
                return;
            }

            try {
                channel
                    .listen('.Realtime.Ping', handleRealtimePing)
                    .listen('.DiagramOperation', handleDiagramOperation);
                activeChannel = channel;
            } catch (error) {
                console.warn(
                    `[DiagramRealtime] failed to subscribe (diagram.${boundDiagramId})`,
                    error
                );
            }
        };

        bindRef.current = bind;
        bind();

        return () => {
            unbind();
            if (bindRef.current === bind) {
                bindRef.current = () => undefined;
            }
        };
    }, [
        isLoading,
        isAuthenticated,
        diagramId,
        joinedDiagramId,
        connectionStatus,
        getDiagramPrivateChannel,
    ]);
};
