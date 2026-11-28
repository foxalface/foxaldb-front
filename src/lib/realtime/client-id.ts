import { generateClientOperationId } from '@/lib/utils';

let currentClientId: string | null = null;

const generateClientId = (): string => {
    if (
        typeof crypto !== 'undefined' &&
        typeof crypto.randomUUID === 'function'
    ) {
        return crypto.randomUUID();
    }

    return generateClientOperationId();
};

export const getClientId = (): string => {
    if (currentClientId !== null) {
        return currentClientId;
    }

    currentClientId = generateClientId();

    return currentClientId;
};
