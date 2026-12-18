import React, {
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
} from 'react';
import { useTranslation } from 'react-i18next';
import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/alert-dialog/alert-dialog';
import { Button } from '@/components/button/button';
import { useChartDB } from '@/hooks/use-chartdb';
import {
    canonicalSavedFilterDefinition,
    savedFilterCanBeApplied,
    savedFilterReferenceValidity,
    isSavableFilterExpression,
    snapshotSavedFilter,
    workingFilterIsDirty,
    type DiagramSavedFilter,
} from '@/lib/domain/diagram-saved-filter';
import {
    emptyFilterGroup,
    filterNormalizationScopeFromDiagram,
    hasActiveFilter,
    normalizeFilterExpression,
    type FilterGroup,
} from '@/lib/domain/filter-expression';
import { editorFiltersContext } from './editor-filters-context';

interface WorkingFilterSession {
    expression: FilterGroup;
    showViews: boolean;
    savedFilterId: string | null;
    baseline: FilterGroup | null;
    baselineCanonical: string | null;
    preserveReferences: boolean;
    detached: boolean;
}

const emptySession = (): WorkingFilterSession => ({
    expression: emptyFilterGroup(),
    showViews: false,
    savedFilterId: null,
    baseline: null,
    baselineCanonical: null,
    preserveReferences: false,
    detached: false,
});

const sessionFromFilter = (
    filter: DiagramSavedFilter,
    showViews: boolean
): WorkingFilterSession => {
    const snapshot = snapshotSavedFilter(filter);

    return {
        expression: snapshot.expression,
        showViews,
        savedFilterId: snapshot.id,
        baseline: snapshot.expression,
        baselineCanonical: canonicalSavedFilterDefinition(snapshot),
        preserveReferences: true,
        detached: false,
    };
};

