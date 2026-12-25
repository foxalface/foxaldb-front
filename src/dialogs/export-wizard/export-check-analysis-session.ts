import type { ExportTargetId } from './export-target-id';
import { ExportWizardStep } from './export-wizard-step';
import type { CheckOmissionReason } from '@/lib/domain/check-analysis/types';
import type { CheckAnalysisProjectionInput } from '@/lib/domain/check-analysis/types';
import type { CheckProjectionOmission } from '@/lib/domain/check-analysis/types';
import type { TrustedCheckAnalysis } from '@/lib/domain/check-analysis/types';

export const CHECK_ANALYSIS_TIMEOUT_MS = 8000;

export type ExportCheckAnalysisFallbackCause =
    | 'local_policy'
    | 'unsupported_dialect'
    | 'resource_limit'
    | 'unavailable'
    | 'timeout'
    | 'invalid_response';

export type ExportCheckAnalysisStatus =
    | 'not_required'
    | 'pending'
    | 'trusted'
    | 'conservative';

export interface ExportCheckAnalysisSessionView {
    readonly status: ExportCheckAnalysisStatus;
    readonly pending: boolean;
    readonly projectionInput: CheckAnalysisProjectionInput | undefined;
    readonly generationToken: string;
    readonly fallbackCause: ExportCheckAnalysisFallbackCause | null;
    readonly omissionsSettled: boolean;
    readonly settledOmissions: readonly CheckProjectionOmission[] | null;
}

export const exportWizardStepToCheckAnalysisTarget = (
    step: ExportWizardStep
): ExportTargetId | null => {
    switch (step) {
        case ExportWizardStep.SQL_TARGET:
        case ExportWizardStep.SQL_PREVIEW:
            return 'sql';
        case ExportWizardStep.DBML_PREVIEW:
            return 'dbml';
        case ExportWizardStep.JSON_DOWNLOAD:
            return 'diagram_json';
        case ExportWizardStep.RAILS_RESULT:
            return 'rails';
        default:
            return null;
    }
};

export const conservativeProjectionInput = (
    reason: CheckOmissionReason
): CheckAnalysisProjectionInput => ({
    mode: 'conservative-unavailable',
    reason,
});

export const trustedProjectionInput = (
    analysis: TrustedCheckAnalysis
): CheckAnalysisProjectionInput => ({
    mode: 'trusted',
    analysis,
});

export const generationTokenForAnalysis = (
    status: ExportCheckAnalysisStatus,
    fingerprint: string,
    fallbackCause: ExportCheckAnalysisFallbackCause | null
): string => {
    if (status === 'not_required') {
        return 'idle';
    }

    if (status === 'pending') {
        return 'pending';
    }

    if (status === 'trusted') {
        return `trusted:${fingerprint}`;
    }

    return `conservative:${fallbackCause ?? 'unavailable'}:${fingerprint}`;
};
