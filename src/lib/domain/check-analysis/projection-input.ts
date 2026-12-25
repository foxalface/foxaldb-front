import type { Diagram } from '../diagram';
import { trustedAnalysisMatchesDiagram } from './source-identity';
import type { CheckAnalysisProjectionInput } from './types';

const CONSERVATIVE_UNAVAILABLE: CheckAnalysisProjectionInput = {
    mode: 'conservative-unavailable',
    reason: 'analysis_unavailable',
};

/**
 * Resolves CHECK projection input for a constrained export.
 * Missing, stale, or fingerprint-mismatched trusted analysis becomes conservative omission.
 */
export const resolveCheckAnalysisForProjection = (
    diagram: Diagram,
    checkAnalysis?: CheckAnalysisProjectionInput
): CheckAnalysisProjectionInput => {
    if (checkAnalysis?.mode === 'trusted') {
        if (trustedAnalysisMatchesDiagram(diagram, checkAnalysis.analysis)) {
            return checkAnalysis;
        }

        return CONSERVATIVE_UNAVAILABLE;
    }

    if (checkAnalysis?.mode === 'conservative-unavailable') {
        return checkAnalysis;
    }

    return CONSERVATIVE_UNAVAILABLE;
};
