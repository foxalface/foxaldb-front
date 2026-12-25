import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { analyzeDiagramChecks } from '@/lib/api/analyze-diagram-checks';
import { isCheckAnalysisSupportedDialect } from '@/lib/domain/check-analysis/supported-dialect';
import { buildCheckAnalysisSnapshot } from '@/lib/domain/check-analysis/snapshot';
import { preflightCheckAnalysisSnapshot } from '@/lib/domain/check-analysis/preflight';
import { checkAnalysisSourceFingerprintHex } from '@/lib/domain/check-analysis/source-identity';
import {
    exportHasPartialRelevantChecks,
    exportRequiresCheckAnalysis,
    exportTargetUsesCheckAnalysis,
} from '@/lib/domain/check-analysis/target-eligibility';
import type { TrustedCheckAnalysis } from '@/lib/domain/check-analysis/types';
import type { Diagram } from '@/lib/domain/diagram';
import type { FilterInclusion } from '@/lib/domain/filter-inclusion';
import type { ExportTargetId } from './export-target-id';
import {
    CHECK_ANALYSIS_TIMEOUT_MS,
    conservativeProjectionInput,
    generationTokenForAnalysis,
    trustedProjectionInput,
    type ExportCheckAnalysisFallbackCause,
    type ExportCheckAnalysisSessionView,
    type ExportCheckAnalysisStatus,
} from './export-check-analysis-session';

interface SettledCache {
    readonly identity: string;
    readonly fingerprint: string;
    readonly status: 'trusted' | 'conservative';
    readonly analysis: TrustedCheckAnalysis | null;
    readonly fallbackCause: ExportCheckAnalysisFallbackCause | null;
}

interface InFlightRequest {
    readonly identity: string;
    readonly fingerprint: string;
    readonly requestId: number;
    readonly controller: AbortController;
    timeoutId: ReturnType<typeof setTimeout> | null;
}

export interface UseExportCheckAnalysisParams {
    readonly wizardOpen: boolean;
    readonly diagram: Diagram;
    readonly onlineDiagramId: string | null;
    readonly isAuthenticated: boolean;
    readonly userId: number | null;
    readonly target: ExportTargetId | null;
    readonly filterActive: boolean;
    readonly exportBlocked: boolean;
    readonly inclusion: FilterInclusion | null;
}

const privacyIdentity = (params: UseExportCheckAnalysisParams): string =>
    [
        params.wizardOpen ? 'open' : 'closed',
        params.isAuthenticated ? 'auth' : 'guest',
        params.userId === null ? '' : String(params.userId),
        params.onlineDiagramId ?? '',
        params.diagram.id,
    ].join('|');

const errorName = (error: unknown): string | null =>
    error instanceof Error ? error.name : null;

const fallbackCauseForAnalysisError = (
    error: unknown
): ExportCheckAnalysisFallbackCause => {
    const name = errorName(error);

    if (
        name === 'CheckAnalysisDecodeError' ||
        name === 'CheckAnalysisResponseError'
    ) {
        return 'invalid_response';
    }

    if (
        name === 'CheckAnalysisPayloadTooLargeError' ||
        name === 'CheckAnalysisPreflightError'
    ) {
        return 'resource_limit';
    }

    return 'unavailable';
};

const canDispatchAnalysis = (params: UseExportCheckAnalysisParams): boolean =>
    params.wizardOpen &&
    params.isAuthenticated &&
    params.userId !== null &&
    params.onlineDiagramId !== null;

const requirementInput = (params: UseExportCheckAnalysisParams) => ({
    diagram: params.diagram,
    target: params.target ?? 'sql',
    filterActive: params.filterActive,
    exportBlocked: params.exportBlocked,
    inclusion: params.inclusion,
});

