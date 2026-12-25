import { act, renderHook, waitFor } from '@testing-library/react';
import { StrictMode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DatabaseType } from '@/lib/domain/database-type';
import { evaluateFilterExpression } from '@/lib/domain/filter-evaluation';
import { buildExportInclusion } from '@/lib/domain/filter-inclusion';
import {
    createFilterGroup,
    type FilterCondition,
} from '@/lib/domain/filter-expression';
import { projectStructuralExport } from '@/lib/domain/structural-export-projection';
import {
    buildProductsExportDiagram,
    FIELD_IDS,
    PRODUCTS_TABLE_ID,
    productsResolvedAnalysisResponse,
} from '@/lib/domain/check-analysis/__tests__/products-export-fixture';
import { decodeTrustedCheckAnalysis } from '@/lib/domain/check-analysis/decode-response';
import { buildCheckAnalysisSnapshot } from '@/lib/domain/check-analysis/snapshot';
import { checkAnalysisSourceFingerprintHex } from '@/lib/domain/check-analysis/source-identity';
import type { Diagram } from '@/lib/domain/diagram';
import type { FilterInclusion } from '@/lib/domain/filter-inclusion';
import { CheckAnalysisDecodeError } from '@/lib/domain/check-analysis/decode-response';
import { CHECK_ANALYSIS_MAX_EXPRESSION_BYTES } from '@/lib/domain/check-analysis/limits';
import { CHECK_ANALYSIS_TIMEOUT_MS } from '../export-check-analysis-session';
import {
    useExportCheckAnalysis,
    type UseExportCheckAnalysisParams,
} from '../use-export-check-analysis';

const { analyzeDiagramChecksMock } = vi.hoisted(() => ({
    analyzeDiagramChecksMock: vi.fn(),
}));

vi.mock('@/lib/api/analyze-diagram-checks', () => ({
    analyzeDiagramChecks: analyzeDiagramChecksMock,
}));

const fieldNameCondition = (name: string): FilterCondition => ({
    kind: 'condition',
    id: `field-name-${name}`,
    target: 'field',
    property: 'name',
    operator: 'is',
    value: name,
});

const fieldNamesFilter = (...names: string[]) =>
    createFilterGroup(
        'or',
        names.map((name) => fieldNameCondition(name)),
        'field-names'
    );

const inclusionFor = (
    diagram: Diagram,
    ...names: string[]
): FilterInclusion => {
    const evaluation = evaluateFilterExpression(
        diagram,
        fieldNamesFilter(...names)
    );

    if (evaluation.status !== 'ok') {
        throw new Error(evaluation.status);
    }

    return buildExportInclusion(diagram, evaluation.evaluation.direct);
};

const trustedAnalysis = (diagram: Diagram) => {
    const { snapshot, identities } = buildCheckAnalysisSnapshot(diagram);

    return decodeTrustedCheckAnalysis(
        snapshot,
        identities,
        productsResolvedAnalysisResponse,
        checkAnalysisSourceFingerprintHex(diagram)
    );
};

const onlineParams = (
    overrides: Partial<UseExportCheckAnalysisParams> = {}
): UseExportCheckAnalysisParams => {
    const diagram = overrides.diagram ?? buildProductsExportDiagram();

    return {
        wizardOpen: true,
        diagram,
        onlineDiagramId: '42',
        isAuthenticated: true,
        userId: 7,
        target: 'sql',
        filterActive: true,
        exportBlocked: false,
        inclusion: inclusionFor(diagram, 'id', 'price'),
        ...overrides,
    };
};

