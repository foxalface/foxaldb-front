import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ExportFilterControl } from '../export-filter-control';
import { emptyFilterGroup } from '@/lib/domain/filter-expression';
import type { DiagramSavedFilter } from '@/lib/domain/diagram-saved-filter';

vi.mock('react-i18next', () => ({
    useTranslation: () => ({
        t: (key: string, vars?: { name?: string }) =>
            vars?.name ? `${key}:${vars.name}` : key,
    }),
}));

const openTooltips = () =>
    document.querySelectorAll(
        '[role="tooltip"][data-state="delayed-open"], [role="tooltip"][data-state="instant-open"]'
    );

const baseProps = () => ({
    committed: { kind: 'all' as const },
    customDraft: emptyFilterGroup(),
    tags: [],
    areas: [],
    schemas: [],
    savedFilters: [] as DiagramSavedFilter[],
    scope: {
        tagIds: new Set<string>(),
        areaIds: new Set<string>(),
        schemaIds: new Set<string>(),
    },
    filterActive: false,
    currentDisabled: true,
    savedDisabled: true,
    canUseCustomDraft: false,
    onEnsureCustomDraft: vi.fn(),
    onCustomDraftChange: vi.fn(),
    onApplySelection: vi.fn(),
    onApplyCustomDraft: vi.fn(),
});

