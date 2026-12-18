import type { DiagramSavedFilter } from '@/lib/domain/diagram-saved-filter';
import { savedFilterCanBeApplied } from '@/lib/domain/diagram-saved-filter';
import type { Diagram } from '@/lib/domain/diagram';
import { projectStructuralExport } from '@/lib/domain/structural-export-projection';
import type { StructuralExportProjection } from '@/lib/domain/structural-export-projection';
import {
    cloneFilterExpression,
    emptyFilterGroup,
    filterNormalizationScopeFromDiagram,
    hasActiveFilter,
    type FilterGroup,
    type FilterNormalizationScope,
} from '@/lib/domain/filter-expression';

export type ExportFilterSelection =
    | { readonly kind: 'all' }
    | { readonly kind: 'current' }
    | { readonly kind: 'custom'; readonly expression: FilterGroup }
    | { readonly kind: 'saved'; readonly savedFilterId: string };

export type ExportFilterBlockReason =
    | 'custom_inactive'
    | 'current_inactive'
    | 'saved_missing'
    | 'saved_invalid'
    | 'too_complex'
    | 'invalid_references';

export interface ExportFilterProjectionResult {
    readonly projection: StructuralExportProjection;
    readonly exportBlocked: boolean;
    readonly blockReason: ExportFilterBlockReason | null;
    readonly structuralExportDiagram: Diagram | null;
    readonly filterActive: boolean;
    readonly generationKey: string;
}

const stableStringifyExpression = (expression: FilterGroup | null): string =>
    expression === null ? 'null' : JSON.stringify(expression);

export const filterExpressionsEqual = (
    left: FilterGroup,
    right: FilterGroup
): boolean =>
    stableStringifyExpression(left) === stableStringifyExpression(right);

export const initializeCustomDraft = (
    committed: ExportFilterSelection,
    editorExpression: FilterGroup,
    existingDraft: FilterGroup | null,
    draftInitialized: boolean
): { draft: FilterGroup; initialized: boolean } => {
    if (draftInitialized && existingDraft !== null) {
        return { draft: existingDraft, initialized: true };
    }

    if (committed.kind === 'current') {
        return {
            draft: cloneFilterExpression(editorExpression),
            initialized: true,
        };
    }

    if (committed.kind === 'custom') {
        return {
            draft: cloneFilterExpression(committed.expression),
            initialized: true,
        };
    }

    return {
        draft: existingDraft ?? emptyFilterGroup(),
        initialized: true,
    };
};

export const classifyCustomDraftChange = (
    previous: FilterGroup,
    next: FilterGroup
): 'discrete' | 'text' => {
    if (
        stableStringifyExpression(previous) === stableStringifyExpression(next)
    ) {
        return 'discrete';
    }

    const walk = (
        prevNode: FilterGroup,
        nextNode: FilterGroup
    ): 'discrete' | 'text' | null => {
        if (
            prevNode.id !== nextNode.id ||
            prevNode.operator !== nextNode.operator
        ) {
            return 'discrete';
        }

        if (prevNode.children.length !== nextNode.children.length) {
            return 'discrete';
        }

        for (let index = 0; index < prevNode.children.length; index += 1) {
            const prevChild = prevNode.children[index];
            const nextChild = nextNode.children[index];

            if (prevChild.kind !== nextChild.kind) {
                return 'discrete';
            }

            if (prevChild.kind === 'group' && nextChild.kind === 'group') {
                const nested = walk(prevChild, nextChild);

                if (nested !== null) {
                    return nested;
                }

                continue;
            }

            if (
                prevChild.kind === 'condition' &&
                nextChild.kind === 'condition'
            ) {
                const prevCond = prevChild;
                const nextCond = nextChild;

                if (
                    prevCond.id !== nextCond.id ||
                    prevCond.target !== nextCond.target ||
                    prevCond.property !== nextCond.property
                ) {
                    return 'discrete';
                }

                if (
                    prevCond.property === 'name' &&
                    nextCond.property === 'name'
                ) {
                    if (prevCond.value !== nextCond.value) {
                        return 'text';
                    }

                    continue;
                }

                if (
                    JSON.stringify(prevCond.value) !==
                    JSON.stringify(nextCond.value)
                ) {
                    return 'discrete';
                }
            }
        }

        return null;
    };

    return walk(previous, next) ?? 'discrete';
};

