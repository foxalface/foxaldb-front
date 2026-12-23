import type { DiagramSavedFilter } from '@/lib/domain/diagram-saved-filter';
import { savedFilterCanBeApplied } from '@/lib/domain/diagram-saved-filter';
import type { Diagram } from '@/lib/domain/diagram';
import {
    filterNormalizationScopeFromDiagram,
    hasActiveFilter,
    type FilterGroup,
} from '@/lib/domain/filter-expression';
import type {
    ExportFilterBlockReason,
    ExportFilterSelection,
} from '@/dialogs/export-wizard/export-filter-selection';

const stableStringifyExpression = (expression: FilterGroup | null): string =>
    expression === null ? 'null' : JSON.stringify(expression);

export interface ExportFilterExpressionResult {
    readonly expression: FilterGroup | null;
    readonly exportBlocked: boolean;
    readonly blockReason: ExportFilterBlockReason | null;
    readonly filterActive: boolean;
    readonly generationKey: string;
    readonly rejectMissingReferences: boolean;
}

export const resolveExportFilterExpression = (params: {
    readonly selection: ExportFilterSelection;
    readonly diagram: Diagram;
    readonly editorExpression: FilterGroup;
    readonly editorPreservesReferences: boolean;
    readonly savedFilters: readonly DiagramSavedFilter[];
}): ExportFilterExpressionResult => {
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

    const rejectMissingReferences =
        params.selection.kind === 'saved' ||
        (params.selection.kind === 'current' &&
            params.editorPreservesReferences);

    const generationKey = JSON.stringify({
        kind: params.selection.kind,
        savedId: savedSelectionId,
        expression: stableStringifyExpression(expression),
        preserve: rejectMissingReferences,
        diagramUpdatedAt: params.diagram.updatedAt?.toISOString?.() ?? null,
        diagramId: params.diagram.id,
    });

    return {
        expression,
        exportBlocked,
        blockReason,
        filterActive: params.selection.kind !== 'all',
        generationKey,
        rejectMissingReferences,
    };
};
