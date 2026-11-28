import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent, {
    PointerEventsCheckLevel,
} from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type {
    DiagramTag,
    DiagramTagAssignment,
} from '@/lib/domain/diagram-tag';
import { en } from '@/i18n/locales/en';
import { CreateTagDialogHost } from '@/dialogs/create-tag-dialog/create-tag-dialog-host';
import { TooltipProvider } from '@/components/tooltip/tooltip';
import { TagSelector } from '../tag-selector';

const {
    chartDBState,
    ids,
    addTags,
    updateTag,
    removeTags,
    addTagAssignments,
    removeTagAssignments,
    createTagAndAssign,
    openTagsPanel,
} = vi.hoisted(() => ({
    chartDBState: {
        tags: [] as DiagramTag[],
        tagAssignments: [] as DiagramTagAssignment[],
    },
    ids: { n: 0 },
    addTags: vi.fn(),
    updateTag: vi.fn(),
    removeTags: vi.fn(),
    addTagAssignments: vi.fn(),
    removeTagAssignments: vi.fn(),
    createTagAndAssign: vi.fn(),
    openTagsPanel: vi.fn(),
}));

vi.mock('@/lib/utils', async () => {
    const actual = (await vi.importActual('@/lib/utils')) as Record<
        string,
        unknown
    >;

    return {
        ...actual,
        generateId: () => {
            ids.n += 1;
            return `generated-${ids.n}`;
        },
    };
});

vi.mock('@/hooks/use-layout', () => ({
    useLayout: () => ({ openTagsPanel }),
}));

vi.mock('@/hooks/use-chartdb', () => ({
    useChartDB: () => ({
        currentDiagram: { tags: chartDBState.tags },
        tagAssignments: chartDBState.tagAssignments,
        addTags,
        updateTag,
        removeTags,
        addTagAssignments,
        removeTagAssignments,
        createTagAndAssign,
    }),
}));

vi.mock('react-i18next', () => ({
    useTranslation: () => ({
        t: (key: string) => {
            const parts = key.split('.');
            let current: unknown = en.translation;
            for (const part of parts) {
                if (
                    typeof current !== 'object' ||
                    current === null ||
                    !(part in current)
                ) {
                    return key;
                }
                current = (current as Record<string, unknown>)[part];
            }
            return typeof current === 'string' ? current : key;
        },
    }),
}));

const backend: DiagramTag = {
    id: 'tag-backend',
    name: 'Backend',
};

const pii: DiagramTag = {
    id: 'tag-pii',
    name: 'PII',
};

const renderSelector = (
    targetType: 'table' | 'field' | 'relationship' = 'table',
    targetId = 'table-1',
    disabled = false
) =>
    render(
        <TooltipProvider>
            <CreateTagDialogHost>
                <TagSelector
                    targetType={targetType}
                    targetId={targetId}
                    disabled={disabled}
                />
            </CreateTagDialogHost>
        </TooltipProvider>
    );

