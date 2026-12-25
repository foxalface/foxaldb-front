import type { DBTable } from '../db-table';
import { indexesForIncludedFields } from '../filter-inclusion';
import {
    createTableOccurrenceIdAllocator,
    listFieldCheckOccurrences,
    listTableCheckOccurrences,
} from './snapshot';
import {
    checkOccurrenceKey,
    type CheckAnalysisProjectionInput,
    type CheckOmissionReason,
    type CheckProjectionOmission,
    type CheckOccurrenceIdentity,
} from './types';

export const retainsEveryOriginalField = (
    table: DBTable,
    fieldIds: ReadonlySet<string>
): boolean =>
    table.fields.length > 0 &&
    table.fields.length === fieldIds.size &&
    table.fields.every((field) => fieldIds.has(field.id));

const identityForOccurrence = (
    tableId: string,
    scope: 'table' | 'field',
    occurrenceId: string,
    fieldId?: string
): CheckOccurrenceIdentity => ({
    tableId,
    occurrenceId,
    scope,
    fieldId,
});

const omissionForUnavailable = (
    reason: CheckOmissionReason
): CheckOmissionReason => reason;

const unresolvedOmissionReason = (reason: string): CheckOmissionReason => {
    if (reason === 'unsupported_dialect') {
        return 'unsupported_dialect';
    }

    if (reason === 'resource_limit') {
        return 'resource_limit';
    }

    return 'unresolved_dependency';
};

export interface ProjectTableCheckPolicyResult {
    readonly table: DBTable;
    readonly omissions: readonly CheckProjectionOmission[];
}

/**
 * Projects one table with optional trusted CHECK analysis on partial exports.
 * Complete tables and minimal tables retaining every original field keep CHECKs unchanged.
 */
export const projectTableWithCheckPolicy = (
    table: DBTable,
    fieldIds: ReadonlySet<string>,
    completeness: 'complete' | 'minimal',
    checkAnalysis: CheckAnalysisProjectionInput
): ProjectTableCheckPolicyResult => {
    const omissions: CheckProjectionOmission[] = [];
    const fields = table.fields.filter((field) => fieldIds.has(field.id));
    const indexes = indexesForIncludedFields(table.indexes, fieldIds);
    const treatChecksAsComplete =
        completeness === 'complete' ||
        retainsEveryOriginalField(table, fieldIds);

    if (treatChecksAsComplete) {
        return {
            table: {
                ...table,
                fields,
                indexes,
                checkConstraints: table.checkConstraints,
            },
            omissions,
        };
    }

    const decide = (
        identity: CheckOccurrenceIdentity
    ): {
        keep: boolean;
        reason?: CheckOmissionReason;
        missingFieldIds?: readonly string[];
    } => {
        const key = checkOccurrenceKey(identity);

        if (checkAnalysis.mode === 'conservative-unavailable') {
            return {
                keep: false,
                reason: omissionForUnavailable(checkAnalysis.reason),
            };
        }

        const result = checkAnalysis.analysis.results.get(key);

        if (!result) {
            return { keep: false, reason: 'missing_analysis' };
        }

        if (result.status === 'invalid') {
            return { keep: false, reason: 'invalid_expression' };
        }

        if (result.status === 'unresolved') {
            return {
                keep: false,
                reason: unresolvedOmissionReason(result.reason),
            };
        }

        if (result.constant) {
            return { keep: true };
        }

        const missingDependency = result.fieldIds.some(
            (fieldId) => !fieldIds.has(fieldId)
        );

        if (missingDependency) {
            return {
                keep: false,
                reason: 'referenced_field_excluded',
                missingFieldIds: result.fieldIds.filter(
                    (fieldId) => !fieldIds.has(fieldId)
                ),
            };
        }

        return { keep: true };
    };

    const allocate = createTableOccurrenceIdAllocator();
    const tableOccurrences = listTableCheckOccurrences(table, allocate);
    const keptTableChecks = (table.checkConstraints ?? []).filter(
        (_, index) => {
            const occurrence = tableOccurrences.find(
                (entry) => entry.constraintIndex === index
            );

            if (!occurrence) {
                return false;
            }

            const identity = identityForOccurrence(
                table.id,
                'table',
                occurrence.occurrenceId
            );
            const decision = decide(identity);

            if (!decision.keep) {
                omissions.push({
                    tableId: table.id,
                    occurrenceId: occurrence.occurrenceId,
                    scope: 'table',
                    reason: decision.reason ?? 'analysis_unavailable',
                    ...(decision.missingFieldIds !== undefined
                        ? { missingFieldIds: decision.missingFieldIds }
                        : {}),
                });

                return false;
            }

            return true;
        }
    );

    const fieldOccurrences = listFieldCheckOccurrences(table, allocate);
    const projectedFields = fields.map((field) => {
        const occurrence = fieldOccurrences.find(
            (entry) => entry.fieldId === field.id
        );

        if (
            occurrence === undefined ||
            typeof field.check !== 'string' ||
            field.check === ''
        ) {
            return field;
        }

        const identity = identityForOccurrence(
            table.id,
            'field',
            occurrence.occurrenceId,
            field.id
        );
        const decision = decide(identity);

        if (decision.keep) {
            return field;
        }

        omissions.push({
            tableId: table.id,
            occurrenceId: occurrence.occurrenceId,
            scope: 'field',
            fieldId: field.id,
            reason: decision.reason ?? 'analysis_unavailable',
            ...(decision.missingFieldIds !== undefined
                ? { missingFieldIds: decision.missingFieldIds }
                : {}),
        });

        return { ...field, check: null };
    });

    return {
        table: {
            ...table,
            fields: projectedFields,
            indexes,
            checkConstraints:
                keptTableChecks.length > 0 ? keptTableChecks : undefined,
        },
        omissions,
    };
};
