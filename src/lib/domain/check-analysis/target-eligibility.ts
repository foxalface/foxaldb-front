import type { ExportTargetId } from '@/dialogs/export-wizard/export-target-id';

import type { Diagram } from '../diagram';
import type { DBTable } from '../db-table';
import type { FilterInclusion } from '../filter-inclusion';
import { retainsEveryOriginalField } from './projection-policy';
import { isCheckAnalysisSupportedDialect } from './supported-dialect';
import {
    listFieldCheckOccurrences,
    listTableCheckOccurrences,
} from './snapshot';

const TARGET_EMITS_TABLE_CHECKS: ReadonlySet<ExportTargetId> = new Set([
    'sql',
    'dbml',
    'diagram_json',
    'rails',
]);

const TARGET_EMITS_FIELD_CHECKS: ReadonlySet<ExportTargetId> = new Set([
    'diagram_json',
    'rails',
]);

export const exportTargetEmitsTableChecks = (target: ExportTargetId): boolean =>
    TARGET_EMITS_TABLE_CHECKS.has(target);

export const exportTargetEmitsFieldChecks = (target: ExportTargetId): boolean =>
    TARGET_EMITS_FIELD_CHECKS.has(target);

export const exportTargetUsesCheckAnalysis = (
    target: ExportTargetId
): boolean =>
    exportTargetEmitsTableChecks(target) ||
    exportTargetEmitsFieldChecks(target);

const tableHasRelevantChecks = (
    table: DBTable,
    includeTableChecks: boolean,
    includeFieldChecks: boolean
): boolean => {
    if (includeTableChecks && listTableCheckOccurrences(table).length > 0) {
        return true;
    }

    if (includeFieldChecks && listFieldCheckOccurrences(table).length > 0) {
        return true;
    }

    return false;
};

export interface ExportCheckAnalysisRequirement {
    readonly diagram: Diagram;
    readonly target: ExportTargetId;
    readonly filterActive: boolean;
    readonly exportBlocked: boolean;
    readonly inclusion: FilterInclusion | null;
}

/**
 * Returns whether Phase 3b should run CHECK analysis before projecting for this target.
 */
export const exportRequiresCheckAnalysis = (
    input: ExportCheckAnalysisRequirement
): boolean => {
    if (!exportTargetUsesCheckAnalysis(input.target)) {
        return false;
    }

    if (
        !input.filterActive ||
        input.exportBlocked ||
        input.inclusion === null
    ) {
        return false;
    }

    if (!isCheckAnalysisSupportedDialect(input.diagram.databaseType)) {
        return false;
    }

    return exportHasPartialRelevantChecks(input);
};

/**
 * Partial-table CHECK relevance without dialect gating.
 * Used to apply conservative unsupported-dialect omission without a request.
 */
export const exportHasPartialRelevantChecks = (
    input: ExportCheckAnalysisRequirement
): boolean => {
    if (!exportTargetUsesCheckAnalysis(input.target)) {
        return false;
    }

    if (
        !input.filterActive ||
        input.exportBlocked ||
        input.inclusion === null
    ) {
        return false;
    }

    const includeTableChecks = exportTargetEmitsTableChecks(input.target);
    const includeFieldChecks = exportTargetEmitsFieldChecks(input.target);
    const tables = new Map(
        (input.diagram.tables ?? []).map((table) => [table.id, table])
    );

    for (const included of input.inclusion.tables) {
        if (included.completeness === 'complete') {
            continue;
        }

        const table = tables.get(included.tableId);

        if (!table) {
            continue;
        }

        if (retainsEveryOriginalField(table, included.fieldIds)) {
            continue;
        }

        if (
            tableHasRelevantChecks(
                table,
                includeTableChecks,
                includeFieldChecks
            )
        ) {
            return true;
        }
    }

    return false;
};
