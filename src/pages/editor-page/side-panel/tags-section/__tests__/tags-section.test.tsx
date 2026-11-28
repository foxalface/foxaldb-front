import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent, {
    PointerEventsCheckLevel,
} from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { DBField } from '@/lib/domain/db-field';
import type { DBRelationship } from '@/lib/domain/db-relationship';
import type { DBTable } from '@/lib/domain/db-table';
import type {
    DiagramTag,
    DiagramTagAssignment,
} from '@/lib/domain/diagram-tag';
import { en } from '@/i18n/locales/en';
import { TooltipProvider } from '@/components/tooltip/tooltip';
import { TagsSection } from '../tags-section';

const {
    chartDBState,
    addTags,
    updateTag,
    removeTags,
    removeTagAssignments,
    focusOnTable,
    focusOnRelationship,
    setEditTableModeTable,
    closeAllTablesInSidebar,
    toast,
} = vi.hoisted(() => ({
    chartDBState: {
        tags: [] as DiagramTag[],
        tagAssignments: [] as DiagramTagAssignment[],
        tables: [] as DBTable[],
        relationships: [] as DBRelationship[],
        readonly: false,
        visibleTableIds: null as Set<string> | null,
    },
    addTags: vi.fn(),
    updateTag: vi.fn(),
    removeTags: vi.fn(),
    removeTagAssignments: vi.fn(),
    focusOnTable: vi.fn(),
    focusOnRelationship: vi.fn(),
    setEditTableModeTable: vi.fn(),
    closeAllTablesInSidebar: vi.fn(),
    toast: vi.fn(),
}));

vi.mock('@/lib/utils', async () => {
    const actual = (await vi.importActual('@/lib/utils')) as Record<
        string,
        unknown
    >;

    return {
        ...actual,
        generateId: () => 'generated-tag',
    };
});

vi.mock('@/hooks/use-chartdb', () => ({
    useChartDB: () => ({
        currentDiagram: { tags: chartDBState.tags },
        tables: chartDBState.tables,
        relationships: chartDBState.relationships,
        tagAssignments: chartDBState.tagAssignments,
        readonly: chartDBState.readonly,
        addTags,
        updateTag,
        removeTags,
        removeTagAssignments,
    }),
}));

vi.mock('@/hooks/use-focus-on', () => ({
    useFocusOn: () => ({ focusOnTable, focusOnRelationship }),
}));

vi.mock('@/hooks/use-canvas', () => ({
    useCanvas: () => ({ setEditTableModeTable }),
}));

vi.mock('@/hooks/use-layout', () => ({
    useLayout: () => ({ closeAllTablesInSidebar }),
}));

vi.mock('@/pages/editor-page/canvas/use-canvas-filter-visibility', () => ({
    useCanvasFilterVisibility: () =>
        chartDBState.visibleTableIds
            ? {
                  visibleTableIds: chartDBState.visibleTableIds,
                  visibleFieldIds: null,
                  visibleRelationshipIds: new Set<string>(),
              }
            : null,
}));

vi.mock('@/components/toast/use-toast', () => ({
    useToast: () => ({ toast }),
}));

vi.mock('react-i18next', () => ({
    useTranslation: () => ({
        t: (key: string, values?: Record<string, unknown>) => {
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

            if (typeof current !== 'string') {
                return key;
            }

            return current.replace(/\{\{(\w+)\}\}/g, (_, name: string) =>
                String(values?.[name] ?? '')
            );
        },
    }),
}));

const field = (id: string, name: string): DBField =>
    ({
        id,
        name,
        type: { id: 'text', name: 'text' },
        primaryKey: false,
        unique: false,
        nullable: true,
        createdAt: 1,
    }) as DBField;

const table = (overrides: Partial<DBTable>): DBTable =>
    ({
        id: 'table-users',
        name: 'users',
        x: 0,
        y: 0,
        fields: [field('field-email', 'email')],
        indexes: [],
        color: '#fff',
        isView: false,
        createdAt: 1,
        ...overrides,
    }) as DBTable;

