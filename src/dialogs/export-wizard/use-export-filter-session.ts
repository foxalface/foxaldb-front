import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { DiagramSavedFilter } from '@/lib/domain/diagram-saved-filter';
import type { Diagram } from '@/lib/domain/diagram';
import {
    emptyFilterGroup,
    type FilterGroup,
} from '@/lib/domain/filter-expression';
import { hasActiveFilter } from '@/lib/domain/filter-expression';
import {
    classifyCustomDraftChange,
    filterExpressionsEqual,
    initializeCustomDraft,
    resolveExportFilterProjection,
    type ExportFilterSelection,
} from './export-filter-selection';
import type { CheckAnalysisProjectionInput } from '@/lib/domain/check-analysis/types';

const TEXT_DEBOUNCE_MS = 250;

export interface UseExportFilterSessionParams {
    readonly diagram: Diagram;
    readonly editorExpression: FilterGroup;
    readonly editorPreservesReferences: boolean;
    readonly savedFilters: readonly DiagramSavedFilter[];
    readonly wizardOpen: boolean;
    /** When false, filter changes do not mark structural export previews stale. */
    readonly markStructuralOutputsStale?: boolean;
    readonly checkAnalysis?: CheckAnalysisProjectionInput;
    readonly checkAnalysisGenerationToken?: string;
}

export interface UseExportFilterSessionResult {
    readonly committed: ExportFilterSelection;
    readonly customDraft: FilterGroup;
    readonly projectionResult: ReturnType<typeof resolveExportFilterProjection>;
    readonly structuralFilterEpoch: number;
    readonly exportsStale: boolean;
    readonly canUseCustomDraft: boolean;
    readonly ensureCustomDraft: () => void;
    readonly setCustomDraft: (expression: FilterGroup) => void;
    readonly applyCommittedSelection: (
        selection: ExportFilterSelection
    ) => void;
    readonly applyCustomDraftExplicitly: () => void;
    readonly resetSession: () => void;
    readonly markOutputsFresh: () => void;
}