describe('useExportCheckAnalysis', () => {
    beforeEach(() => {
        analyzeDiagramChecksMock.mockReset();
        analyzeDiagramChecksMock.mockImplementation(
            async (
                _id: string,
                _snapshot: unknown,
                _identities: unknown,
                options: { sourceFingerprintHex: string }
            ) => {
                const diagram = buildProductsExportDiagram();
                return {
                    ...trustedAnalysis(diagram),
                    sourceFingerprintHex: options.sourceFingerprintHex,
                };
            }
        );
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('A. opening the wizard without an eligible target causes zero requests', () => {
        renderHook(() =>
            useExportCheckAnalysis(
                onlineParams({
                    target: null,
                    filterActive: false,
                    inclusion: null,
                })
            )
        );

        expect(analyzeDiagramChecksMock).not.toHaveBeenCalled();
    });

    it('A. unfiltered SQL causes zero requests', () => {
        renderHook(() =>
            useExportCheckAnalysis(
                onlineParams({
                    filterActive: false,
                    inclusion: null,
                })
            )
        );

        expect(analyzeDiagramChecksMock).not.toHaveBeenCalled();
    });

    it('A. complete-field projection causes zero requests', () => {
        const diagram = buildProductsExportDiagram();
        renderHook(() =>
            useExportCheckAnalysis(
                onlineParams({
                    diagram,
                    inclusion: inclusionFor(
                        diagram,
                        'id',
                        'price',
                        'discount',
                        'status',
                        'category_id'
                    ),
                })
            )
        );

        expect(analyzeDiagramChecksMock).not.toHaveBeenCalled();
    });

    it.each(['laravel', 'prisma', 'django', 'drizzle', 'ef_core'] as const)(
        'A. unsupported target %s causes zero requests',
        (target) => {
            renderHook(() => useExportCheckAnalysis(onlineParams({ target })));

            expect(analyzeDiagramChecksMock).not.toHaveBeenCalled();
        }
    );

    it('A. unsupported dialect causes zero requests', () => {
        const diagram = {
            ...buildProductsExportDiagram(),
            databaseType: DatabaseType.GENERIC,
        };
        const { result } = renderHook(() =>
            useExportCheckAnalysis(onlineParams({ diagram }))
        );

        expect(analyzeDiagramChecksMock).not.toHaveBeenCalled();
        expect(result.current.fallbackCause).toBe('unsupported_dialect');
        expect(result.current.projectionInput).toEqual({
            mode: 'conservative-unavailable',
            reason: 'unsupported_dialect',
        });
    });

    it('A. first eligible projection causes exactly one request', async () => {
        renderHook(() => useExportCheckAnalysis(onlineParams()));

        await waitFor(() => {
            expect(analyzeDiagramChecksMock).toHaveBeenCalledTimes(1);
        });
    });

    it('B. ten committed filter changes reuse one batch request', async () => {
        const diagram = buildProductsExportDiagram();
        const { rerender } = renderHook(
            (inclusion: FilterInclusion) =>
                useExportCheckAnalysis(onlineParams({ diagram, inclusion })),
            { initialProps: inclusionFor(diagram, 'id', 'price') }
        );

        await waitFor(() => {
            expect(analyzeDiagramChecksMock).toHaveBeenCalledTimes(1);
        });

        for (const names of [
            ['id', 'discount'],
            ['id', 'status'],
            ['id', 'price', 'discount'],
            ['id', 'price'],
            ['id', 'discount'],
            ['id', 'status'],
            ['id', 'price', 'status'],
            ['id', 'discount', 'status'],
            ['id', 'price'],
            ['id', 'discount'],
        ] as const) {
            rerender(inclusionFor(diagram, ...names));
        }

        expect(analyzeDiagramChecksMock).toHaveBeenCalledTimes(1);
    });

    it('B. SQL then JSON then Rails reuse the same source analysis', async () => {
        const diagram = buildProductsExportDiagram();
        const inclusion = inclusionFor(diagram, 'id', 'discount');
        const { result, rerender } = renderHook(
            (target: UseExportCheckAnalysisParams['target']) =>
                useExportCheckAnalysis(
                    onlineParams({ diagram, inclusion, target })
                ),
            {
                initialProps: 'sql' as UseExportCheckAnalysisParams['target'],
            }
        );

        await waitFor(() => {
            expect(result.current.status).toBe('trusted');
        });

        rerender('diagram_json');
        rerender('rails');

        expect(analyzeDiagramChecksMock).toHaveBeenCalledTimes(1);
        expect(result.current.status).toBe('trusted');
    });

    it('B. React Strict Mode does not duplicate identical in-flight requests', async () => {
        let resolveRequest: ((value: unknown) => void) | undefined;
        analyzeDiagramChecksMock.mockImplementation(
            () =>
                new Promise((resolve) => {
                    resolveRequest = resolve;
                })
        );

        renderHook(() => useExportCheckAnalysis(onlineParams()), {
            wrapper: StrictMode,
        });

        await waitFor(() => {
            expect(analyzeDiagramChecksMock).toHaveBeenCalledTimes(1);
        });

        resolveRequest?.(trustedAnalysis(buildProductsExportDiagram()));
    });

    it('C. guest diagrams cause zero requests', () => {
        const { result } = renderHook(() =>
            useExportCheckAnalysis(
                onlineParams({
                    isAuthenticated: false,
                    userId: null,
                    onlineDiagramId: null,
                })
            )
        );

        expect(analyzeDiagramChecksMock).not.toHaveBeenCalled();
        expect(result.current.fallbackCause).toBe('local_policy');
    });

    it('C. authenticated local diagrams cause zero requests', () => {
        renderHook(() =>
            useExportCheckAnalysis(
                onlineParams({
                    onlineDiagramId: null,
                })
            )
        );

        expect(analyzeDiagramChecksMock).not.toHaveBeenCalled();
    });

    it('C. uncertain diagram location cannot dispatch a request', () => {
        renderHook(() =>
            useExportCheckAnalysis(
                onlineParams({
                    onlineDiagramId: null,
                    isAuthenticated: true,
                    userId: 7,
                })
            )
        );

        expect(analyzeDiagramChecksMock).not.toHaveBeenCalled();
    });

    it('C. user identity change clears trusted state', async () => {
        const { result, rerender } = renderHook(
            (userId: number) =>
                useExportCheckAnalysis(onlineParams({ userId })),
            { initialProps: 7 }
        );

        await waitFor(() => {
            expect(result.current.status).toBe('trusted');
        });

        rerender(8);

        await waitFor(() => {
            expect(analyzeDiagramChecksMock).toHaveBeenCalledTimes(2);
        });
    });

    it('D. field rename invalidates analysis', async () => {
        const diagram = buildProductsExportDiagram();
        const { result, rerender } = renderHook(
            (current: Diagram) =>
                useExportCheckAnalysis(
                    onlineParams({
                        diagram: current,
                        inclusion: inclusionFor(current, 'id', 'price'),
                    })
                ),
            { initialProps: diagram }
        );

        await waitFor(() => {
            expect(result.current.status).toBe('trusted');
        });

        const renamed = structuredClone(diagram);
        const price = renamed.tables
            ?.find((table) => table.id === PRODUCTS_TABLE_ID)
            ?.fields.find((field) => field.id === FIELD_IDS.productsPrice);

        if (price) {
            price.name = 'unit_price';
        }

        rerender(renamed);

        await waitFor(() => {
            expect(analyzeDiagramChecksMock).toHaveBeenCalledTimes(2);
        });
    });

    it('D. table movement does not request another analysis', async () => {
        const diagram = buildProductsExportDiagram();
        const { result, rerender } = renderHook(
            (current: Diagram) =>
                useExportCheckAnalysis(
                    onlineParams({
                        diagram: current,
                        inclusion: inclusionFor(current, 'id', 'price'),
                    })
                ),
            { initialProps: diagram }
        );

        await waitFor(() => {
            expect(result.current.status).toBe('trusted');
        });

        const moved = structuredClone(diagram);
        moved.tables = moved.tables?.map((table) => ({
            ...table,
            x: table.x + 40,
            color: '#000',
        }));
        rerender(moved);

        expect(analyzeDiagramChecksMock).toHaveBeenCalledTimes(1);
        expect(result.current.status).toBe('trusted');
    });

    it('E. late response after timeout cannot replace the fallback', async () => {
        vi.useFakeTimers();
        let resolveRequest: ((value: unknown) => void) | undefined;
        analyzeDiagramChecksMock.mockImplementation(
            () =>
                new Promise((resolve) => {
                    resolveRequest = resolve;
                })
        );

        const { result } = renderHook(() =>
            useExportCheckAnalysis(onlineParams())
        );

        await act(async () => {
            await vi.advanceTimersByTimeAsync(CHECK_ANALYSIS_TIMEOUT_MS);
        });

        expect(result.current.fallbackCause).toBe('timeout');
        expect(result.current.status).toBe('conservative');

        await act(async () => {
            resolveRequest?.(trustedAnalysis(buildProductsExportDiagram()));
        });

        expect(result.current.status).toBe('conservative');
        expect(result.current.fallbackCause).toBe('timeout');
    });

    it('E. wizard close ignores a late successful response', async () => {
        let resolveRequest: ((value: unknown) => void) | undefined;
        analyzeDiagramChecksMock.mockImplementation(
            () =>
                new Promise((resolve) => {
                    resolveRequest = resolve;
                })
        );

        const { result, rerender } = renderHook(
            (wizardOpen: boolean) =>
                useExportCheckAnalysis(onlineParams({ wizardOpen })),
            { initialProps: true }
        );

        await waitFor(() => {
            expect(analyzeDiagramChecksMock).toHaveBeenCalledTimes(1);
        });

        rerender(false);

        await act(async () => {
            resolveRequest?.(trustedAnalysis(buildProductsExportDiagram()));
        });

        expect(result.current.status).toBe('not_required');
    });

    it('F. trusted analysis keeps proven CHECKs on a partial table', async () => {
        const diagram = buildProductsExportDiagram();
        const { result } = renderHook(() =>
            useExportCheckAnalysis(
                onlineParams({
                    diagram,
                    inclusion: inclusionFor(diagram, 'id', 'price', 'discount'),
                })
            )
        );

        await waitFor(() => {
            expect(result.current.status).toBe('trusted');
        });

        const projected = projectStructuralExport(
            diagram,
            fieldNamesFilter('id', 'price', 'discount'),
            { checkAnalysis: result.current.projectionInput }
        );

        expect(projected.status).toBe('ready');
        if (projected.status !== 'ready') {
            return;
        }

        const products = projected.diagram.tables?.find(
            (table) => table.id === PRODUCTS_TABLE_ID
        );
        expect(
            products?.fields.find(
                (field) => field.id === FIELD_IDS.productsDiscount
            )?.check
        ).toBe('discount <= price');
        expect(
            products?.checkConstraints?.some(
                (check) => check.expression === 'price > 0'
            )
        ).toBe(true);
    });

    it('G. HTTP failure settles to conservative fallback without retry', async () => {
        analyzeDiagramChecksMock.mockRejectedValue(new Error('network'));

        const { result } = renderHook(() =>
            useExportCheckAnalysis(onlineParams())
        );

        await waitFor(() => {
            expect(result.current.status).toBe('conservative');
        });

        expect(result.current.fallbackCause).toBe('unavailable');
        expect(analyzeDiagramChecksMock).toHaveBeenCalledTimes(1);
    });

    it('G. malformed analysis settles as invalid_response without retry', async () => {
        analyzeDiagramChecksMock.mockRejectedValue(
            new CheckAnalysisDecodeError('correlation')
        );

        const { result } = renderHook(() =>
            useExportCheckAnalysis(onlineParams())
        );

        await waitFor(() => {
            expect(result.current.fallbackCause).toBe('invalid_response');
        });

        expect(result.current.status).toBe('conservative');
        expect(result.current.projectionInput).toEqual({
            mode: 'conservative-unavailable',
            reason: 'analysis_unavailable',
        });
        expect(analyzeDiagramChecksMock).toHaveBeenCalledTimes(1);
    });

    it('G. HTTP 422 payload_too_large settles as resource_limit', async () => {
        const payloadTooLarge = new Error('payload_too_large');
        payloadTooLarge.name = 'CheckAnalysisPayloadTooLargeError';
        analyzeDiagramChecksMock.mockRejectedValue(payloadTooLarge);

        const { result } = renderHook(() =>
            useExportCheckAnalysis(onlineParams())
        );

        await waitFor(() => {
            expect(result.current.fallbackCause).toBe('resource_limit');
        });

        expect(result.current.status).toBe('conservative');
        expect(result.current.projectionInput).toEqual({
            mode: 'conservative-unavailable',
            reason: 'resource_limit',
        });
        expect(analyzeDiagramChecksMock).toHaveBeenCalledTimes(1);
    });

    it('G. oversized snapshot settles as resource_limit without a request', async () => {
        const diagram = buildProductsExportDiagram();
        const products = diagram.tables?.find(
            (table) => table.id === PRODUCTS_TABLE_ID
        );

        if (products?.checkConstraints?.[0]) {
            products.checkConstraints[0] = {
                ...products.checkConstraints[0],
                expression: 'x'.repeat(CHECK_ANALYSIS_MAX_EXPRESSION_BYTES + 1),
            };
        }

        const { result } = renderHook(() =>
            useExportCheckAnalysis(
                onlineParams({
                    diagram,
                    inclusion: inclusionFor(diagram, 'id', 'price'),
                })
            )
        );

        await waitFor(() => {
            expect(result.current.fallbackCause).toBe('resource_limit');
        });

        expect(analyzeDiagramChecksMock).not.toHaveBeenCalled();
        expect(result.current.projectionInput).toEqual({
            mode: 'conservative-unavailable',
            reason: 'resource_limit',
        });
    });

    it('B. reopening the wizard starts a fresh analysis attempt', async () => {
        const { rerender } = renderHook(
            (wizardOpen: boolean) =>
                useExportCheckAnalysis(onlineParams({ wizardOpen })),
            { initialProps: true }
        );

        await waitFor(() => {
            expect(analyzeDiagramChecksMock).toHaveBeenCalledTimes(1);
        });

        rerender(false);
        rerender(true);

        await waitFor(() => {
            expect(analyzeDiagramChecksMock).toHaveBeenCalledTimes(2);
        });
    });
});