describe('ExportFilterControl', () => {
    it('renders code_preview trigger with outline sizing for hover stack', () => {
        render(<ExportFilterControl {...baseProps()} variant="code_preview" />);

        const trigger = screen.getByTestId('export-filter-trigger');
        expect(trigger).toHaveClass('h-fit', 'p-1.5');
    });

    it('uses dialog header action chrome for the dialog_header variant', () => {
        render(
            <ExportFilterControl {...baseProps()} variant="dialog_header" />
        );

        const trigger = screen.getByTestId('export-filter-trigger');
        expect(trigger.tagName).toBe('BUTTON');
        expect(trigger).toHaveClass('size-8');
        expect(trigger.querySelector('svg')).toHaveClass('size-4');
    });

    it('applies primary icon styling when a filter is active', () => {
        render(
            <ExportFilterControl
                {...baseProps()}
                variant="code_preview"
                committed={{
                    kind: 'saved',
                    savedFilterId: 'saved-1',
                }}
                filterActive
                savedFilters={[
                    {
                        id: 'saved-1',
                        name: 'Alpha',
                        expression: emptyFilterGroup(),
                    },
                ]}
            />
        );

        const trigger = screen.getByTestId('export-filter-trigger');
        expect(trigger).toHaveClass('text-primary', 'hover:text-primary');
        expect(trigger.querySelector('svg')).toHaveClass('text-primary');
    });

    it('hides tooltip after closing the popover until the pointer leaves', async () => {
        render(<ExportFilterControl {...baseProps()} variant="code_preview" />);

        const trigger = screen.getByTestId('export-filter-trigger');
        await userEvent.click(trigger);
        await userEvent.click(screen.getByTestId('export-filter-mode-none'));

        expect(openTooltips()).toHaveLength(0);
    });

    it('opens the tooltip on pointer hover', async () => {
        render(<ExportFilterControl {...baseProps()} variant="code_preview" />);

        await userEvent.hover(screen.getByTestId('export-filter-trigger'));

        await waitFor(() => {
            expect(openTooltips()).toHaveLength(1);
        });
        expect(openTooltips()[0]).toHaveTextContent(
            'export_wizard.filter.trigger.none'
        );
    });

    it('dismisses the tooltip when the popover opens', async () => {
        render(<ExportFilterControl {...baseProps()} variant="code_preview" />);

        const trigger = screen.getByTestId('export-filter-trigger');
        await userEvent.hover(trigger);
        await waitFor(() => {
            expect(openTooltips()).toHaveLength(1);
        });

        await userEvent.click(trigger);

        expect(
            screen.getByTestId('export-filter-level-menu')
        ).toBeInTheDocument();
        expect(openTooltips()).toHaveLength(0);
    });

    it('restores pointer tooltip behavior after leaving and re-entering', async () => {
        render(<ExportFilterControl {...baseProps()} variant="code_preview" />);

        const trigger = screen.getByTestId('export-filter-trigger');
        await userEvent.click(trigger);
        await userEvent.click(screen.getByTestId('export-filter-mode-none'));
        expect(openTooltips()).toHaveLength(0);

        await userEvent.unhover(trigger);
        await userEvent.hover(trigger);

        await waitFor(() => {
            expect(openTooltips()).toHaveLength(1);
        });
    });

    it('opens the tooltip for keyboard-only focus', async () => {
        render(<ExportFilterControl {...baseProps()} variant="code_preview" />);

        await userEvent.tab();

        expect(screen.getByTestId('export-filter-trigger')).toHaveFocus();
        await waitFor(() => {
            expect(openTooltips()).toHaveLength(1);
        });
    });

    it('closes the popover with Escape and restores trigger focus', async () => {
        render(<ExportFilterControl {...baseProps()} variant="code_preview" />);

        const trigger = screen.getByTestId('export-filter-trigger');
        await userEvent.click(trigger);
        expect(
            screen.getByTestId('export-filter-level-menu')
        ).toBeInTheDocument();

        await userEvent.keyboard('{Escape}');

        await waitFor(() => {
            expect(
                screen.queryByTestId('export-filter-level-menu')
            ).not.toBeInTheDocument();
        });
        expect(trigger).toHaveFocus();
    });

    it('restores keyboard tooltip availability after tabbing away and refocusing', async () => {
        render(
            <>
                <ExportFilterControl {...baseProps()} variant="code_preview" />
                <button type="button">After filter</button>
            </>
        );

        const trigger = screen.getByTestId('export-filter-trigger');
        await userEvent.tab();
        expect(trigger).toHaveFocus();
        await userEvent.keyboard('{Enter}');
        expect(
            screen.getByTestId('export-filter-level-menu')
        ).toBeInTheDocument();
        await userEvent.keyboard('{Escape}');
        await waitFor(() => {
            expect(
                screen.queryByTestId('export-filter-level-menu')
            ).not.toBeInTheDocument();
        });

        await userEvent.tab();
        expect(
            screen.getByRole('button', { name: 'After filter' })
        ).toHaveFocus();
        expect(openTooltips()).toHaveLength(0);

        await userEvent.tab({ shift: true });
        expect(trigger).toHaveFocus();
        await waitFor(() => {
            expect(openTooltips()).toHaveLength(1);
        });
    });

    it('does not leave keyboard tooltips suppressed after a touch interaction', async () => {
        render(<ExportFilterControl {...baseProps()} variant="code_preview" />);

        const trigger = screen.getByTestId('export-filter-trigger');
        await userEvent.pointer({
            keys: '[TouchA]',
            target: trigger,
        });
        await userEvent.keyboard('{Escape}');
        trigger.blur();

        await userEvent.tab();
        expect(trigger).toHaveFocus();
        await waitFor(() => {
            expect(openTooltips()).toHaveLength(1);
        });
    });

    it('opens menu and navigates to custom and saved levels', async () => {
        const saved: DiagramSavedFilter = {
            id: 'b-filter',
            name: 'Bravo',
            expression: emptyFilterGroup(),
        };
        const props = {
            ...baseProps(),
            savedFilters: [
                {
                    id: 'a-filter',
                    name: 'Alpha',
                    expression: emptyFilterGroup(),
                },
                saved,
            ],
            savedDisabled: false,
        };

        render(<ExportFilterControl {...props} variant="code_preview" />);

        await userEvent.click(screen.getByTestId('export-filter-trigger'));
        expect(
            screen.getByTestId('export-filter-level-menu')
        ).toBeInTheDocument();

        await userEvent.click(screen.getByTestId('export-filter-mode-custom'));
        expect(
            screen.getByTestId('export-filter-level-custom')
        ).toBeInTheDocument();
        expect(
            screen.getByTestId('filter-query-empty-root')
        ).toBeInTheDocument();
        expect(
            screen.getByRole('button', {
                name: 'side_panel.filters_section.query.empty_state.add_condition',
            })
        ).toBeInTheDocument();
        expect(
            screen.getByRole('button', {
                name: 'side_panel.filters_section.query.empty_state.add_group',
            })
        ).toBeInTheDocument();

        await userEvent.click(screen.getByTestId('export-filter-back'));
        await userEvent.click(screen.getByTestId('export-filter-mode-saved'));

        expect(
            screen.getByTestId('export-filter-level-saved')
        ).toBeInTheDocument();
        expect(
            screen.getByTestId('export-filter-saved-a-filter')
        ).toHaveTextContent('Alpha');
        expect(
            screen.getByTestId('export-filter-saved-b-filter')
        ).toHaveTextContent('Bravo');
    });
});
