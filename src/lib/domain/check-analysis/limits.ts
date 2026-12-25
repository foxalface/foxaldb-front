/** Mirrors backend `DiagramCheckAnalysisLimits` and analyzer caps. */
export const CHECK_ANALYSIS_MAX_PAYLOAD_BYTES = 2_097_152;

export const CHECK_ANALYSIS_MAX_TABLES = 500;

export const CHECK_ANALYSIS_MAX_FIELDS_PER_TABLE = 1_000;

export const CHECK_ANALYSIS_MAX_CHECKS_PER_TABLE = 500;

export const CHECK_ANALYSIS_MAX_TOTAL_CHECKS = 10_000;

export const CHECK_ANALYSIS_MAX_EXPRESSION_BYTES = 8_192;

export type CheckAnalysisPreflightFailureReason =
    | 'payload_too_large'
    | 'too_many_tables'
    | 'too_many_fields_per_table'
    | 'too_many_checks_per_table'
    | 'too_many_checks_total'
    | 'expression_too_long';

export type CheckAnalysisPreflightResult =
    | { readonly ok: true; readonly requestBytes: number }
    | {
          readonly ok: false;
          readonly reason: CheckAnalysisPreflightFailureReason;
          readonly requestBytes: number;
      };
