import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ExportCheckOmissionWarning } from '../export-check-omission-warning';
import type { ExportCheckOmissionPresentation } from '@/lib/domain/check-analysis/export-check-omission-presentation';

vi.mock('react-i18next', () => ({
    useTranslation: () => ({
        t: (key: string, options?: { count?: number }) => {
            if (options?.count !== undefined) {
                return `${key}:${options.count}`;
            }

            return key;
        },
    }),
}));

const presentation: ExportCheckOmissionPresentation = {
    totalCount: 2,
    summaryBuckets: { excluded_field: 2 },
    details: [
        {
            detailId: 'a',
            tableId: 'products',
            occurrenceId: 'check-1',
            scope: 'table',
            qualifiedTableName: 'public.products',
            heading: 'public.products',
            expression: 'price > 0',
            reason: 'referenced_field_excluded',
            missingFieldNames: ['discount'],
        },
        {
            detailId: 'b',
            tableId: 'products',
            occurrenceId: 'check-2',
            scope: 'field',
            fieldId: 'field-discount',
            fieldName: 'discount',
            qualifiedTableName: 'public.products',
            heading: 'public.products.discount',
            expression: 'discount <= price',
            reason: 'unresolved_dependency',
            missingFieldNames: [],
        },
    ],
};

const installFocusVisibleMatch = () => {
    const originalMatches = Element.prototype.matches;

    Element.prototype.matches = function matchesSelector(selectors: string) {
        if (selectors === ':focus-visible') {
            return true;
        }

        return originalMatches.call(this, selectors);
    };

    return () => {
        Element.prototype.matches = originalMatches;
    };
};