export const EditorFiltersProvider: React.FC<React.PropsWithChildren> = ({
    children,
}) => {
    const { t } = useTranslation();
    const { diagramId, currentDiagram } = useChartDB();
    const savedFilters = useMemo(
        () => currentDiagram.savedFilters ?? [],
        [currentDiagram.savedFilters]
    );
    const [session, setSession] = useState<WorkingFilterSession>(emptySession);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const sessionsRef = useRef(new Map<string, WorkingFilterSession>());
    const sessionRef = useRef(session);
    const diagramIdRef = useRef(diagramId);
    const pendingReplacementRef = useRef<((accepted: boolean) => void) | null>(
        null
    );
    sessionRef.current = session;
    const tags = currentDiagram.tags;
    const areas = currentDiagram.areas;
    const tables = currentDiagram.tables;
    const databaseType = currentDiagram.databaseType;
    const normalizationScope = useMemo(
        () =>
            filterNormalizationScopeFromDiagram({
                tags,
                areas,
                tables,
                databaseType,
            }),
        [tags, areas, tables, databaseType]
    );

    useEffect(() => {
        if (diagramIdRef.current === diagramId) {
            return;
        }

        sessionsRef.current.set(diagramIdRef.current, sessionRef.current);
        diagramIdRef.current = diagramId;
        setSession(sessionsRef.current.get(diagramId) ?? emptySession());
    }, [diagramId]);

    useEffect(() => {
        setSession((current) => {
            if (current.preserveReferences) {
                return current;
            }

            const next = normalizeFilterExpression(
                current.expression,
                normalizationScope
            );

            return next === current.expression
                ? current
                : { ...current, expression: next };
        });
    }, [normalizationScope]);

    useEffect(() => {
        setSession((current) => {
            if (!current.savedFilterId || current.detached) {
                return current;
            }

            const exists = savedFilters.some(
                (filter) => filter.id === current.savedFilterId
            );

            if (exists) {
                return current;
            }

            return {
                ...current,
                savedFilterId: null,
                baseline: null,
                baselineCanonical: null,
                detached: true,
                preserveReferences: true,
            };
        });
    }, [savedFilters]);

    const storedFilter =
        savedFilters.find((filter) => filter.id === session.savedFilterId) ??
        null;
    const dirty = workingFilterIsDirty(session.expression, session.baseline);
    const definitionStale = Boolean(
        storedFilter &&
        session.baselineCanonical !== null &&
        canonicalSavedFilterDefinition(storedFilter) !==
            session.baselineCanonical
    );
    const savable = isSavableFilterExpression(session.expression);
    const invalid =
        session.preserveReferences &&
        (!savable ||
            savedFilterReferenceValidity(session.expression, normalizationScope)
                .status !== 'valid');

    const setExpression = useCallback(
        (nextExpression: FilterGroup) => {
            setSession((current) => {
                const next = current.preserveReferences
                    ? nextExpression
                    : normalizeFilterExpression(
                          nextExpression,
                          normalizationScope
                      );

                return next === current.expression
                    ? current
                    : { ...current, expression: next };
            });
        },
        [normalizationScope]
    );

    const setShowViews = useCallback((next: boolean) => {
        setSession((current) =>
            current.showViews === next
                ? current
                : { ...current, showViews: next }
        );
    }, []);

    const clearFilters = useCallback(() => {
        setSession((current) => ({
            ...current,
            expression: emptyFilterGroup(),
        }));
    }, []);

    const settleReplacement = useCallback((accepted: boolean) => {
        pendingReplacementRef.current?.(accepted);
        pendingReplacementRef.current = null;
        setConfirmOpen(false);
    }, []);

    const requestReplacement = useCallback(() => {
        if (!workingFilterIsDirty(session.expression, session.baseline)) {
            return Promise.resolve(true);
        }

        return new Promise<boolean>((resolve) => {
            pendingReplacementRef.current = resolve;
            setConfirmOpen(true);
        });
    }, [session.baseline, session.expression]);

    const startNewFilter = useCallback(async () => {
        if (!(await requestReplacement())) {
            return false;
        }

        setSession((current) => ({
            ...emptySession(),
            showViews: current.showViews,
        }));

        return true;
    }, [requestReplacement]);

    const loadSavedFilter = useCallback(
        async (filter: DiagramSavedFilter, requireValid: boolean) => {
            if (
                requireValid &&
                !savedFilterCanBeApplied(filter, normalizationScope)
            ) {
                return false;
            }

            if (
                session.savedFilterId === filter.id &&
                !session.detached &&
                !workingFilterIsDirty(session.expression, session.baseline)
            ) {
                return true;
            }

            if (
                session.savedFilterId === filter.id &&
                !session.detached &&
                !requireValid
            ) {
                return true;
            }

            if (!(await requestReplacement())) {
                return false;
            }

            setSession((current) =>
                sessionFromFilter(filter, current.showViews)
            );

            return true;
        },
        [
            normalizationScope,
            requestReplacement,
            session.baseline,
            session.detached,
            session.expression,
            session.savedFilterId,
        ]
    );

    const applySavedFilter = useCallback(
        async (filter: DiagramSavedFilter) => {
            if (!savedFilterCanBeApplied(filter, normalizationScope)) {
                return false;
            }

            const isActive =
                session.savedFilterId === filter.id && !session.detached;

            if (isActive) {
                if (
                    workingFilterIsDirty(session.expression, session.baseline)
                ) {
                    if (!(await requestReplacement())) {
                        return false;
                    }
                }

                setSession((current) => ({
                    ...emptySession(),
                    showViews: current.showViews,
                }));

                return true;
            }

            return loadSavedFilter(filter, true);
        },
        [
            loadSavedFilter,
            normalizationScope,
            requestReplacement,
            session.baseline,
            session.detached,
            session.expression,
            session.savedFilterId,
        ]
    );

    const editSavedFilter = useCallback(
        (filter: DiagramSavedFilter) => loadSavedFilter(filter, false),
        [loadSavedFilter]
    );

    const reloadSavedDefinition = useCallback(() => {
        if (!storedFilter) {
            return;
        }

        setSession((current) =>
            sessionFromFilter(storedFilter, current.showViews)
        );
    }, [storedFilter]);

    const acceptSavedBaseline = useCallback((filter: DiagramSavedFilter) => {
        setSession((current) => sessionFromFilter(filter, current.showViews));
    }, []);

    const hasQuery = hasActiveFilter(session.expression);

    const value = useMemo(
        () => ({
            expression: session.expression,
            showViews: session.showViews,
            hasQuery,
            preserveReferences: session.preserveReferences,
            savedFilterId: session.savedFilterId,
            detached: session.detached,
            dirty,
            definitionStale,
            invalid,
            savable,
            baselineCanonical: session.baselineCanonical,
            setExpression,
            setShowViews,
            clearFilters,
            requestReplacement,
            startNewFilter,
            applySavedFilter,
            editSavedFilter,
            reloadSavedDefinition,
            acceptSavedBaseline,
        }),
        [
            acceptSavedBaseline,
            applySavedFilter,
            clearFilters,
            definitionStale,
            dirty,
            editSavedFilter,
            hasQuery,
            invalid,
            reloadSavedDefinition,
            requestReplacement,
            savable,
            session.baselineCanonical,
            session.detached,
            session.expression,
            session.preserveReferences,
            session.savedFilterId,
            session.showViews,
            setExpression,
            setShowViews,
            startNewFilter,
        ]
    );

    return (
        <editorFiltersContext.Provider value={value}>
            {children}
            <AlertDialog
                open={confirmOpen}
                onOpenChange={(open) => {
                    if (!open) {
                        settleReplacement(false);
                    }
                }}
            >
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>
                            {t(
                                'side_panel.filters_section.saved.unsaved_title'
                            )}
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                            {t(
                                'side_panel.filters_section.saved.unsaved_description'
                            )}
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>
                            {t(
                                'side_panel.filters_section.saved.unsaved_cancel'
                            )}
                        </AlertDialogCancel>
                        <Button
                            variant="secondary"
                            onClick={() => settleReplacement(true)}
                        >
                            {t(
                                'side_panel.filters_section.saved.unsaved_confirm'
                            )}
                        </Button>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </editorFiltersContext.Provider>
    );
};
