import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DatabaseType } from '@/lib/domain/database-type';
import type { DiagramSavedFilter } from '@/lib/domain/diagram-saved-filter';
import {
    createFilterGroup,
    filterNormalizationScopeFromDiagram,
    type NameFilterCondition,
    type TagFilterCondition,
} from '@/lib/domain/filter-expression';
import { EditorFiltersProvider } from '@/context/editor-filters-context/editor-filters-provider';
import { useEditorFilters } from '@/context/editor-filters-context/use-editor-filters';
import { TooltipProvider } from '@/components/tooltip/tooltip';
import type { DBTable } from '@/lib/domain/db-table';
import type { Area } from '@/lib/domain/area';
import { SavedFilterList } from '../saved-filter-list';

const { chartDBState } = vi.hoisted(() => ({
    chartDBState: {
        diagramId: 'diagram-1',
        savedFilters: [] as DiagramSavedFilter[],
        tags: [] as { id: string; name: string }[],
        areas: [] as Area[],
        tables: [] as DBTable[],
        readonly: false,
    },
}));

vi.mock('react-i18next', () => ({
    useTranslation: () => ({
        t: (key: string, vars?: { name?: string }) =>
            vars?.name ? `${key}:${vars.name}` : key,
    }),
}));

vi.mock('@/hooks/use-chartdb', () => ({
    useChartDB: () => ({
        diagramId: chartDBState.diagramId,
        currentDiagram: {
            id: chartDBState.diagramId,
            databaseType: DatabaseType.POSTGRESQL,
            savedFilters: chartDBState.savedFilters,
            tags: chartDBState.tags,
            areas: chartDBState.areas,
            tables: chartDBState.tables,
        },
    }),
}));

const validFilter = (
    id: string,
    name: string,
    tableName = 'users'
): DiagramSavedFilter => ({
    id,
    name,
    expression: createFilterGroup(
        'and',
        [
            {
                kind: 'condition',
                id: `${id}-cond`,
                target: 'table',
                property: 'name',
                operator: 'contains',
                value: tableName,
            } satisfies NameFilterCondition,
        ],
        `${id}-root`
    ),
});

const invalidFilter = (id: string, name: string): DiagramSavedFilter => ({
    id,
    name,
    expression: createFilterGroup(
        'and',
        [
            {
                kind: 'condition',
                id: `${id}-cond`,
                target: 'table',
                property: 'tag',
                operator: 'is_any_of',
                value: ['missing-tag'],
            } satisfies TagFilterCondition,
        ],
        `${id}-root`
    ),
});

const Harness: React.FC<{
    readonly?: boolean;
    onCommitRename?: (
        filter: DiagramSavedFilter,
        name: string
    ) => Promise<boolean>;
}> = ({ readonly = false, onCommitRename }) => {
    const filters = useEditorFilters();
    const scope = filterNormalizationScopeFromDiagram({
        tags: chartDBState.tags,
        areas: chartDBState.areas,
        tables: chartDBState.tables,
        databaseType: DatabaseType.POSTGRESQL,
    });

    return (
        <SavedFilterList
            filters={chartDBState.savedFilters}
            scope={scope}
            activeFilterId={filters.detached ? null : filters.savedFilterId}
            readonly={readonly}
            onToggleApply={(filter) => {
                void filters.applySavedFilter(filter);
            }}
            onCommitRename={onCommitRename ?? (async () => true)}
            onDuplicate={() => undefined}
            onDelete={() => undefined}
        />
    );
};

const SavedTabProbe: React.FC<{
    readonly?: boolean;
    onCommitRename?: (
        filter: DiagramSavedFilter,
        name: string
    ) => Promise<boolean>;
}> = (props) => {
    const filters = useEditorFilters();

    return (
        <>
            <span data-testid="saved-id">{filters.savedFilterId ?? ''}</span>
            <span data-testid="has-query">
                {filters.hasQuery ? 'yes' : 'no'}
            </span>
            <span data-testid="views">{filters.showViews ? 'yes' : 'no'}</span>
            <button type="button" onClick={() => filters.setShowViews(true)}>
                views-on
            </button>
            <Harness {...props} />
        </>
    );
};

const renderList = (ui: React.ReactElement = <SavedTabProbe />) =>
    render(
        <TooltipProvider>
            <EditorFiltersProvider>{ui}</EditorFiltersProvider>
        </TooltipProvider>
    );