export const useExportCheckAnalysis = (
    params: UseExportCheckAnalysisParams
): ExportCheckAnalysisSessionView => {
    const identity = privacyIdentity(params);
    const fingerprint = useMemo(
        () =>
            params.wizardOpen
                ? checkAnalysisSourceFingerprintHex(params.diagram)
                : '',
        [params.diagram, params.wizardOpen]
    );

    const [cache, setCache] = useState<SettledCache | null>(null);
    const inFlightRef = useRef<InFlightRequest | null>(null);
    const requestSeqRef = useRef(0);
    const wizardOpenRef = useRef(params.wizardOpen);
    wizardOpenRef.current = params.wizardOpen;

    const cacheMatches =
        cache !== null &&
        cache.identity === identity &&
        cache.fingerprint === fingerprint;

    const abortInFlight = useCallback((): void => {
        const current = inFlightRef.current;

        if (!current) {
            return;
        }

        if (current.timeoutId !== null) {
            clearTimeout(current.timeoutId);
            current.timeoutId = null;
        }

        current.controller.abort();
        inFlightRef.current = null;
    }, []);

    useEffect(() => {
        if (!params.wizardOpen) {
            abortInFlight();
            setCache(null);
        }
    }, [abortInFlight, params.wizardOpen]);

    useEffect(() => {
        if (cache !== null && cache.identity !== identity) {
            abortInFlight();
            setCache(null);
        }
    }, [abortInFlight, cache, identity]);

    useEffect(() => {
        const inFlight = inFlightRef.current;

        if (
            inFlight !== null &&
            (inFlight.identity !== identity ||
                inFlight.fingerprint !== fingerprint)
        ) {
            abortInFlight();
        }
    }, [abortInFlight, fingerprint, identity]);

    const targetEligible =
        params.target !== null && exportTargetUsesCheckAnalysis(params.target);
    const partialRelevant =
        targetEligible &&
        exportHasPartialRelevantChecks(requirementInput(params));
    const analysisRequired =
        targetEligible && exportRequiresCheckAnalysis(requirementInput(params));
    const unsupportedPartial =
        partialRelevant &&
        !isCheckAnalysisSupportedDialect(params.diagram.databaseType);
    const dispatchAllowed = canDispatchAnalysis(params);

    useEffect(() => {
        if (!params.wizardOpen || !analysisRequired || !dispatchAllowed) {
            return;
        }

        if (cacheMatches) {
            return;
        }

        const inFlight = inFlightRef.current;

        if (
            inFlight !== null &&
            inFlight.identity === identity &&
            inFlight.fingerprint === fingerprint
        ) {
            return;
        }

        const { snapshot, identities } = buildCheckAnalysisSnapshot(
            params.diagram
        );
        const preflight = preflightCheckAnalysisSnapshot(snapshot);

        if (!preflight.ok) {
            setCache({
                identity,
                fingerprint,
                status: 'conservative',
                analysis: null,
                fallbackCause: 'resource_limit',
            });
            return;
        }

        const onlineDiagramId = params.onlineDiagramId;

        if (onlineDiagramId === null) {
            return;
        }

        const requestId = requestSeqRef.current + 1;
        requestSeqRef.current = requestId;
        const controller = new AbortController();
        const flight: InFlightRequest = {
            identity,
            fingerprint,
            requestId,
            controller,
            timeoutId: null,
        };
        inFlightRef.current = flight;

        flight.timeoutId = setTimeout(() => {
            if (inFlightRef.current?.requestId !== requestId) {
                return;
            }

            flight.timeoutId = null;
            controller.abort();
            inFlightRef.current = null;
            setCache({
                identity,
                fingerprint,
                status: 'conservative',
                analysis: null,
                fallbackCause: 'timeout',
            });
        }, CHECK_ANALYSIS_TIMEOUT_MS);

        void analyzeDiagramChecks(onlineDiagramId, snapshot, identities, {
            sourceFingerprintHex: fingerprint,
            signal: controller.signal,
        })
            .then((analysis) => {
                if (
                    inFlightRef.current?.requestId !== requestId ||
                    wizardOpenRef.current !== true
                ) {
                    return;
                }

                if (flight.timeoutId !== null) {
                    clearTimeout(flight.timeoutId);
                    flight.timeoutId = null;
                }

                inFlightRef.current = null;
                setCache({
                    identity,
                    fingerprint,
                    status: 'trusted',
                    analysis,
                    fallbackCause: null,
                });
            })
            .catch((error: unknown) => {
                if (inFlightRef.current?.requestId !== requestId) {
                    return;
                }

                if (controller.signal.aborted) {
                    return;
                }

                if (flight.timeoutId !== null) {
                    clearTimeout(flight.timeoutId);
                    flight.timeoutId = null;
                }

                inFlightRef.current = null;
                setCache({
                    identity,
                    fingerprint,
                    status: 'conservative',
                    analysis: null,
                    fallbackCause: fallbackCauseForAnalysisError(error),
                });
            });
    }, [
        analysisRequired,
        cacheMatches,
        dispatchAllowed,
        fingerprint,
        identity,
        params.diagram,
        params.onlineDiagramId,
        params.wizardOpen,
    ]);

    let status: ExportCheckAnalysisStatus = 'not_required';
    let fallbackCause: ExportCheckAnalysisFallbackCause | null = null;

    if (!params.wizardOpen) {
        status = 'not_required';
    } else if (unsupportedPartial) {
        status = 'conservative';
        fallbackCause = 'unsupported_dialect';
    } else if (
        analysisRequired &&
        cacheMatches &&
        cache?.status === 'trusted' &&
        cache.analysis !== null
    ) {
        status = 'trusted';
    } else if (
        analysisRequired &&
        cacheMatches &&
        cache?.status === 'conservative'
    ) {
        status = 'conservative';
        fallbackCause = cache.fallbackCause;
    } else if (analysisRequired && dispatchAllowed) {
        status = 'pending';
    } else if (analysisRequired) {
        status = 'conservative';
        fallbackCause = 'local_policy';
    }

    const pending = status === 'pending';
    const generationToken = generationTokenForAnalysis(
        status,
        fingerprint,
        fallbackCause
    );
    const trustedAnalysis =
        status === 'trusted' && cacheMatches ? cache?.analysis : null;

    const stableProjectionInput = useMemo(() => {
        if (status === 'not_required') {
            return undefined;
        }

        if (status === 'trusted' && trustedAnalysis !== null) {
            return trustedProjectionInput(trustedAnalysis);
        }

        if (fallbackCause === 'unsupported_dialect') {
            return conservativeProjectionInput('unsupported_dialect');
        }

        if (fallbackCause === 'resource_limit') {
            return conservativeProjectionInput('resource_limit');
        }

        return conservativeProjectionInput('analysis_unavailable');
    }, [fallbackCause, status, trustedAnalysis]);

    return useMemo(
        () => ({
            status,
            pending,
            projectionInput: stableProjectionInput,
            generationToken,
            fallbackCause,
            omissionsSettled: !pending,
            settledOmissions: null,
        }),
        [fallbackCause, generationToken, pending, stableProjectionInput, status]
    );
};
