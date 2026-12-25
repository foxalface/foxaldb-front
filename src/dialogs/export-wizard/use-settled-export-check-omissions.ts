import { useMemo } from 'react';
import { buildExportCheckOmissionPresentation } from '@/lib/domain/check-analysis/export-check-omission-presentation';
import type { CheckProjectionOmission } from '@/lib/domain/check-analysis/types';
import type { Diagram } from '@/lib/domain/diagram';
import type { ExportCheckAnalysisSessionView } from './export-check-analysis-session';
import type { ExportFilterProjectionResult } from './export-filter-selection';
import type { ExportTargetId } from './export-target-id';

export interface UseSettledExportCheckOmissionsParams {
    readonly target: ExportTargetId | null;
    readonly sourceDiagram: Diagram;
    readonly projectionResult: ExportFilterProjectionResult;
    readonly checkAnalysis: ExportCheckAnalysisSessionView;
    readonly checkAnalysisGenerationToken: string;
}

export interface SettledExportCheckOmissionsState {
    readonly omissions: readonly CheckProjectionOmission[];
    readonly presentation: NonNullable<
        ReturnType<typeof buildExportCheckOmissionPresentation>
    >;
}

export const useSettledExportCheckOmissions = (
    params: UseSettledExportCheckOmissionsParams
): SettledExportCheckOmissionsState | null => {
    const {
        target,
        sourceDiagram,
        projectionResult,
        checkAnalysis,
        checkAnalysisGenerationToken,
    } = params;

    return useMemo(() => {
        if (target === null) {
            return null;
        }

        if (
            !checkAnalysis.omissionsSettled ||
            checkAnalysis.pending ||
            checkAnalysisGenerationToken !== checkAnalysis.generationToken
        ) {
            return null;
        }

        if (
            !projectionResult.filterActive ||
            projectionResult.exportBlocked ||
            projectionResult.projection.status !== 'ready'
        ) {
            return null;
        }

        const omissions = projectionResult.projection.checkOmissions ?? [];

        if (omissions.length === 0) {
            return null;
        }

        const presentation = buildExportCheckOmissionPresentation({
            target,
            sourceDiagram,
            structuralExportDiagram: projectionResult.structuralExportDiagram,
            omissions,
        });

        if (presentation === null) {
            return null;
        }

        return { omissions, presentation };
    }, [
        checkAnalysis.generationToken,
        checkAnalysis.omissionsSettled,
        checkAnalysis.pending,
        checkAnalysisGenerationToken,
        projectionResult.exportBlocked,
        projectionResult.filterActive,
        projectionResult.projection,
        projectionResult.structuralExportDiagram,
        sourceDiagram,
        target,
    ]);
};
