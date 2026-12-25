import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ExportCheckOmissionDetailsList } from '../export-check-omission-details-list';
import type { ExportCheckOmissionDetail } from '@/lib/domain/check-analysis/export-check-omission-presentation';

vi.mock('react-i18next', () => ({
    useTranslation: () => ({
        t: (key: string) => key,
    }),
}));

const buildDetail = (
    index: number,
    overrides?: Partial<ExportCheckOmissionDetail>
): ExportCheckOmissionDetail => ({
    detailId: `detail-${index}`,
    tableId: 'products',
    occurrenceId: `check-${index}`,
    scope: 'table',
    qualifiedTableName: 'public.products',
    heading: `heading-${index}`,
    expression: `expr > ${index}`,
    reason: 'referenced_field_excluded',
    missingFieldNames: [`field-${index}`],
    ...overrides,
});

const buildDetails = (count: number): ExportCheckOmissionDetail[] =>
    Array.from({ length: count }, (_, index) => buildDetail(index));

describe('ExportCheckOmissionDetailsList', () => {
    let observerCallback: IntersectionObserverCallback | null = null;
    const observeFn = vi.fn();
    const disconnectFn = vi.fn();

    beforeEach(() => {
        observerCallback = null;
        observeFn.mockClear();
        disconnectFn.mockClear();

        class MockIntersectionObserver implements IntersectionObserver {
            readonly root: Element | Document | null = null;
            readonly rootMargin = '';
            readonly thresholds: readonly number[] = [];

            constructor(callback: IntersectionObserverCallback) {
                observerCallback = callback;
            }

            observe = observeFn;
            unobserve = vi.fn();
            disconnect = disconnectFn;
            takeRecords = () => [];
        }

        vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it('renders the first batch and loads the rest when the sentinel intersects', async () => {
        const details = buildDetails(125);
        render(<ExportCheckOmissionDetailsList details={details} />);

        expect(
            screen.getByTestId('export-check-omission-detail-detail-0')
        ).toBeInTheDocument();
        expect(
            screen.getByTestId('export-check-omission-detail-detail-119')
        ).toBeInTheDocument();
        expect(
            screen.queryByTestId('export-check-omission-detail-detail-120')
        ).not.toBeInTheDocument();

        observerCallback?.(
            [{ isIntersecting: true } as IntersectionObserverEntry],
            {} as IntersectionObserver
        );

        await waitFor(() => {
            expect(
                screen.getByTestId('export-check-omission-detail-detail-124')
            ).toBeInTheDocument();
        });
    });

    it('resets visible items when the omission source changes', async () => {
        const first = buildDetails(125);
        const second = buildDetails(3);

        const { rerender } = render(
            <ExportCheckOmissionDetailsList details={first} />
        );

        observerCallback?.(
            [{ isIntersecting: true } as IntersectionObserverEntry],
            {} as IntersectionObserver
        );

        await waitFor(() => {
            expect(
                screen.getByTestId('export-check-omission-detail-detail-124')
            ).toBeInTheDocument();
        });

        rerender(<ExportCheckOmissionDetailsList details={second} />);

        expect(
            screen.getByTestId('export-check-omission-detail-detail-0')
        ).toBeInTheDocument();
        expect(
            screen.getByTestId('export-check-omission-detail-detail-2')
        ).toBeInTheDocument();
        expect(
            screen.queryByTestId('export-check-omission-detail-detail-3')
        ).not.toBeInTheDocument();
    });

    it('disconnects the observer when the list unmounts', () => {
        const details = buildDetails(125);
        const { unmount } = render(
            <ExportCheckOmissionDetailsList details={details} />
        );

        unmount();

        expect(disconnectFn).toHaveBeenCalled();
    });

    it('renders every omission when IntersectionObserver is unavailable', () => {
        vi.unstubAllGlobals();
        vi.stubGlobal('IntersectionObserver', undefined);

        const details = buildDetails(125);
        render(<ExportCheckOmissionDetailsList details={details} />);

        expect(
            screen.getByTestId('export-check-omission-detail-detail-124')
        ).toBeInTheDocument();
    });

    it('keeps omission entries readable in the document for keyboard users', () => {
        const details = buildDetails(5);
        render(<ExportCheckOmissionDetailsList details={details} />);

        expect(screen.getAllByRole('article')).toHaveLength(5);
        expect(screen.getByText('expr > 4')).toBeVisible();
    });

    it('renders one table group header with the full total while batching occurrences', () => {
        const details = buildDetails(125);
        render(<ExportCheckOmissionDetailsList details={details} />);

        const groupHeader = screen.getByTestId(
            'export-check-omission-table-group-products'
        );
        expect(groupHeader).toHaveTextContent('public.products');
        expect(groupHeader).toHaveTextContent('(125)');

        observerCallback?.(
            [{ isIntersecting: true } as IntersectionObserverEntry],
            {} as IntersectionObserver
        );

        return waitFor(() => {
            expect(
                screen.getAllByTestId(
                    'export-check-omission-table-group-products'
                )
            ).toHaveLength(1);
        });
    });

    it('renders separate groups for multiple tables across the batch boundary', async () => {
        const firstTable = Array.from({ length: 120 }, (_, index) =>
            buildDetail(index, {
                tableId: 'products',
                qualifiedTableName: 'public.products',
            })
        );
        const secondTable = Array.from({ length: 10 }, (_, index) =>
            buildDetail(120 + index, {
                tableId: 'categories',
                qualifiedTableName: 'public.categories',
            })
        );

        render(
            <ExportCheckOmissionDetailsList
                details={[...firstTable, ...secondTable]}
            />
        );

        expect(
            screen.getByTestId('export-check-omission-table-group-products')
        ).toHaveTextContent('(120)');
        expect(
            screen.queryByTestId('export-check-omission-table-group-categories')
        ).not.toBeInTheDocument();
        expect(
            screen.queryByTestId('export-check-omission-detail-detail-120')
        ).not.toBeInTheDocument();

        observerCallback?.(
            [{ isIntersecting: true } as IntersectionObserverEntry],
            {} as IntersectionObserver
        );

        await waitFor(() => {
            expect(
                screen.getByTestId(
                    'export-check-omission-table-group-categories'
                )
            ).toHaveTextContent('(10)');
            expect(
                screen.getByTestId('export-check-omission-detail-detail-129')
            ).toBeInTheDocument();
        });

        expect(
            screen.getAllByTestId('export-check-omission-table-group-products')
        ).toHaveLength(1);
        expect(
            screen.getAllByTestId(
                'export-check-omission-table-group-categories'
            )
        ).toHaveLength(1);
    });
});
