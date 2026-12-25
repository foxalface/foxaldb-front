import type { Diagram } from '../diagram';
import { checkAnalysisFingerprintHex } from './fingerprint';
import type { TrustedCheckAnalysis } from './types';

/** Analysis-relevant identity for the whole source diagram (one hash per projection). */
export const checkAnalysisSourceFingerprintHex = (diagram: Diagram): string =>
    checkAnalysisFingerprintHex(diagram);

export const trustedAnalysisMatchesDiagram = (
    diagram: Diagram,
    analysis: TrustedCheckAnalysis
): boolean =>
    analysis.sourceFingerprintHex ===
    checkAnalysisSourceFingerprintHex(diagram);