export const useExportFilterSession = (
    params: UseExportFilterSessionParams
): UseExportFilterSessionResult => {
    const [committed, setCommitted] = useState<ExportFilterSelection>({
        kind: 'all',
    });
    const [customDraft, setCustomDraftState] =
        useState<FilterGroup>(emptyFilterGroup());
    const [customDraftInitialized, setCustomDraftInitialized] = useState(false);
    const [structuralFilterEpoch, setStructuralFilterEpoch] = useState(0);
    const [exportsStale, setExportsStale] = useState(false);
    const textDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const previousGenerationKeyRef = useRef<string | null>(null);
    const customDraftRef = useRef(customDraft);
    customDraftRef.current = customDraft;

    const markStructuralOutputsStale =
        params.markStructuralOutputsStale ?? true;

    const bumpStaleOutputs = useCallback(() => {
        if (markStructuralOutputsStale) {
            setExportsStale(true);
        }
    }, [markStructuralOutputsStale]);

    const clearTextDebounce = useCallback(() => {
        if (textDebounceRef.current !== null) {
            clearTimeout(textDebounceRef.current);
            textDebounceRef.current = null;
        }
    }, []);

    const resetSession = useCallback(() => {
        clearTextDebounce();
        setCommitted({ kind: 'all' });
        setCustomDraftState(emptyFilterGroup());
        setCustomDraftInitialized(false);
        setStructuralFilterEpoch(0);
        setExportsStale(false);
        previousGenerationKeyRef.current = null;
    }, [clearTextDebounce]);

    useEffect(() => {
        if (!params.wizardOpen) {
            return;
        }

        return () => {
            clearTextDebounce();
        };
    }, [clearTextDebounce, params.wizardOpen]);

    const projectionResult = useMemo(
        () =>
            resolveExportFilterProjection({
                selection: committed,
                diagram: params.diagram,
                editorExpression: params.editorExpression,
                editorPreservesReferences: params.editorPreservesReferences,
                savedFilters: params.savedFilters,
                checkAnalysis: params.checkAnalysis,
                checkAnalysisGenerationToken:
                    params.checkAnalysisGenerationToken,
            }),
        [
            committed,
            params.checkAnalysis,
            params.checkAnalysisGenerationToken,
            params.diagram,
            params.editorExpression,
            params.editorPreservesReferences,
            params.savedFilters,
        ]
    );

    useEffect(() => {
        const key = projectionResult.generationKey;

        if (previousGenerationKeyRef.current === null) {
            previousGenerationKeyRef.current = key;
            return;
        }

        if (previousGenerationKeyRef.current !== key) {
            previousGenerationKeyRef.current = key;
            setStructuralFilterEpoch((epoch) => epoch + 1);
            bumpStaleOutputs();
        }
    }, [projectionResult.generationKey, bumpStaleOutputs]);

    const commitFromCustomDraft = useCallback(
        (draft: FilterGroup) => {
            if (!hasActiveFilter(draft)) {
                if (committed.kind === 'custom') {
                    setCommitted({ kind: 'custom', expression: draft });
                    bumpStaleOutputs();
                }

                return;
            }

            setCommitted({ kind: 'custom', expression: draft });
        },
        [bumpStaleOutputs, committed.kind]
    );

    const applyCommittedSelection = useCallback(
        (selection: ExportFilterSelection) => {
            clearTextDebounce();
            setCommitted(selection);
        },
        [clearTextDebounce]
    );

    const ensureCustomDraft = useCallback(() => {
        const { draft, initialized } = initializeCustomDraft(
            committed,
            params.editorExpression,
            customDraftInitialized ? customDraftRef.current : null,
            customDraftInitialized
        );
        setCustomDraftState(draft);
        setCustomDraftInitialized(initialized);
    }, [committed, customDraftInitialized, params.editorExpression]);

    const setCustomDraft = useCallback(
        (expression: FilterGroup) => {
            const previous = customDraftRef.current;
            setCustomDraftState(expression);

            const changeKind = classifyCustomDraftChange(previous, expression);
            const wasActive = hasActiveFilter(previous);
            const isActive = hasActiveFilter(expression);

            if (!isActive) {
                clearTextDebounce();

                if (committed.kind === 'custom') {
                    setCommitted({ kind: 'custom', expression });
                    bumpStaleOutputs();
                }

                return;
            }

            if (!wasActive && isActive) {
                clearTextDebounce();
                commitFromCustomDraft(expression);
                return;
            }

            if (changeKind === 'text') {
                clearTextDebounce();
                bumpStaleOutputs();
                textDebounceRef.current = setTimeout(() => {
                    textDebounceRef.current = null;
                    commitFromCustomDraft(customDraftRef.current);
                }, TEXT_DEBOUNCE_MS);
                return;
            }

            clearTextDebounce();
            commitFromCustomDraft(expression);
        },
        [
            bumpStaleOutputs,
            clearTextDebounce,
            commitFromCustomDraft,
            committed.kind,
        ]
    );

    const applyCustomDraftExplicitly = useCallback(() => {
        clearTextDebounce();
        const draft = customDraftRef.current;

        if (!hasActiveFilter(draft)) {
            return;
        }

        setCommitted({ kind: 'custom', expression: draft });
    }, [clearTextDebounce]);

    const canUseCustomDraft =
        hasActiveFilter(customDraft) &&
        (committed.kind !== 'custom' ||
            !filterExpressionsEqual(committed.expression, customDraft));

    const markOutputsFresh = useCallback(() => {
        setExportsStale(false);
    }, []);

    return {
        committed,
        customDraft,
        projectionResult,
        structuralFilterEpoch,
        exportsStale,
        canUseCustomDraft,
        ensureCustomDraft,
        setCustomDraft,
        applyCommittedSelection,
        applyCustomDraftExplicitly,
        resetSession,
        markOutputsFresh,
    };
};