const seedUsedTag = (): void => {
    chartDBState.tags = [{ id: 'tag-backend', name: 'Backend' }];
    chartDBState.tables = [
        table({ id: 'table-users', name: 'users' }),
        table({
            id: 'table-orders',
            name: 'orders',
            fields: [field('field-user-id', 'user_id')],
        }),
    ];
    chartDBState.relationships = [
        {
            id: 'rel-1',
            name: 'orders_user',
            sourceTableId: 'table-orders',
            targetTableId: 'table-users',
            sourceFieldId: 'field-user-id',
            targetFieldId: 'field-email',
            sourceCardinality: 'many',
            targetCardinality: 'one',
            createdAt: 1,
        } as DBRelationship,
    ];
    chartDBState.tagAssignments = [
        {
            id: 'as-table',
            tagId: 'tag-backend',
            targetType: 'table',
            targetId: 'table-users',
        },
        {
            id: 'as-field',
            tagId: 'tag-backend',
            targetType: 'field',
            targetId: 'field-email',
        },
    ];
};

describe('TagsSection', () => {
    beforeEach(() => {
        chartDBState.tags = [];
        chartDBState.tagAssignments = [];
        chartDBState.tables = [];
        chartDBState.relationships = [];
        chartDBState.readonly = false;
        chartDBState.visibleTableIds = null;
        addTags.mockReset();
        updateTag.mockReset();
        removeTags.mockReset();
        removeTagAssignments.mockReset();
        focusOnTable.mockReset();
        focusOnRelationship.mockReset();
        setEditTableModeTable.mockReset();
        closeAllTablesInSidebar.mockReset();
        toast.mockReset();
        addTags.mockResolvedValue(true);
        updateTag.mockResolvedValue(true);
        removeTags.mockResolvedValue(undefined);
        removeTagAssignments.mockResolvedValue(undefined);
    });

    it('explains an empty diagram and creates a tag without assigning it', async () => {
        const user = userEvent.setup();
        render(
            <TooltipProvider>
                <TagsSection />
            </TooltipProvider>
        );

        expect(screen.getByText('No tags')).toBeInTheDocument();
        expect(
            screen.getByText(/label tables, views, fields, and relationships/i)
        ).toBeInTheDocument();

        await user.click(screen.getAllByRole('button', { name: 'Add tag' })[0]);
        await user.type(
            screen.getByRole('textbox', { name: 'Tag name' }),
            '  Backend  '
        );
        await user.click(screen.getByRole('button', { name: 'Create' }));

        expect(addTags).toHaveBeenCalledWith([
            { id: 'generated-tag', name: 'Backend' },
        ]);
        expect(chartDBState.tagAssignments).toEqual([]);
    });

    it('shows a filtered empty state and a duplicate-name error', async () => {
        const user = userEvent.setup();
        chartDBState.tags = [
            { id: 'tag-backend', name: 'Backend' },
            { id: 'tag-api', name: 'API' },
        ];
        render(
            <TooltipProvider>
                <TagsSection />
            </TooltipProvider>
        );

        await user.type(
            screen.getByRole('textbox', { name: 'Search tags' }),
            'missing'
        );
        expect(
            screen.getByText('No tags found matching your filter.')
        ).toBeInTheDocument();
        await user.click(screen.getByRole('button', { name: 'Clear Filter' }));
        expect(screen.getByText('API')).toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: 'Add tag' }));
        const input = screen.getByRole('textbox', { name: 'Tag name' });
        await user.type(input, 'backend');

        expect(
            screen.getByText('A tag with this name already exists.')
        ).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Create' })).toBeDisabled();
        expect(addTags).not.toHaveBeenCalled();
        expect(input).toHaveValue('backend');
    });

    it('closes the create dialog on Escape without creating a tag', async () => {
        const user = userEvent.setup();
        chartDBState.tags = [{ id: 'tag-backend', name: 'Backend' }];
        render(
            <TooltipProvider>
                <TagsSection />
            </TooltipProvider>
        );

        await user.click(screen.getByRole('button', { name: 'Add tag' }));
        const input = screen.getByRole('textbox', { name: 'Tag name' });
        await user.type(input, 'API');
        await user.keyboard('{Escape}');

        expect(addTags).not.toHaveBeenCalled();
        expect(
            screen.queryByRole('textbox', { name: 'Tag name' })
        ).not.toBeInTheDocument();
    });

    it('lists assignments, locates a visible field, and unlinks one assignment', async () => {
        const user = userEvent.setup({
            pointerEventsCheck: PointerEventsCheckLevel.Never,
        });
        seedUsedTag();
        render(
            <TooltipProvider>
                <TagsSection />
            </TooltipProvider>
        );

        expect(screen.getByLabelText('2 assignments')).toHaveTextContent('2');
        await user.click(screen.getByText('Backend'));

        expect(screen.getByText('users')).toBeInTheDocument();
        expect(screen.getByText('users.email')).toBeInTheDocument();

        await user.click(
            screen.getByRole('button', { name: 'Locate users.email' })
        );
        expect(focusOnTable).toHaveBeenCalledWith('table-users');
        expect(setEditTableModeTable).toHaveBeenCalledWith({
            tableId: 'table-users',
            fieldId: 'field-email',
        });

        await user.click(
            screen.getByRole('button', {
                name: 'Remove assignment from users.email',
            })
        );
        expect(removeTagAssignments).toHaveBeenCalledWith(['as-field']);
        expect(removeTags).not.toHaveBeenCalled();
    });

    it('asks for confirmation before deleting a used tag and deletes an unused tag immediately', async () => {
        const user = userEvent.setup({
            pointerEventsCheck: PointerEventsCheckLevel.Never,
        });
        seedUsedTag();
        const { rerender } = render(
            <TooltipProvider>
                <TagsSection />
            </TooltipProvider>
        );

        await user.click(screen.getByRole('button', { name: 'Tag actions' }));
        await user.click(screen.getByRole('menuitem', { name: 'Delete tag' }));

        expect(
            screen.getByText(/will be deleted, along with 2 assignments/i)
        ).toBeInTheDocument();
        await user.click(screen.getByRole('button', { name: 'Delete tag' }));
        expect(removeTags).toHaveBeenCalledWith(['tag-backend']);

        removeTags.mockClear();
        chartDBState.tags = [{ id: 'tag-api', name: 'API' }];
        chartDBState.tagAssignments = [];
        rerender(
            <TooltipProvider>
                <TagsSection />
            </TooltipProvider>
        );

        await user.click(screen.getByRole('button', { name: 'Tag actions' }));
        await user.click(screen.getByRole('menuitem', { name: 'Delete tag' }));
        expect(removeTags).toHaveBeenCalledWith(['tag-api']);
    });

    it('hides mutation controls for a read-only diagram', () => {
        chartDBState.readonly = true;
        chartDBState.tags = [{ id: 'tag-backend', name: 'Backend' }];
        render(
            <TooltipProvider>
                <TagsSection />
            </TooltipProvider>
        );

        expect(
            screen.queryByRole('button', { name: 'Add tag' })
        ).not.toBeInTheDocument();
        expect(
            screen.queryByRole('button', { name: 'Tag actions' })
        ).not.toBeInTheDocument();
        expect(
            screen.getByRole('textbox', { name: 'Search tags' })
        ).toBeEnabled();
    });

    it('toasts when the assigned table is hidden by the current canvas filter', async () => {
        const user = userEvent.setup({
            pointerEventsCheck: PointerEventsCheckLevel.Never,
        });
        seedUsedTag();
        chartDBState.visibleTableIds = new Set(['table-orders']);
        render(
            <TooltipProvider>
                <TagsSection />
            </TooltipProvider>
        );

        await user.click(screen.getByText('Backend'));
        await user.click(
            screen.getByRole('button', { name: /^Locate users$/ })
        );

        expect(focusOnTable).not.toHaveBeenCalled();
        expect(toast).toHaveBeenCalledWith(
            expect.objectContaining({
                title: 'users is hidden by the current filters.',
            })
        );
    });
});
