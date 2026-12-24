import { useCallback, useMemo, useState } from 'react';
import type { DiffOperation } from '@/lib/schema-merge/diff-types';
import {
    buildOperationSelectionGraph,
    effectiveSelectionFromIntent,
    initialOperationSelection,
    sectionCheckboxState,
    selectOperations,
    selectionInOperationOrder,
} from '@/lib/schema-merge/operation-selection';

export interface MergeOperationSelectionController {
    readonly hasAnalysisError: boolean;
    readonly selected: ReadonlySet<string>;
    readonly selectedCount: number;
    readonly sectionState: (
        operationIds: readonly string[]
    ) => boolean | 'indeterminate';
    readonly select: (operationId: string) => void;
    readonly deselect: (operationId: string) => void;
    readonly toggleSection: (operationIds: readonly string[]) => void;
}

const operationSignature = (operations: readonly DiffOperation[]): string =>
    operations.map((operation) => operation.id).join('\0');

const selectionFor = (
    operations: readonly DiffOperation[],
    hasAnalysisError: boolean
): Set<string> =>
    hasAnalysisError ? new Set() : initialOperationSelection(operations);

/**
 * Holds explicit user intent. Effective selection is derived from that intent
 * and the Compare dependency graph. A new operation list restores every id.
 * The result step is also keyed by Compare generation so a fresh result with
 * the same ids still starts fully selected.
 */
export const useMergeOperationSelection = (
    operations: readonly DiffOperation[]
): MergeOperationSelectionController => {
    const graph = useMemo(
        () => buildOperationSelectionGraph(operations),
        [operations]
    );
    const signature = operationSignature(operations);
    const [signatureSeen, setSignatureSeen] = useState(signature);
    const [intent, setIntent] = useState<Set<string>>(() =>
        selectionFor(operations, graph.hasAnalysisError)
    );

    if (signatureSeen !== signature) {
        setSignatureSeen(signature);
        setIntent(selectionFor(operations, graph.hasAnalysisError));
    }

    const selected = useMemo(() => {
        const result = effectiveSelectionFromIntent(intent, graph);

        return result.status === 'ok' ? result.selected : new Set<string>();
    }, [graph, intent]);

    const select = useCallback(
        (operationId: string) => {
            setIntent((current) => {
                const result = selectOperations(current, [operationId], graph);

                return result.status === 'ok' ? result.selected : current;
            });
        },
        [graph]
    );

    const deselect = useCallback(
        (operationId: string) => {
            setIntent((current) => {
                if (!current.has(operationId)) {
                    return current;
                }

                const next = new Set(current);
                next.delete(operationId);

                return selectionInOperationOrder(next, graph.operations);
            });
        },
        [graph]
    );

    const toggleSection = useCallback(
        (operationIds: readonly string[]) => {
            setIntent((current) => {
                const effective = effectiveSelectionFromIntent(current, graph);

                if (effective.status !== 'ok') {
                    return current;
                }

                if (
                    sectionCheckboxState(effective.selected, operationIds) ===
                    true
                ) {
                    const next = new Set(current);

                    for (const operationId of operationIds) {
                        next.delete(operationId);
                    }

                    return selectionInOperationOrder(next, graph.operations);
                }

                const result = selectOperations(current, operationIds, graph);

                return result.status === 'ok' ? result.selected : current;
            });
        },
        [graph]
    );

    const sectionState = useCallback(
        (operationIds: readonly string[]) =>
            sectionCheckboxState(selected, operationIds),
        [selected]
    );

    return {
        hasAnalysisError: graph.hasAnalysisError,
        selected,
        selectedCount: selected.size,
        sectionState,
        select,
        deselect,
        toggleSection,
    };
};
