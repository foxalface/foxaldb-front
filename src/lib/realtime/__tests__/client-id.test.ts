import { afterEach, describe, expect, it, vi } from 'vitest';

describe('getClientId', () => {
    afterEach(() => {
        vi.resetModules();
    });

    it('uses nanoid when crypto.randomUUID is unavailable', async () => {
        const cryptoObject = globalThis.crypto;
        Object.defineProperty(globalThis, 'crypto', {
            configurable: true,
            value: { ...cryptoObject, randomUUID: undefined },
        });

        try {
            const { getClientId } = await import('../client-id');
            const first = getClientId();
            const second = getClientId();

            expect(first.length).toBeGreaterThan(0);
            expect(first).toBe(second);
            expect(first).toMatch(/^[0-9a-z]+$|^[0-9a-f-]{36}$/i);
        } finally {
            Object.defineProperty(globalThis, 'crypto', {
                configurable: true,
                value: cryptoObject,
            });
        }
    });
});
