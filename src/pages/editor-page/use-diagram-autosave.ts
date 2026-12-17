import { useAuth } from '@/hooks/use-auth';
import { useDiagramAccess } from '@/hooks/use-diagram-access';
import { useChartDB } from '@/hooks/use-chartdb';
import { useOnlineDiagramId } from '@/hooks/use-diagram-location';
import { readDiagramContentHashFromApi } from '@/lib/api/diagram-content-hash';
import { getDiagram } from '@/lib/api/diagrams';
import { normalizeDiagramFromApi } from '@/lib/api/normalize-diagram-from-api';
import {
    clearScheduledDiagramAutosave,
    configureDiagramAutosaveDuplicateTagNotifier,
    configureSavedFilterConflictNotifier,
    configureDiagramAutosaveFailureNotifier,
    configureDiagramAutosaveStaleHandlers,
    observeDiagramForAutosave,
    readDiagramAutosaveContentHash,
    setDiagramAutosaveContentHash,
    setDiagramAutosaveEnabled,
} from '@/lib/diagram-autosave/diagram-autosave-controller';
import { hasNonDurableDiagramEdits } from '@/lib/diagram/diagram-write-pending';
import { isRemoteSyncActive } from '@/lib/realtime/diagram-sync-state';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useToast } from '@/components/toast/use-toast';

export const useDiagramAutosave = (): void => {
    const { isAuthenticated } = useAuth();
    const { diagramAccess } = useDiagramAccess();
    const { currentDiagram, replaceDiagram } = useChartDB();
    const onlineDiagramId = useOnlineDiagramId();
    const { toast } = useToast();
    const { t } = useTranslation();

    const canSave =
        isAuthenticated &&
        currentDiagram !== undefined &&
        currentDiagram !== null &&
        onlineDiagramId !== null &&
        !(diagramAccess !== null && diagramAccess.can_edit === false);

    useEffect(() => {
        const diagramId = onlineDiagramId;
        configureDiagramAutosaveFailureNotifier(() => {
            toast({
                title: t('diagram_save.failed'),
                variant: 'danger',
                dedupeKey:
                    diagramId === null
                        ? 'diagram:save-failed'
                        : `diagram:save-failed:${diagramId}`,
            });
        });

        configureDiagramAutosaveDuplicateTagNotifier(() => {
            toast({
                title: t('diagram_save.duplicate_tag_name'),
                variant: 'danger',
                dedupeKey:
                    diagramId === null
                        ? 'diagram:duplicate-tag'
                        : `diagram:duplicate-tag:${diagramId}`,
            });
        });

        configureSavedFilterConflictNotifier((code) => {
            const title =
                code === 'stale_saved_filter'
                    ? t('diagram_save.stale_saved_filter')
                    : code === 'invalid_saved_filter'
                      ? t('diagram_save.invalid_saved_filter')
                      : t('diagram_save.duplicate_saved_filter_name');

            toast({
                title,
                variant: 'danger',
                dedupeKey:
                    diagramId === null
                        ? `diagram:${code}`
                        : `diagram:${code}:${diagramId}`,
            });
        });

        return () => {
            configureDiagramAutosaveFailureNotifier(null);
            configureDiagramAutosaveDuplicateTagNotifier(null);
            configureSavedFilterConflictNotifier(null);
        };
    }, [toast, t, onlineDiagramId]);

    useEffect(() => {
        configureDiagramAutosaveStaleHandlers({
            refetchDiagram: async (diagramId) => {
                const raw = await getDiagram(diagramId);
                const contentHash = readDiagramContentHashFromApi(raw);

                if (contentHash !== null) {
                    setDiagramAutosaveContentHash(diagramId, contentHash);
                }

                return normalizeDiagramFromApi(raw, diagramId);
            },
            replaceAuthoritative: async (diagram) => {
                await replaceDiagram(diagram, {
                    updateHistory: false,
                    authoritative: true,
                    resetHistory: true,
                    authoritativeContentHash:
                        readDiagramAutosaveContentHash() ?? undefined,
                });
            },
        });

        return () => {
            configureDiagramAutosaveStaleHandlers(null);
        };
    }, [replaceDiagram]);

    useEffect(() => {
        const warnBeforeLeaving = (event: BeforeUnloadEvent): void => {
            if (!hasNonDurableDiagramEdits()) {
                return;
            }

            event.preventDefault();
            event.returnValue = '';
        };

        window.addEventListener('beforeunload', warnBeforeLeaving);

        return () => {
            window.removeEventListener('beforeunload', warnBeforeLeaving);
        };
    }, []);

    useEffect(() => {
        setDiagramAutosaveEnabled(canSave);

        if (!canSave || !currentDiagram) {
            return () => {
                clearScheduledDiagramAutosave();
            };
        }

        observeDiagramForAutosave(currentDiagram, {
            schedule: !isRemoteSyncActive(),
        });

        return () => {
            clearScheduledDiagramAutosave();
        };
    }, [canSave, currentDiagram, diagramAccess]);
};
