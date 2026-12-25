import { validateCheckConstraint } from '@/lib/check-constraints/check-constraints-validator';
import type { ExportTargetId } from '@/dialogs/export-wizard/export-target-id';
import type { DBTable } from '../db-table';
import type { Diagram } from '../diagram';
import {
    createTableOccurrenceIdAllocator,
    listFieldCheckOccurrences,
    listTableCheckOccurrences,
} from './snapshot';
import {
    exportTargetEmitsFieldChecks,
    exportTargetEmitsTableChecks,
} from './target-eligibility';
import {
    checkOccurrenceKey,
    type CheckOccurrenceScope,
    type CheckOmissionReason,
    type CheckProjectionOmission,
} from './types';

export type ExportCheckOmissionSummaryBucket =
    | 'excluded_field'
    | 'unverified'
    | 'invalid_expression'
    | 'unsupported_dialect'
    | 'analysis_unavailable'
    | 'resource_limit';

export interface ExportCheckOmissionDetail {
    readonly detailId: string;
    readonly tableId: string;
    readonly occurrenceId: string;
    readonly scope: CheckOccurrenceScope;
    readonly qualifiedTableName: string;
    readonly fieldId?: string;
    readonly fieldName?: string;
    readonly heading: string;
    readonly expression: string;
    readonly reason: CheckOmissionReason;
    readonly missingFieldNames: readonly string[];
}

export interface ExportCheckOmissionPresentation {
    readonly details: readonly ExportCheckOmissionDetail[];
    readonly totalCount: number;
    readonly summaryBuckets: Readonly<
        Partial<Record<ExportCheckOmissionSummaryBucket, number>>
    >;
}

export interface BuildExportCheckOmissionPresentationInput {
    readonly target: ExportTargetId;
    readonly sourceDiagram: Diagram;
    readonly structuralExportDiagram: Diagram | null;
    readonly omissions: readonly CheckProjectionOmission[];
}

export const qualifiedTableDisplayName = (table: DBTable): string => {
    const schema = table.schema?.trim();

    if (schema) {
        return `${schema}.${table.name}`;
    }

    return table.name;
};

const tableById = (diagram: Diagram): ReadonlyMap<string, DBTable> =>
    new Map((diagram.tables ?? []).map((table) => [table.id, table]));

const summaryBucketForReason = (
    reason: CheckOmissionReason
): ExportCheckOmissionSummaryBucket => {
    switch (reason) {
        case 'referenced_field_excluded':
            return 'excluded_field';
        case 'invalid_expression':
            return 'invalid_expression';
        case 'unsupported_dialect':
            return 'unsupported_dialect';
        case 'resource_limit':
            return 'resource_limit';
        case 'analysis_unavailable':
            return 'analysis_unavailable';
        case 'unresolved_dependency':
        case 'missing_analysis':
            return 'unverified';
        default: {
            const exhaustive: never = reason;
            return exhaustive;
        }
    }
};

const resolveOccurrenceExpression = (
    table: DBTable,
    omission: CheckProjectionOmission
): string | null => {
    const allocate = createTableOccurrenceIdAllocator();

    if (omission.scope === 'table') {
        const match = listTableCheckOccurrences(table, allocate).find(
            (entry) => entry.occurrenceId === omission.occurrenceId
        );

        return match?.expression ?? null;
    }

    const match = listFieldCheckOccurrences(table, allocate).find(
        (entry) => entry.occurrenceId === omission.occurrenceId
    );

    return match?.expression ?? null;
};

const isDbmlEligibleTableCheck = (
    table: DBTable,
    expression: string
): boolean =>
    !table.isView &&
    expression.trim().length > 0 &&
    validateCheckConstraint(expression);

const collectRailsKeptExpressions = (table: DBTable): ReadonlySet<string> => {
    const seen = new Set<string>();

    for (const constraint of table.checkConstraints ?? []) {
        const expression = constraint.expression?.trim();

        if (expression) {
            seen.add(expression);
        }
    }

    for (const field of table.fields) {
        if (typeof field.check !== 'string') {
            continue;
        }

        const expression = field.check.trim();

        if (expression && !seen.has(expression)) {
            seen.add(expression);
        }
    }

    return seen;
};

