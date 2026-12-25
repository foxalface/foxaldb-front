import type { CheckAnalysisSnapshot } from './types';
import {
    CHECK_ANALYSIS_MAX_CHECKS_PER_TABLE,
    CHECK_ANALYSIS_MAX_EXPRESSION_BYTES,
    CHECK_ANALYSIS_MAX_FIELDS_PER_TABLE,
    CHECK_ANALYSIS_MAX_PAYLOAD_BYTES,
    CHECK_ANALYSIS_MAX_TABLES,
    CHECK_ANALYSIS_MAX_TOTAL_CHECKS,
    type CheckAnalysisPreflightResult,
} from './limits';

export const checkAnalysisRequestBytes = (
    snapshot: CheckAnalysisSnapshot
): number => new TextEncoder().encode(JSON.stringify(snapshot)).length;

export const preflightCheckAnalysisSnapshot = (
    snapshot: CheckAnalysisSnapshot
): CheckAnalysisPreflightResult => {
    const requestBytes = checkAnalysisRequestBytes(snapshot);

    if (requestBytes > CHECK_ANALYSIS_MAX_PAYLOAD_BYTES) {
        return { ok: false, reason: 'payload_too_large', requestBytes };
    }

    if (snapshot.tables.length > CHECK_ANALYSIS_MAX_TABLES) {
        return { ok: false, reason: 'too_many_tables', requestBytes };
    }

    let totalChecks = 0;

    for (const table of snapshot.tables) {
        if (table.fields.length > CHECK_ANALYSIS_MAX_FIELDS_PER_TABLE) {
            return {
                ok: false,
                reason: 'too_many_fields_per_table',
                requestBytes,
            };
        }

        if (table.checks.length > CHECK_ANALYSIS_MAX_CHECKS_PER_TABLE) {
            return {
                ok: false,
                reason: 'too_many_checks_per_table',
                requestBytes,
            };
        }

        totalChecks += table.checks.length;

        for (const check of table.checks) {
            const bytes = new TextEncoder().encode(check.expression).length;

            if (bytes > CHECK_ANALYSIS_MAX_EXPRESSION_BYTES) {
                return {
                    ok: false,
                    reason: 'expression_too_long',
                    requestBytes,
                };
            }
        }
    }

    if (totalChecks > CHECK_ANALYSIS_MAX_TOTAL_CHECKS) {
        return { ok: false, reason: 'too_many_checks_total', requestBytes };
    }

    return { ok: true, requestBytes };
};
