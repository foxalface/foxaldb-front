import type { DatabaseType } from '../database-type';

export type CheckOccurrenceScope = 'table' | 'field';

/** Request-local correlation identity for one CHECK occurrence. */
export interface CheckOccurrenceIdentity {
    readonly tableId: string;
    readonly occurrenceId: string;
    readonly scope: CheckOccurrenceScope;
    readonly fieldId?: string;
}

export interface CheckAnalysisSnapshotField {
    readonly id: string;
    readonly name: string;
}

export interface CheckAnalysisSnapshotCheck {
    readonly id: string;
    readonly scope: CheckOccurrenceScope;
    readonly expression: string;
    readonly fieldId?: string;
}

export interface CheckAnalysisSnapshotTable {
    readonly id: string;
    readonly name: string;
    readonly schema?: string | null;
    readonly fields: readonly CheckAnalysisSnapshotField[];
    readonly checks: readonly CheckAnalysisSnapshotCheck[];
}

export interface CheckAnalysisSnapshot {
    readonly databaseType: DatabaseType;
    readonly tables: readonly CheckAnalysisSnapshotTable[];
}

export interface CheckAnalysisSnapshotBuildResult {
    readonly snapshot: CheckAnalysisSnapshot;
    readonly identities: readonly CheckOccurrenceIdentity[];
}

export type CheckAnalysisStatus = 'resolved' | 'unresolved' | 'invalid';

export type CheckAnalysisReason =
    | 'ok'
    | 'syntax_extracted'
    | 'empty_expression'
    | 'unsupported_dialect'
    | 'ambiguous_quoting'
    | 'unsupported_syntax'
    | 'incomplete_parse'
    | 'parser_limitation'
    | 'parser_failure'
    | 'multiple_statements'
    | 'trailing_alias'
    | 'resource_limit'
    | 'unknown_column'
    | 'wrong_qualifier'
    | 'ambiguous_column'
    | 'unproven_constant';

export interface CheckAnalysisApiResult {
    readonly tableId: string;
    readonly id: string;
    readonly scope: CheckOccurrenceScope;
    readonly fieldId?: string;
    readonly status: CheckAnalysisStatus;
    readonly reason: string;
    readonly constant: boolean;
    readonly fieldIds?: readonly string[];
}

export interface CheckAnalysisApiResponse {
    readonly databaseType: DatabaseType;
    readonly results: readonly CheckAnalysisApiResult[];
}

export interface TrustedCheckAnalysisResult {
    readonly identity: CheckOccurrenceIdentity;
    readonly status: CheckAnalysisStatus;
    readonly reason: CheckAnalysisReason | string;
    readonly constant: boolean;
    readonly fieldIds: readonly string[];
}

export interface TrustedCheckAnalysis {
    readonly databaseType: DatabaseType;
    /** Must match `checkAnalysisSourceFingerprintHex` for the diagram being projected. */
    readonly sourceFingerprintHex: string;
    readonly results: ReadonlyMap<string, TrustedCheckAnalysisResult>;
}

export type CheckOmissionReason =
    | 'referenced_field_excluded'
    | 'unresolved_dependency'
    | 'invalid_expression'
    | 'unsupported_dialect'
    | 'analysis_unavailable'
    | 'resource_limit'
    | 'missing_analysis';

export interface CheckProjectionOmission {
    readonly tableId: string;
    readonly occurrenceId: string;
    readonly scope: CheckOccurrenceScope;
    readonly fieldId?: string;
    readonly reason: CheckOmissionReason;
    /** Proven by trusted analysis when `reason` is `referenced_field_excluded`. */
    readonly missingFieldIds?: readonly string[];
}

export type CheckAnalysisProjectionInput =
    | { readonly mode: 'trusted'; readonly analysis: TrustedCheckAnalysis }
    | {
          readonly mode: 'conservative-unavailable';
          readonly reason: CheckOmissionReason;
      };

export interface StructuralExportProjectionOptions {
    readonly rejectMissingReferences?: boolean;
    readonly checkAnalysis?: CheckAnalysisProjectionInput;
}

export const checkOccurrenceKey = (identity: CheckOccurrenceIdentity): string =>
    [
        identity.tableId,
        identity.scope,
        identity.occurrenceId,
        identity.fieldId ?? '',
    ].join('\u001f');
