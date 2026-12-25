import { ApiError, apiRequest } from './client';
import {
    decodeTrustedCheckAnalysis,
    CheckAnalysisDecodeError,
} from '@/lib/domain/check-analysis/decode-response';
import { preflightCheckAnalysisSnapshot } from '@/lib/domain/check-analysis/preflight';
import type { CheckAnalysisPreflightFailureReason } from '@/lib/domain/check-analysis/limits';
import type { CheckAnalysisSnapshot } from '@/lib/domain/check-analysis/types';
import type {
    CheckOccurrenceIdentity,
    TrustedCheckAnalysis,
} from '@/lib/domain/check-analysis/types';

export class CheckAnalysisPayloadTooLargeError extends Error {
    readonly code = 'payload_too_large' as const;

    constructor() {
        super('payload_too_large');
        this.name = 'CheckAnalysisPayloadTooLargeError';
    }
}

export class CheckAnalysisPreflightError extends Error {
    readonly reason: CheckAnalysisPreflightFailureReason;

    constructor(reason: CheckAnalysisPreflightFailureReason) {
        super(reason);
        this.name = 'CheckAnalysisPreflightError';
        this.reason = reason;
    }
}

export class CheckAnalysisResponseError extends Error {
    constructor(message = 'Check analysis response was not valid.') {
        super(message);
        this.name = 'CheckAnalysisResponseError';
    }
}

export type CheckAnalysisRequestFailure =
    | { readonly type: 'payload_too_large' }
    | { readonly type: 'preflight'; readonly reason: string }
    | { readonly type: 'decode' }
    | { readonly type: 'unauthenticated' }
    | { readonly type: 'forbidden' }
    | { readonly type: 'rate_limit' }
    | { readonly type: 'unexpected' };

const isRecord = (value: unknown): value is Record<string, unknown> =>
    typeof value === 'object' && value !== null;

const readErrorCode = (payload: unknown): string | null => {
    if (!isRecord(payload) || typeof payload.code !== 'string') {
        return null;
    }

    return payload.code;
};

export const mapCheckAnalysisRequestError = (
    error: unknown
): CheckAnalysisRequestFailure => {
    if (error instanceof CheckAnalysisPayloadTooLargeError) {
        return { type: 'payload_too_large' };
    }

    if (error instanceof CheckAnalysisPreflightError) {
        return { type: 'preflight', reason: error.reason };
    }

    if (error instanceof CheckAnalysisDecodeError) {
        return { type: 'decode' };
    }

    if (error instanceof CheckAnalysisResponseError) {
        return { type: 'decode' };
    }

    if (!(error instanceof ApiError)) {
        return { type: 'unexpected' };
    }

    if (error.status === 401) {
        return { type: 'unauthenticated' };
    }

    if (error.status === 403) {
        return { type: 'forbidden' };
    }

    if (error.status === 429) {
        return { type: 'rate_limit' };
    }

    if (
        error.status === 422 &&
        readErrorCode(error.payload) === 'payload_too_large'
    ) {
        return { type: 'payload_too_large' };
    }

    return { type: 'unexpected' };
};

/**
 * Posts a minimal CHECK snapshot to the diagram-scoped analyzer.
 * Does not retry, cache, or mutate the snapshot.
 */
export const analyzeDiagramChecks = async (
    diagramId: string | number,
    snapshot: CheckAnalysisSnapshot,
    identities: readonly CheckOccurrenceIdentity[],
    options: {
        readonly sourceFingerprintHex: string;
        readonly signal?: AbortSignal;
    }
): Promise<TrustedCheckAnalysis> => {
    const preflight = preflightCheckAnalysisSnapshot(snapshot);

    if (!preflight.ok) {
        if (preflight.reason === 'payload_too_large') {
            throw new CheckAnalysisPayloadTooLargeError();
        }

        throw new CheckAnalysisPreflightError(preflight.reason);
    }

    let payload: unknown;

    try {
        payload = await apiRequest<unknown>(
            `/diagrams/${encodeURIComponent(String(diagramId))}/checks/analyze`,
            {
                method: 'POST',
                data: snapshot,
                signal: options?.signal,
            }
        );
    } catch (error) {
        if (
            error instanceof ApiError &&
            error.status === 422 &&
            readErrorCode(error.payload) === 'payload_too_large'
        ) {
            throw new CheckAnalysisPayloadTooLargeError();
        }

        throw error;
    }

    try {
        return decodeTrustedCheckAnalysis(
            snapshot,
            identities,
            payload,
            options.sourceFingerprintHex
        );
    } catch (error) {
        if (error instanceof CheckAnalysisDecodeError) {
            throw error;
        }

        throw new CheckAnalysisResponseError();
    }
};
