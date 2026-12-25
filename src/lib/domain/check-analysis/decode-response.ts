import { DatabaseType } from '../database-type';
import type { CheckAnalysisSnapshot } from './types';
import {
    checkOccurrenceKey,
    type CheckAnalysisApiResponse,
    type CheckAnalysisStatus,
    type CheckOccurrenceIdentity,
    type CheckOccurrenceScope,
    type TrustedCheckAnalysis,
    type TrustedCheckAnalysisResult,
} from './types';

export class CheckAnalysisDecodeError extends Error {
    constructor(message = 'Check analysis response was not valid.') {
        super(message);
        this.name = 'CheckAnalysisDecodeError';
    }
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
    typeof value === 'object' && value !== null;

const isScope = (value: unknown): value is CheckOccurrenceScope =>
    value === 'table' || value === 'field';

const isStatus = (value: unknown): value is CheckAnalysisStatus =>
    value === 'resolved' || value === 'unresolved' || value === 'invalid';

const isDatabaseType = (value: unknown): value is DatabaseType =>
    typeof value === 'string' &&
    (Object.values(DatabaseType) as string[]).includes(value);

const parseApiResult = (
    value: unknown
): CheckAnalysisApiResponse['results'][number] | null => {
    if (!isRecord(value)) {
        return null;
    }

    if (
        typeof value.tableId !== 'string' ||
        typeof value.id !== 'string' ||
        !isScope(value.scope) ||
        !isStatus(value.status) ||
        typeof value.reason !== 'string' ||
        typeof value.constant !== 'boolean'
    ) {
        return null;
    }

    if (value.scope === 'field' && typeof value.fieldId !== 'string') {
        return null;
    }

    if (value.scope === 'table' && value.fieldId !== undefined) {
        return null;
    }

    if (value.constant && value.status !== 'resolved') {
        return null;
    }

    if (value.fieldIds !== undefined) {
        if (!Array.isArray(value.fieldIds)) {
            return null;
        }

        for (const fieldId of value.fieldIds) {
            if (typeof fieldId !== 'string') {
                return null;
            }
        }
    }

    if (value.status !== 'resolved' && value.fieldIds !== undefined) {
        return null;
    }

    const fieldId =
        value.scope === 'field' && typeof value.fieldId === 'string'
            ? value.fieldId
            : undefined;

    return {
        tableId: value.tableId,
        id: value.id,
        scope: value.scope,
        fieldId,
        status: value.status,
        reason: value.reason,
        constant: value.constant,
        fieldIds: value.fieldIds,
    };
};

const tableFieldIds = (
    snapshot: CheckAnalysisSnapshot,
    tableId: string
): ReadonlySet<string> | null => {
    const table = snapshot.tables.find((entry) => entry.id === tableId);

    if (!table) {
        return null;
    }

    return new Set(table.fields.map((field) => field.id));
};

/**
 * Validates and correlates an API response with the submitted snapshot.
 *
 * Correlation policy: any missing, duplicate, unexpected, or field-membership
 * violation rejects the **entire** batch. Callers must treat decode failures
 * as analysis unavailable and omit CHECK dependencies conservatively.
 */
export const decodeTrustedCheckAnalysis = (
    snapshot: CheckAnalysisSnapshot,
    expectedIdentities: readonly CheckOccurrenceIdentity[],
    payload: unknown,
    sourceFingerprintHex: string
): TrustedCheckAnalysis => {
    if (!isRecord(payload) || !isDatabaseType(payload.databaseType)) {
        throw new CheckAnalysisDecodeError();
    }

    if (payload.databaseType !== snapshot.databaseType) {
        throw new CheckAnalysisDecodeError('databaseType mismatch');
    }

    if (!Array.isArray(payload.results)) {
        throw new CheckAnalysisDecodeError();
    }

    const parsedResults = payload.results.map(parseApiResult);

    if (parsedResults.some((entry) => entry === null)) {
        throw new CheckAnalysisDecodeError();
    }

    const results = parsedResults as CheckAnalysisApiResponse['results'];

    const expectedKeys = new Set(
        expectedIdentities.map((identity) => checkOccurrenceKey(identity))
    );
    const seenKeys = new Set<string>();
    const trusted = new Map<string, TrustedCheckAnalysisResult>();

    for (const result of results) {
        const identity: CheckOccurrenceIdentity = {
            tableId: result.tableId,
            occurrenceId: result.id,
            scope: result.scope,
            fieldId: result.fieldId,
        };
        const key = checkOccurrenceKey(identity);

        if (!expectedKeys.has(key)) {
            throw new CheckAnalysisDecodeError('unexpected result');
        }

        if (seenKeys.has(key)) {
            throw new CheckAnalysisDecodeError('duplicate result');
        }

        seenKeys.add(key);

        const allowedFields = tableFieldIds(snapshot, result.tableId);

        if (allowedFields === null) {
            throw new CheckAnalysisDecodeError('unknown table');
        }

        if (result.status === 'resolved') {
            if (result.constant) {
                if (result.reason !== 'ok') {
                    throw new CheckAnalysisDecodeError('invalid constant');
                }

                if (!Array.isArray(result.fieldIds)) {
                    throw new CheckAnalysisDecodeError('invalid constant');
                }

                if (result.fieldIds.length > 0) {
                    throw new CheckAnalysisDecodeError('invalid constant');
                }

                trusted.set(key, {
                    identity,
                    status: result.status,
                    reason: result.reason,
                    constant: true,
                    fieldIds: [],
                });

                continue;
            }

            if (
                !Array.isArray(result.fieldIds) ||
                result.fieldIds.length === 0
            ) {
                throw new CheckAnalysisDecodeError(
                    'resolved without dependencies'
                );
            }

            const unique = new Set(result.fieldIds);

            if (unique.size !== result.fieldIds.length) {
                throw new CheckAnalysisDecodeError('duplicate fieldIds');
            }

            for (const fieldId of result.fieldIds) {
                if (!allowedFields.has(fieldId)) {
                    throw new CheckAnalysisDecodeError('foreign fieldId');
                }
            }

            trusted.set(key, {
                identity,
                status: result.status,
                reason: result.reason,
                constant: false,
                fieldIds: [...result.fieldIds].sort(),
            });

            continue;
        }

        if (result.constant) {
            throw new CheckAnalysisDecodeError(
                'non-constant status with constant flag'
            );
        }

        trusted.set(key, {
            identity,
            status: result.status,
            reason: result.reason,
            constant: false,
            fieldIds: [],
        });
    }

    if (seenKeys.size !== expectedKeys.size) {
        throw new CheckAnalysisDecodeError('missing results');
    }

    return {
        databaseType: snapshot.databaseType,
        sourceFingerprintHex,
        results: trusted,
    };
};
