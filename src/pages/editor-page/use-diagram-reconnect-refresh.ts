import { useAuth } from '@/hooks/use-auth';
import { useAlert } from '@/context/alert-context/alert-context';
import { useDiagramAccess } from '@/hooks/use-diagram-access';
import { useChartDB } from '@/hooks/use-chartdb';
import { useOnlineDiagramId } from '@/hooks/use-diagram-location';
import { useDialog } from '@/hooks/use-dialog';
import { useRealtime } from '@/hooks/use-realtime';
import { diagramAutosavePayload } from '@/lib/diagram-autosave/diagram-autosave-controller';
import { reconcileOnlineDocument } from '@/lib/diagram/online-document-recovery';
import { subscribeRenderedOnlineDocument } from '@/lib/diagram/online-confirmed-document';
import type { Diagram } from '@/lib/domain/diagram';
import {
    isDiagramAccessDenied,
    kickOutOfDiagram,
} from '@/lib/realtime/kick-out-of-diagram';
import {
    isOutboundReplayActive,
    isRemoteSyncActive,
    remoteSyncDepthRef,
    syncRemoteApplyState,
} from '@/lib/realtime/diagram-sync-state';
import { useCallback, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

const REVISION_POLL_MS = 20_000;
const SYNC_RETRY_MS = 300;

const sameDiagram = (left: Diagram, right: Diagram): boolean => {
    try {
        return diagramAutosavePayload(left) === diagramAutosavePayload(right);
    } catch {
        return false;
    }
};

export const useDiagramReconnectRefresh = (): void => {
    const { isAuthenticated, isLoading, user } = useAuth();
    const { onReconnect } = useRealtime();
    const { replaceDiagram, loadDiagramFromData, currentDiagram } =
        useChartDB();
    const diagramId = useOnlineDiagramId();
    const { setDiagramAccess, clearDiagramAccess } = useDiagramAccess();
    const { showAlert } = useAlert();
    const { openOpenDiagramDialog } = useDialog();
    const navigate = useNavigate();
    const { t } = useTranslation();

    const diagramIdRef = useRef(diagramId);
    diagramIdRef.current = diagramId;

    const refreshInFlightRef = useRef(false);
    const refreshQueuedRef = useRef(false);
    const hiddenAtRef = useRef<number | null>(null);
    const syncRetryTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
        null
    );

    const refreshDiagramFromBackend = useCallback(async (): Promise<void> => {
        const activeDiagramId = diagramIdRef.current;

        if (activeDiagramId === null) {
            console.info('[reconnect-refresh] skipped: no backend diagram');
            return;
        }

        if (refreshInFlightRef.current) {
            refreshQueuedRef.current = true;
            console.info('[reconnect-refresh] skipped: in flight');
            return;
        }

        if (isRemoteSyncActive() || isOutboundReplayActive()) {
            console.info('[reconnect-refresh] skipped: remote sync in flight');
            if (syncRetryTimerRef.current === null) {
                syncRetryTimerRef.current = setTimeout(() => {
                    syncRetryTimerRef.current = null;
                    void refreshDiagramFromBackend();
                }, SYNC_RETRY_MS);
            }

            return;
        }

        refreshInFlightRef.current = true;

        remoteSyncDepthRef.current += 1;
        syncRemoteApplyState();

        try {
            const raw = await reconcileOnlineDocument(
                activeDiagramId,
                String(user?.id ?? 'session')
            );

            if (raw && typeof raw === 'object' && 'access' in raw) {
                setDiagramAccess(
                    (raw as { access?: Parameters<typeof setDiagramAccess>[0] })
                        .access ?? null
                );
            }

            if (diagramIdRef.current !== activeDiagramId) {
                return;
            }
        } catch (error: unknown) {
            if (isDiagramAccessDenied(error)) {
                kickOutOfDiagram({
                    title: t('diagram_access.removed.title'),
                    message: t('diagram_access.removed.description'),
                    dedupeKey: `reconnect:${activeDiagramId}`,
                    clearDiagramAccess,
                    loadDiagramFromData,
                    navigate,
                    showAlert,
                    openOpenDiagramDialog,
                });
                return;
            }

            console.warn(
                '[DiagramReconnect] Failed to refresh diagram from backend',
                error
            );
        } finally {
            remoteSyncDepthRef.current = Math.max(
                0,
                remoteSyncDepthRef.current - 1
            );
            syncRemoteApplyState();
            refreshInFlightRef.current = false;

            if (refreshQueuedRef.current) {
                refreshQueuedRef.current = false;
                void refreshDiagramFromBackend();
            }
        }
    }, [
        setDiagramAccess,
        user?.id,
        clearDiagramAccess,
        loadDiagramFromData,
        navigate,
        showAlert,
        openOpenDiagramDialog,
        t,
    ]);

    const refreshRef = useRef(refreshDiagramFromBackend);
    refreshRef.current = refreshDiagramFromBackend;
    const currentDiagramRef = useRef(currentDiagram);
    currentDiagramRef.current = currentDiagram;

    useEffect(() => {
        return subscribeRenderedOnlineDocument((rendered) => {
            if (diagramIdRef.current === null) {
                return;
            }

            if (String(rendered.diagram.id) !== diagramIdRef.current) {
                return;
            }

            if (sameDiagram(currentDiagramRef.current, rendered.diagram)) {
                return;
            }

            void replaceDiagram(rendered.diagram, {
                updateHistory: false,
                authoritative: rendered.reason === 'snapshot',
                resetHistory: rendered.reason === 'snapshot',
                authoritativeContentHash: rendered.contentHash ?? undefined,
            });
        });
    }, [replaceDiagram]);

    useEffect(() => {
        if (isLoading || !isAuthenticated) {
            return;
        }

        return onReconnect(() => {
            void refreshRef.current();
        });
    }, [isLoading, isAuthenticated, onReconnect]);

    useEffect(() => {
        return () => {
            if (syncRetryTimerRef.current !== null) {
                clearTimeout(syncRetryTimerRef.current);
                syncRetryTimerRef.current = null;
            }
        };
    }, []);

    useEffect(() => {
        if (isLoading || !isAuthenticated) {
            return;
        }

        const handleVisibilityChange = (): void => {
            if (document.visibilityState === 'hidden') {
                hiddenAtRef.current = Date.now();
                return;
            }

            if (document.visibilityState !== 'visible') {
                return;
            }

            const hiddenAt = hiddenAtRef.current;
            hiddenAtRef.current = null;

            if (hiddenAt === null) {
                return;
            }

            void refreshRef.current();
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);
        const poll = window.setInterval(() => {
            if (document.visibilityState !== 'visible') {
                return;
            }

            void refreshRef.current();
        }, REVISION_POLL_MS);

        return () => {
            window.clearInterval(poll);
            document.removeEventListener(
                'visibilitychange',
                handleVisibilityChange
            );
        };
    }, [isLoading, isAuthenticated]);
};