export const resolveExportFilterProjection = (params: {
    readonly selection: ExportFilterSelection;
    readonly diagram: Diagram;
    readonly editorExpression: FilterGroup;
    readonly editorPreservesReferences: boolean;
    readonly savedFilters: readonly DiagramSavedFilter[];
}): ExportFilterProjectionResult => {
    const scope = filterNormalizationScopeFromDiagram(params.diagram);
    const savedFilterId =
        params.selection.kind === 'saved'
            ? params.selection.savedFilterId
            : null;
    const selectedSaved =
        savedFilterId === null
            ? null
            : (params.savedFilters.find(
                  (filter) => filter.id === savedFilterId
              ) ?? null);

    let expression: FilterGroup | null = null;
    let exportBlocked = false;
    let blockReason: ExportFilterBlockReason | null = null;

    switch (params.selection.kind) {
        case 'all':
            expression = null;
            break;
        case 'current':
            if (!hasActiveFilter(params.editorExpression)) {
                exportBlocked = true;
                blockReason = 'current_inactive';
            } else {
                expression = params.editorExpression;
            }
            break;
        case 'custom':
            if (!hasActiveFilter(params.selection.expression)) {
                exportBlocked = true;
                blockReason = 'custom_inactive';
            } else {
                expression = params.selection.expression;
            }
            break;
        case 'saved':
            if (selectedSaved === null) {
                exportBlocked = true;
                blockReason = 'saved_missing';
            } else if (!savedFilterCanBeApplied(selectedSaved, scope)) {
                exportBlocked = true;
                blockReason = 'saved_invalid';
            } else {
                expression = selectedSaved.expression;
            }
            break;
        default: {
            const exhaustive: never = params.selection;
            return exhaustive;
        }
    }

    const savedSelectionId =
        params.selection.kind === 'saved'
            ? params.selection.savedFilterId
            : null;

    const generationKey = JSON.stringify({
        kind: params.selection.kind,
        savedId: savedSelectionId,
        expression: stableStringifyExpression(expression),
        preserve:
            params.selection.kind === 'saved' ||
            (params.selection.kind === 'current' &&
                params.editorPreservesReferences),
        diagramUpdatedAt: params.diagram.updatedAt?.toISOString?.() ?? null,
        diagramId: params.diagram.id,
    });

    if (exportBlocked) {
        return {
            projection: { status: 'invalid_references' },
            exportBlocked: true,
            blockReason,
            structuralExportDiagram: null,
            filterActive: params.selection.kind !== 'all',
            generationKey,
        };
    }

    const projection = projectStructuralExport(params.diagram, expression, {
        rejectMissingReferences:
            params.selection.kind === 'saved' ||
            (params.selection.kind === 'current' &&
                params.editorPreservesReferences),
    });

    if (projection.status === 'too_complex') {
        return {
            projection,
            exportBlocked: true,
            blockReason: 'too_complex',
            structuralExportDiagram: null,
            filterActive: params.selection.kind !== 'all',
            generationKey,
        };
    }

    if (projection.status === 'invalid_references') {
        return {
            projection,
            exportBlocked: true,
            blockReason: 'invalid_references',
            structuralExportDiagram: null,
            filterActive: params.selection.kind !== 'all',
            generationKey,
        };
    }

    return {
        projection,
        exportBlocked: false,
        blockReason: null,
        structuralExportDiagram: projection.diagram,
        filterActive: params.selection.kind !== 'all',
        generationKey,
    };
};

export const filterNormalizationScopeFromExportDiagram = (
    diagram: Pick<Diagram, 'tags' | 'areas' | 'tables' | 'databaseType'>
): FilterNormalizationScope => filterNormalizationScopeFromDiagram(diagram);

export const exportFilterBlockMessageKey = (
    reason: ExportFilterBlockReason
): string => {
    switch (reason) {
        case 'custom_inactive':
            return 'export_wizard.filter.block.custom_inactive';
        case 'current_inactive':
            return 'export_wizard.filter.block.current_inactive';
        case 'saved_missing':
            return 'export_wizard.filter.block.saved_missing';
        case 'saved_invalid':
            return 'export_wizard.filter.block.saved_invalid';
        case 'too_complex':
            return 'export_wizard.filter.block.too_complex';
        case 'invalid_references':
            return 'export_wizard.filter.block.invalid_references';
        default: {
            const exhaustive: never = reason;
            return exhaustive;
        }
    }
};
