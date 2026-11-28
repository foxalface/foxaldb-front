import { ApiError } from '@/lib/api/client';

export const operationErrorCode = (error: unknown): string | null => {
    if (
        !(error instanceof ApiError) ||
        typeof error.payload !== 'object' ||
        error.payload === null
    ) {
        return null;
    }

    const code = (error.payload as Record<string, unknown>).code;

    return typeof code === 'string' ? code : null;
};

export const isPausedOperationError = (error: unknown): boolean =>
    error instanceof ApiError && error.status === 401;

export const isDomainOperationError = (error: unknown): boolean => {
    if (!(error instanceof ApiError)) {
        return false;
    }

    if (
        error.status === 401 ||
        error.status === 408 ||
        error.status === 429 ||
        error.status >= 500
    ) {
        return false;
    }

    return error.status === 409 || error.status === 422;
};
