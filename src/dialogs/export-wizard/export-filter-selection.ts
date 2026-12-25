import type { DiagramSavedFilter } from '@/lib/domain/diagram-saved-filter';
import type { Diagram } from '@/lib/domain/diagram';
import { projectStructuralExport } from '@/lib/domain/structural-export-projection';
import type { StructuralExportProjection } from '@/lib/domain/structural-export-projection';
import type { CheckAnalysisProjectionInput } from '@/lib/domain/check-analysis/types';
import type { FilterInclusion } from '@/lib/domain/filter-inclusion';
import { resolveExportFilterExpression } from '@/lib/visual-export/resolve-export-filter-expression';
import {
    cloneFilterExpression,
    emptyFilterGroup,
    filterNormalizationScopeFromDiagram,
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
    readonly inclusion: FilterInclusion | null;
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
    readonly checkAnalysis?: CheckAnalysisProjectionInput;
    readonly checkAnalysisGenerationToken?: string;
}): ExportFilterProjectionResult => {
    const resolved = resolveExportFilterExpression(params);
    const {
        expression,
        exportBlocked,
        blockReason,
        generationKey,
        filterActive,
        rejectMissingReferences,
    } = resolved;

    const outputGenerationKey =
        params.checkAnalysisGenerationToken &&
        params.checkAnalysisGenerationToken !== 'idle'
            ? `${generationKey}|check:${params.checkAnalysisGenerationToken}`
            : generationKey;

    if (exportBlocked) {
        return {
            projection: { status: 'invalid_references' },
            exportBlocked: true,
            blockReason,
            structuralExportDiagram: null,
            filterActive,
            generationKey: outputGenerationKey,
            inclusion: null,
        };
    }

    const projection = projectStructuralExport(params.diagram, expression, {
        rejectMissingReferences,
        checkAnalysis: params.checkAnalysis,
    });

    if (projection.status === 'too_complex') {
        return {
            projection,
            exportBlocked: true,
            blockReason: 'too_complex',
            structuralExportDiagram: null,
            filterActive,
            generationKey: outputGenerationKey,
            inclusion: null,
        };
    }

    if (projection.status === 'invalid_references') {
        return {
            projection,
            exportBlocked: true,
            blockReason: 'invalid_references',
            structuralExportDiagram: null,
            filterActive,
            generationKey: outputGenerationKey,
            inclusion: null,
        };
    }

    return {
        projection,
        exportBlocked: false,
        blockReason: null,
        structuralExportDiagram: projection.diagram,
        filterActive,
        generationKey: outputGenerationKey,
        inclusion: projection.inclusion ?? null,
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