describe('ExportCheckOmissionWarning', () => {
    let restoreFocusVisible: (() => void) | undefined;

    beforeEach(() => {
        restoreFocusVisible = installFocusVisibleMatch();
    });

    afterEach(() => {
        restoreFocusVisible?.();
    });

    it('C. renders a persistent trigger with tooltip and popover content', async () => {
        const user = userEvent.setup();
        render(
            <ExportCheckOmissionWarning
                presentation={presentation}
                fallbackCause={null}
                presentationKey="key-1"
            />
        );

        const trigger = screen.getByTestId('export-check-omission-trigger');
        expect(trigger).toBeInTheDocument();

        await user.click(trigger);
        await waitFor(() => {
            expect(
                screen.getByTestId('export-check-omission-popover')
            ).toBeInTheDocument();
        });

        expect(
            screen.getByTestId('export-check-omission-table-group-products')
        ).toHaveTextContent('public.products');
        expect(
            screen.getByTestId('export-check-omission-table-group-products')
        ).toHaveTextContent('(2)');
        expect(screen.getByText('discount <= price')).toBeInTheDocument();
    });

    it('C. closes the popover from the close button', async () => {
        const user = userEvent.setup();
        render(
            <ExportCheckOmissionWarning
                presentation={presentation}
                fallbackCause="unavailable"
                presentationKey="key-2"
            />
        );

        await user.click(screen.getByTestId('export-check-omission-trigger'));
        await user.click(
            screen.getByTestId('export-check-omission-popover-close')
        );

        await waitFor(() => {
            expect(
                screen.queryByTestId('export-check-omission-popover')
            ).not.toBeInTheDocument();
        });
    });

    it('opens the summary tooltip on pointer hover', async () => {
        render(
            <ExportCheckOmissionWarning
                presentation={presentation}
                fallbackCause={null}
                presentationKey="hover"
            />
        );

        const trigger = screen.getByTestId('export-check-omission-trigger');
        fireEvent.pointerDown(trigger);
        fireEvent.mouseEnter(trigger);

        await waitFor(() => {
            expect(
                screen.getByTestId('export-check-omission-trigger')
            ).toHaveAttribute('data-tooltip-open', 'true');
        });
    });

    it('opens the summary tooltip when keyboard focus is visible', async () => {
        render(
            <ExportCheckOmissionWarning
                presentation={presentation}
                fallbackCause={null}
                presentationKey="focus"
            />
        );

        const trigger = screen.getByTestId('export-check-omission-trigger');
        fireEvent.pointerDown(trigger);
        fireEvent.focusIn(trigger);

        await waitFor(() => {
            expect(
                screen.getByTestId('export-check-omission-trigger')
            ).toHaveAttribute('data-tooltip-open', 'true');
        });
    });

    it('dismisses the tooltip when opening the details popover', async () => {
        const user = userEvent.setup();
        render(
            <ExportCheckOmissionWarning
                presentation={presentation}
                fallbackCause={null}
                presentationKey="popover-tooltip"
            />
        );

        const trigger = screen.getByTestId('export-check-omission-trigger');
        fireEvent.pointerDown(trigger);
        fireEvent.mouseEnter(trigger);

        await waitFor(() => {
            expect(
                screen.getByTestId('export-check-omission-trigger')
            ).toHaveAttribute('data-tooltip-open', 'true');
        });

        await user.click(trigger);

        await waitFor(() => {
            expect(
                screen.getByTestId('export-check-omission-popover')
            ).toBeInTheDocument();
        });
        expect(
            screen.getByTestId('export-check-omission-trigger')
        ).toHaveAttribute('data-tooltip-open', 'false');
    });

    it('does not reopen the tooltip immediately after closing the popover', async () => {
        const user = userEvent.setup({ pointerEventsCheck: 0 });
        render(
            <ExportCheckOmissionWarning
                presentation={presentation}
                fallbackCause={null}
                presentationKey="suppress"
            />
        );

        const trigger = screen.getByTestId('export-check-omission-trigger');
        await user.click(trigger);
        await user.click(
            screen.getByTestId('export-check-omission-popover-close')
        );

        fireEvent.mouseEnter(trigger);

        expect(
            screen.getByTestId('export-check-omission-trigger')
        ).toHaveAttribute('data-tooltip-open', 'false');
    });

    it('reopens the tooltip after an intentional pointer interaction', async () => {
        const user = userEvent.setup();
        render(
            <ExportCheckOmissionWarning
                presentation={presentation}
                fallbackCause={null}
                presentationKey="reopen"
            />
        );

        const trigger = screen.getByTestId('export-check-omission-trigger');
        await user.click(trigger);
        await user.click(
            screen.getByTestId('export-check-omission-popover-close')
        );

        fireEvent.pointerDown(trigger);
        fireEvent.mouseEnter(trigger);

        await waitFor(() => {
            expect(
                screen.getByTestId('export-check-omission-trigger')
            ).toHaveAttribute('data-tooltip-open', 'true');
        });
    });

    it('closes the detailed popover on Escape', async () => {
        const user = userEvent.setup();
        render(
            <ExportCheckOmissionWarning
                presentation={presentation}
                fallbackCause={null}
                presentationKey="escape"
            />
        );

        await user.click(screen.getByTestId('export-check-omission-trigger'));
        await user.keyboard('{Escape}');

        await waitFor(() => {
            expect(
                screen.queryByTestId('export-check-omission-popover')
            ).not.toBeInTheDocument();
        });
    });

    it('does not activate adjacent filter or copy actions', async () => {
        const user = userEvent.setup();
        const onFilterClick = vi.fn();
        const onCopyClick = vi.fn();

        render(
            <div>
                <button
                    type="button"
                    data-testid="export-filter-trigger"
                    onClick={onFilterClick}
                >
                    filter
                </button>
                <button
                    type="button"
                    data-testid="code-snippet-copy"
                    onClick={onCopyClick}
                >
                    copy
                </button>
                <ExportCheckOmissionWarning
                    presentation={presentation}
                    fallbackCause={null}
                    presentationKey="isolated"
                />
            </div>
        );

        await user.click(screen.getByTestId('export-check-omission-trigger'));

        expect(onFilterClick).not.toHaveBeenCalled();
        expect(onCopyClick).not.toHaveBeenCalled();
    });
});