describe('TagSelector', () => {
    beforeEach(() => {
        chartDBState.tags = [backend, pii];
        chartDBState.tagAssignments = [];
        ids.n = 0;
        addTags.mockReset();
        updateTag.mockReset();
        removeTags.mockReset();
        openTagsPanel.mockReset();
        addTagAssignments.mockReset();
        removeTagAssignments.mockReset();
        createTagAndAssign.mockReset();
        addTags.mockResolvedValue(true);
        addTagAssignments.mockResolvedValue(undefined);
        createTagAndAssign.mockResolvedValue(true);
        updateTag.mockResolvedValue(undefined);
        removeTags.mockResolvedValue(undefined);
    });

    it('shows diagram tags as neutral labels without global controls', () => {
        renderSelector();

        const backendLabel = screen.getByText('Backend');
        expect(backendLabel).not.toHaveAttribute('style');
        expect(screen.getByText('PII')).toBeInTheDocument();
        expect(
            screen.queryByRole('button', { name: /#[0-9a-f]{3,8}/i })
        ).not.toBeInTheDocument();
        expect(
            screen.getByRole('button', { name: 'Create tag' })
        ).toBeInTheDocument();
        expect(
            screen.getByRole('button', { name: 'Open tags panel' })
        ).toBeInTheDocument();
        expect(
            screen.queryByRole('button', { name: 'Rename tag' })
        ).not.toBeInTheDocument();
        expect(
            screen.queryByRole('button', { name: 'Delete' })
        ).not.toBeInTheDocument();
    });

    it('checks only assignments for the current target', () => {
        chartDBState.tagAssignments = [
            {
                id: 'as-table',
                tagId: 'tag-backend',
                targetType: 'table',
                targetId: 'table-1',
            },
            {
                id: 'as-other',
                tagId: 'tag-pii',
                targetType: 'table',
                targetId: 'table-2',
            },
        ];
        renderSelector();

        expect(screen.getByRole('checkbox', { name: 'Backend' })).toBeChecked();
        expect(screen.getByRole('checkbox', { name: 'PII' })).not.toBeChecked();
    });

    it('assigns a tag with a generated id', async () => {
        const user = userEvent.setup();
        renderSelector('field', 'field-1');

        await user.click(screen.getByRole('checkbox', { name: 'Backend' }));

        expect(addTagAssignments).toHaveBeenCalledWith([
            {
                id: 'generated-1',
                tagId: 'tag-backend',
                targetType: 'field',
                targetId: 'field-1',
            },
        ]);
        expect(removeTagAssignments).not.toHaveBeenCalled();
    });

    it('assigns several tags independently', async () => {
        const user = userEvent.setup();
        renderSelector('relationship', 'rel-1');

        await user.click(screen.getByRole('checkbox', { name: 'Backend' }));
        await user.click(screen.getByRole('checkbox', { name: 'PII' }));

        expect(addTagAssignments).toHaveBeenNthCalledWith(1, [
            expect.objectContaining({
                tagId: 'tag-backend',
                targetType: 'relationship',
                targetId: 'rel-1',
            }),
        ]);
        expect(addTagAssignments).toHaveBeenNthCalledWith(2, [
            expect.objectContaining({
                tagId: 'tag-pii',
                targetType: 'relationship',
                targetId: 'rel-1',
            }),
        ]);
    });

    it('unassigns every matching legacy row and does not add a duplicate', async () => {
        chartDBState.tagAssignments = [
            {
                id: 'as-1',
                tagId: 'tag-backend',
                targetType: 'table',
                targetId: 'view-1',
            },
            {
                id: 'as-2',
                tagId: 'tag-backend',
                targetType: 'table',
                targetId: 'view-1',
            },
        ];
        const user = userEvent.setup();
        renderSelector('table', 'view-1');

        await user.click(screen.getByRole('checkbox', { name: 'Backend' }));

        expect(removeTagAssignments).toHaveBeenCalledWith(['as-1', 'as-2']);
        expect(addTagAssignments).not.toHaveBeenCalled();
    });

    it('opens the tags panel from the panel button without toggling it closed', async () => {
        const user = userEvent.setup();
        const onDismiss = vi.fn();
        render(
            <TooltipProvider>
                <CreateTagDialogHost>
                    <TagSelector
                        targetType="table"
                        targetId="table-1"
                        onDismiss={onDismiss}
                    />
                </CreateTagDialogHost>
            </TooltipProvider>
        );

        await user.click(
            screen.getByRole('button', { name: 'Open tags panel' })
        );

        expect(openTagsPanel).toHaveBeenCalledTimes(1);
        expect(onDismiss).toHaveBeenCalledTimes(1);
        expect(addTags).not.toHaveBeenCalled();
    });

    it('shows empty state and header when the diagram has no tags', () => {
        chartDBState.tags = [];
        renderSelector();

        expect(screen.getAllByText('No tags').length).toBeGreaterThan(0);
        expect(
            screen.getByRole('textbox', { name: 'Search tags' })
        ).toBeInTheDocument();
        expect(
            screen.getByRole('button', { name: 'Open tags panel' })
        ).toBeInTheDocument();
    });

    it('creates and assigns a tag from the create dialog', async () => {
        const user = userEvent.setup();
        renderSelector('table', 'table-1');

        await user.click(screen.getByRole('button', { name: 'Create tag' }));
        await user.type(
            screen.getByRole('textbox', { name: 'Tag name' }),
            '  Ops  '
        );
        await user.click(
            screen.getByRole('button', { name: 'Create and assign' })
        );

        expect(createTagAndAssign).toHaveBeenCalledWith({
            tag: { id: 'generated-1', name: 'Ops' },
            assignment: {
                id: 'generated-2',
                tagId: 'generated-1',
                targetType: 'table',
                targetId: 'table-1',
            },
        });
        expect(addTags).not.toHaveBeenCalled();
        expect(addTagAssignments).not.toHaveBeenCalled();
    });

    it('filters the open list without changing assignments', async () => {
        const user = userEvent.setup();
        renderSelector();

        await user.type(
            screen.getByRole('textbox', { name: 'Search tags' }),
            'pii'
        );

        expect(screen.queryByText('Backend')).not.toBeInTheDocument();
        expect(screen.getByText('PII')).toBeInTheDocument();
        expect(addTagAssignments).not.toHaveBeenCalled();
    });

    it('does not mutate tags when disabled', async () => {
        const user = userEvent.setup({
            pointerEventsCheck: PointerEventsCheckLevel.Never,
        });
        chartDBState.tagAssignments = [
            {
                id: 'as-1',
                tagId: 'tag-backend',
                targetType: 'table',
                targetId: 'table-1',
            },
        ];
        renderSelector('table', 'table-1', true);

        expect(
            screen.queryByRole('button', { name: 'Create tag' })
        ).not.toBeInTheDocument();
        expect(
            screen.queryByRole('button', { name: 'Rename tag' })
        ).not.toBeInTheDocument();
        await user.click(screen.getByRole('checkbox', { name: 'Backend' }));

        expect(addTags).not.toHaveBeenCalled();
        expect(updateTag).not.toHaveBeenCalled();
        expect(removeTags).not.toHaveBeenCalled();
        expect(addTagAssignments).not.toHaveBeenCalled();
        expect(removeTagAssignments).not.toHaveBeenCalled();
    });
});
