import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { savedFilterDefinitionHash } from '@/lib/domain/diagram-saved-filter';
import type { DiagramSavedFilter } from '@/lib/domain/diagram-saved-filter';
import { sha256 } from '../utils';

describe('sha256 without crypto.subtle', () => {
    const originalIsSecureContext = globalThis.isSecureContext;
    const cryptoObject = globalThis.crypto;

    afterEach(() => {
        Object.defineProperty(globalThis, 'isSecureContext', {
            configurable: true,
            value: originalIsSecureContext,
        });
        Object.defineProperty(globalThis, 'crypto', {
            configurable: true,
            value: cryptoObject,
        });
        vi.restoreAllMocks();
    });

    it('matches shared saved-filter hash fixtures', async () => {
        Object.defineProperty(globalThis, 'isSecureContext', {
            configurable: true,
            value: false,
        });
        Object.defineProperty(globalThis, 'crypto', {
            configurable: true,
            value: { ...cryptoObject, subtle: undefined },
        });

        const fixturePath = join(
            dirname(fileURLToPath(import.meta.url)),
            '../../domain/__fixtures__/saved-filter-hash-fixtures.json'
        );
        const fixtures = JSON.parse(readFileSync(fixturePath, 'utf8')) as {
            cases: Array<{
                id: string;
                expectedSha256: string;
                definition: Pick<DiagramSavedFilter, 'name' | 'expression'>;
            }>;
        };

        for (const item of fixtures.cases) {
            await expect(
                savedFilterDefinitionHash(item.definition)
            ).resolves.toBe(item.expectedSha256);
        }
    });

    it('matches WebCrypto for a sample string when subtle is available', async () => {
        if (
            !globalThis.isSecureContext ||
            typeof globalThis.crypto?.subtle === 'undefined'
        ) {
            return;
        }

        const message = 'hello';
        const viaSubtle = await sha256(message);

        Object.defineProperty(globalThis, 'isSecureContext', {
            configurable: true,
            value: false,
        });
        Object.defineProperty(globalThis, 'crypto', {
            configurable: true,
            value: { ...cryptoObject, subtle: undefined },
        });

        await expect(sha256(message)).resolves.toBe(viaSubtle);
    });
});