describe('SavedFilterList', () => {
    beforeEach(() => {
        chartDBState.savedFilters = [
            validFilter('filter-a', 'Alpha'),
            validFilter('filter-b', 'Beta'),
        ];
        chartDBState.tags = [];
        chartDBState.readonly = false;
        vi.useRealTimers();
    });

    it('applies a valid filter and shows a check indicator without counters', async () => {
        const user = userEvent.setup();
        renderList();

        await user.click(screen.getByText('Alpha'));

        await waitFor(() => {
            expect(screen.getByTestId('saved-id')).toHaveTextContent(
                'filter-a'
            );
            expect(screen.getByTestId('has-query')).toHaveTextContent('yes');
        });

        expect(screen.queryByText('1')).not.toBeInTheDocument();
        expect(
            screen.getByLabelText('side_panel.filters_section.saved.active')
        ).toBeInTheDocument();
        expect(
            document.querySelector('.text-emerald-600')
        ).not.toBeInTheDocument();
    });

    it('deselects the active filter on second click and preserves show views', async () => {
        const user = userEvent.setup();
        renderList();

        await user.click(screen.getByRole('button', { name: 'views-on' }));
        await user.click(screen.getByText('Alpha'));
        await waitFor(() => {
            expect(screen.getByTestId('saved-id')).toHaveTextContent(
                'filter-a'
            );
        });

        await user.click(screen.getByText('Alpha'));

        await waitFor(() => {
            expect(screen.getByTestId('saved-id')).toHaveTextContent('');
            expect(screen.getByTestId('has-query')).toHaveTextContent('no');
            expect(screen.getByTestId('views')).toHaveTextContent('yes');
        });
    });

    it('switches between two saved filters', async () => {
        const user = userEvent.setup();
        renderList();

        await user.click(screen.getByText('Alpha'));
        await waitFor(() => {
            expect(screen.getByTestId('saved-id')).toHaveTextContent(
                'filter-a'
            );
        });

        await user.click(screen.getByText('Beta'));

        await waitFor(() => {
            expect(screen.getByTestId('saved-id')).toHaveTextContent(
                'filter-b'
            );
        });
    });

    it('does not apply invalid filters and keeps the warning', async () => {
        chartDBState.savedFilters = [
            validFilter('filter-a', 'Alpha'),
            invalidFilter('filter-bad', 'Broken'),
        ];
        const user = userEvent.setup();
        renderList();

        await user.click(screen.getByText('Broken'));

        expect(screen.getByTestId('saved-id')).toHaveTextContent('');
        expect(
            screen.getByLabelText(
                'side_panel.filters_section.saved.invalid_tooltip'
            )
        ).toBeInTheDocument();
    });

    it('renames on double-click without applying the filter', async () => {
        const user = userEvent.setup();
        const onCommitRename = vi.fn(async () => true);
        renderList(<SavedTabProbe onCommitRename={onCommitRename} />);

        await user.dblClick(screen.getByText('Alpha'));

        const input = screen.getByLabelText(
            'side_panel.filters_section.saved.name_label'
        );
        expect(input).toHaveValue('Alpha');
        expect(screen.getByTestId('saved-id')).toHaveTextContent('');

        await user.clear(input);
        await user.type(input, 'Renamed');
        await user.keyboard('{Enter}');

        await waitFor(() => {
            expect(onCommitRename).toHaveBeenCalledWith(
                expect.objectContaining({ id: 'filter-a' }),
                'Renamed'
            );
        });
    });

    it('cancels rename with Escape', async () => {
        const user = userEvent.setup();
        renderList();

        await user.dblClick(screen.getByText('Beta'));
        await user.keyboard('{Escape}');

        expect(
            screen.queryByLabelText(
                'side_panel.filters_section.saved.name_label'
            )
        ).not.toBeInTheDocument();
        expect(screen.getByText('Beta')).toBeInTheDocument();
    });

    it('exposes only duplicate and delete in the action menu', async () => {
        const user = userEvent.setup();
        renderList();

        await user.click(
            screen.getByRole('button', {
                name: 'side_panel.filters_section.saved.actions:Alpha',
            })
        );

        expect(
            screen.getByText('side_panel.filters_section.saved.duplicate')
        ).toBeInTheDocument();
        expect(
            screen.getByText('side_panel.filters_section.saved.delete')
        ).toBeInTheDocument();
        expect(
            screen.queryByText('side_panel.filters_section.saved.apply')
        ).not.toBeInTheDocument();
        expect(
            screen.queryByText('side_panel.filters_section.saved.rename')
        ).not.toBeInTheDocument();
    });

    it('does not apply when opening the action menu', async () => {
        const user = userEvent.setup();
        renderList();

        await user.click(
            screen.getByRole('button', {
                name: 'side_panel.filters_section.saved.actions:Alpha',
            })
        );

        expect(screen.getByTestId('saved-id')).toHaveTextContent('');
    });

    it('hides the action menu for readonly users', () => {
        renderList(<SavedTabProbe readonly />);

        expect(
            screen.queryByRole('button', {
                name: 'side_panel.filters_section.saved.actions:Alpha',
            })
        ).not.toBeInTheDocument();
    });
});
