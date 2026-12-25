import { beforeEach, describe, expect, it, vi } from 'vitest';
import type * as ClientModule from '../client';
import { DatabaseType } from '@/lib/domain/database-type';
import { checkAnalysisSourceFingerprintHex } from '@/lib/domain/check-analysis/source-identity';
import { buildCheckAnalysisSnapshot } from '@/lib/domain/check-analysis/snapshot';
import {
    buildProductsExportDiagram,
    productsResolvedAnalysisResponse,
} from '@/lib/domain/check-analysis/__tests__/products-export-fixture';

const { apiRequestMock } = vi.hoisted(() => ({
    apiRequestMock: vi.fn(),
}));

vi.mock('../client', async () => {
    const actual = (await vi.importActual('../client')) as typeof ClientModule;

    return {
        ...actual,
        apiRequest: apiRequestMock,
    };
});

import { ApiError } from '../client';
import {
    analyzeDiagramChecks,
    CheckAnalysisPayloadTooLargeError,
    mapCheckAnalysisRequestError,
} from '../analyze-diagram-checks';
import { CheckAnalysisDecodeError } from '@/lib/domain/check-analysis/decode-response';
import { checkOccurrenceKey } from '@/lib/domain/check-analysis/types';

describe('analyzeDiagramChecks', () => {
    beforeEach(() => {
        apiRequestMock.mockReset();
    });

    it('posts the snapshot and decodes a trusted response', async () => {
        const diagram = buildProductsExportDiagram();
        const { snapshot, identities } = buildCheckAnalysisSnapshot(diagram);
        apiRequestMock.mockResolvedValueOnce(productsResolvedAnalysisResponse);

        const analysis = await analyzeDiagramChecks(42, snapshot, identities, {
            sourceFingerprintHex: checkAnalysisSourceFingerprintHex(diagram),
        });

        expect(apiRequestMock).toHaveBeenCalledWith(
            '/diagrams/42/checks/analyze',
            {
                method: 'POST',
                data: snapshot,
                signal: undefined,
            }
        );
        expect(analysis.results.size).toBeGreaterThan(0);
        expect(
            analysis.results.get(
                checkOccurrenceKey({
                    tableId: 'products',
                    scope: 'table',
                    occurrenceId: 'ck-price-positive',
                })
            )?.fieldIds
        ).toEqual(['products-price']);
    });

    it('distinguishes transport failures from unresolved CHECK results', async () => {
        const diagram = buildProductsExportDiagram();
        const { snapshot, identities } = buildCheckAnalysisSnapshot(diagram);

        apiRequestMock.mockRejectedValueOnce(
            new ApiError('Unauthorized', 401, {})
        );

        await expect(
            analyzeDiagramChecks('1', snapshot, identities, {
                sourceFingerprintHex:
                    checkAnalysisSourceFingerprintHex(diagram),
            })
        ).rejects.toBeInstanceOf(ApiError);

        expect(
            mapCheckAnalysisRequestError(new ApiError('Unauthorized', 401, {}))
                .type
        ).toBe('unauthenticated');
    });

    it('maps payload_too_large from the API', async () => {
        const diagram = buildProductsExportDiagram();
        const { snapshot, identities } = buildCheckAnalysisSnapshot(diagram);

        apiRequestMock.mockRejectedValueOnce(
            new ApiError('Unprocessable', 422, { code: 'payload_too_large' })
        );

        await expect(
            analyzeDiagramChecks('1', snapshot, identities, {
                sourceFingerprintHex:
                    checkAnalysisSourceFingerprintHex(diagram),
            })
        ).rejects.toBeInstanceOf(CheckAnalysisPayloadTooLargeError);

        expect(
            mapCheckAnalysisRequestError(
                new ApiError('Unprocessable', 422, {
                    code: 'payload_too_large',
                })
            ).type
        ).toBe('payload_too_large');
    });

    it('rejects malformed correlated responses', async () => {
        const diagram = buildProductsExportDiagram();
        const { snapshot, identities } = buildCheckAnalysisSnapshot(diagram);

        apiRequestMock.mockResolvedValueOnce({
            databaseType: DatabaseType.POSTGRESQL,
            results: [],
        });

        await expect(
            analyzeDiagramChecks('1', snapshot, identities, {
                sourceFingerprintHex:
                    checkAnalysisSourceFingerprintHex(diagram),
            })
        ).rejects.toBeInstanceOf(CheckAnalysisDecodeError);
    });
});