const railsTableCheckExpressions = (table: DBTable): ReadonlySet<string> => {
    const expressions = new Set<string>();

    for (const constraint of table.checkConstraints ?? []) {
        const expression = constraint.expression?.trim();

        if (expression) {
            expressions.add(expression);
        }
    }

    return expressions;
};

const railsDuplicateSuppressed = (
    target: ExportTargetId,
    omission: CheckProjectionOmission,
    expression: string,
    sourceTable: DBTable,
    projectedTable: DBTable | undefined
): boolean => {
    if (target !== 'rails' || omission.scope !== 'field') {
        return false;
    }

    const trimmed = expression.trim();

    if (railsTableCheckExpressions(sourceTable).has(trimmed)) {
        return true;
    }

    if (!projectedTable) {
        return false;
    }

    return collectRailsKeptExpressions(projectedTable).has(trimmed);
};

const scopeEligibleForTarget = (
    target: ExportTargetId,
    scope: CheckOccurrenceScope
): boolean => {
    if (scope === 'table') {
        return exportTargetEmitsTableChecks(target);
    }

    return exportTargetEmitsFieldChecks(target);
};

const resolveMissingFieldNames = (
    table: DBTable,
    omission: CheckProjectionOmission
): readonly string[] => {
    if (
        omission.reason !== 'referenced_field_excluded' ||
        omission.missingFieldIds === undefined ||
        omission.missingFieldIds.length === 0
    ) {
        return [];
    }

    return omission.missingFieldIds
        .map(
            (fieldId) =>
                table.fields.find((field) => field.id === fieldId)?.name
        )
        .filter((name): name is string => typeof name === 'string');
};

const buildHeading = (
    qualifiedTableName: string,
    scope: CheckOccurrenceScope,
    fieldName?: string
): string => {
    if (scope === 'field' && fieldName) {
        return `${qualifiedTableName}.${fieldName}`;
    }

    return qualifiedTableName;
};

/**
 * Converts settled structural projection omissions into target-relevant warning details.
 */
export const buildExportCheckOmissionPresentation = (
    input: BuildExportCheckOmissionPresentationInput
): ExportCheckOmissionPresentation | null => {
    if (input.omissions.length === 0) {
        return null;
    }

    const sourceTables = tableById(input.sourceDiagram);
    const projectedTables =
        input.structuralExportDiagram === null
            ? null
            : tableById(input.structuralExportDiagram);
    const details: ExportCheckOmissionDetail[] = [];
    const summaryBuckets: Partial<
        Record<ExportCheckOmissionSummaryBucket, number>
    > = {};

    for (const omission of input.omissions) {
        if (!scopeEligibleForTarget(input.target, omission.scope)) {
            continue;
        }

        const table = sourceTables.get(omission.tableId);

        if (!table) {
            continue;
        }

        const expression = resolveOccurrenceExpression(table, omission);

        if (expression === null) {
            continue;
        }

        if (
            input.target === 'dbml' &&
            omission.scope === 'table' &&
            !isDbmlEligibleTableCheck(table, expression)
        ) {
            continue;
        }

        if (
            railsDuplicateSuppressed(
                input.target,
                omission,
                expression,
                table,
                projectedTables?.get(omission.tableId)
            )
        ) {
            continue;
        }

        const fieldName =
            omission.scope === 'field' && omission.fieldId
                ? table.fields.find((field) => field.id === omission.fieldId)
                      ?.name
                : undefined;
        const qualifiedTableName = qualifiedTableDisplayName(table);
        const bucket = summaryBucketForReason(omission.reason);

        summaryBuckets[bucket] = (summaryBuckets[bucket] ?? 0) + 1;

        details.push({
            detailId: checkOccurrenceKey({
                tableId: omission.tableId,
                occurrenceId: omission.occurrenceId,
                scope: omission.scope,
                fieldId: omission.fieldId,
            }),
            tableId: omission.tableId,
            occurrenceId: omission.occurrenceId,
            scope: omission.scope,
            qualifiedTableName,
            fieldId: omission.fieldId,
            fieldName,
            heading: buildHeading(
                qualifiedTableName,
                omission.scope,
                fieldName
            ),
            expression,
            reason: omission.reason,
            missingFieldNames: resolveMissingFieldNames(table, omission),
        });
    }

    if (details.length === 0) {
        return null;
    }

    return {
        details,
        totalCount: details.length,
        summaryBuckets,
    };
};
