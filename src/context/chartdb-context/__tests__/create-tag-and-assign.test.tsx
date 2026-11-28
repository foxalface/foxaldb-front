import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ChartDBProvider } from '@/context/chartdb-context/chartdb-provider';
import { DiagramLocationProvider } from '@/context/diagram-location-context/diagram-location-provider';
import { HistoryProvider } from '@/context/history-context/history-provider';
import { RedoUndoStackProvider } from '@/context/history-context/redo-undo-stack-provider';
import { useChartDB } from '@/hooks/use-chartdb';
import { useHistory } from '@/hooks/use-history';
import { DatabaseType } from '@/lib/domain/database-type';
import type { Diagram } from '@/lib/domain/diagram';
import type { DBField } from '@/lib/domain/db-field';
import type { DBTable } from '@/lib/domain/db-table';
import { deviceDiagramLocation } from '@/lib/diagram/diagram-location';
import { storageInitialValue } from '@/context/storage-context/storage-context';

const storage = {
    ...storageInitialValue,
    addTag: vi.fn(),
    addTagAssignment: vi.fn(),
    createTagAndAssign: vi.fn(),
    updateDiagram: vi.fn(),
    deleteTag: vi.fn(),
    deleteTagAssignment: vi.fn(),
};

vi.mock('@/hooks/use-storage', () => ({
    useStorage: () => storage,
}));

vi.mock('@/context/diff-context/use-diff', () => ({
    useDiff: () => ({
        hasDiff: false,
        events: { useSubscription: () => undefined },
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

const diagram = (): Diagram => ({
    id: 'diagram-1',
    name: 'Tags',
    databaseType: DatabaseType.GENERIC,
    createdAt: new Date(0),
    updatedAt: new Date(0),
    tables: [table({ id: 'table-users', name: 'users' })],
    relationships: [],
    tags: [{ id: 'tag-backend', name: 'Backend' }],
    tagAssignments: [],
});

const batchEvents: string[] = [];

const Probe: React.FC = () => {
    const { currentDiagram, loadDiagramFromData, createTagAndAssign } =
        useChartDB();
    const { undo, redo } = useHistory();
    const { events } = useChartDB();
    const [actions, setActions] = React.useState<string[]>([]);

    events.useSubscription((event) => {
        setActions((current) => [...current, event.action]);
        if (event.action === 'apply_operation_batch') {
            batchEvents.push(
                event.data.actions.map((item) => item.action).join('+')
            );
        }
    });

    return (
        <div>
            <p data-testid="tags">
                {(currentDiagram.tags ?? []).map((tag) => tag.id).join(',')}
            </p>
            <p data-testid="assignments">
                {(currentDiagram.tagAssignments ?? [])
                    .map((assignment) => assignment.id)
                    .join(',')}
            </p>
            <p data-testid="actions">{actions.join(',')}</p>
            <p data-testid="batches">{batchEvents.join('|')}</p>
            <button
                type="button"
                onClick={() => loadDiagramFromData(diagram())}
            >
                load
            </button>
            <button
                type="button"
                onClick={() =>
                    void createTagAndAssign({
                        tag: { id: 'tag-new', name: 'API' },
                        assignment: {
                            id: 'as-new',
                            tagId: 'tag-new',
                            targetType: 'table',
                            targetId: 'table-users',
                        },
                    })
                }
            >
                create
            </button>
            <button
                type="button"
                onClick={() =>
                    void createTagAndAssign({
                        tag: { id: 'tag-new', name: 'Backend' },
                        assignment: {
                            id: 'as-new',
                            tagId: 'tag-new',
                            targetType: 'table',
                            targetId: 'table-users',
                        },
                    })
                }
            >
                reject
            </button>
            <button
                type="button"
                onClick={() =>
                    void createTagAndAssign({
                        tag: { id: 'tag-new', name: 'Ops' },
                        assignment: {
                            id: 'as-new',
                            tagId: 'tag-new',
                            targetType: 'table',
                            targetId: 'missing-table',
                        },
                    })
                }
            >
                invalid-target
            </button>
            <button type="button" onClick={() => void undo()}>
                undo
            </button>
            <button type="button" onClick={() => void redo()}>
                redo
            </button>
        </div>
    );
};

const renderEditor = () =>
    render(
        <DiagramLocationProvider
            initialLocation={deviceDiagramLocation('diagram-1')}
        >
            <RedoUndoStackProvider>
                <ChartDBProvider>
                    <HistoryProvider>
                        <Probe />
                    </HistoryProvider>
                </ChartDBProvider>
            </RedoUndoStackProvider>
        </DiagramLocationProvider>
    );

describe('createTagAndAssign', () => {
    beforeEach(() => {
        batchEvents.length = 0;
        vi.clearAllMocks();
        storage.createTagAndAssign.mockResolvedValue(undefined);
    });

    it('persists atomically and emits one authoritative batch', async () => {
        const user = userEvent.setup();
        renderEditor();
        await user.click(screen.getByRole('button', { name: 'load' }));

        await user.click(screen.getByRole('button', { name: 'create' }));

        expect(storage.createTagAndAssign).toHaveBeenCalledTimes(1);
        expect(storage.addTag).not.toHaveBeenCalled();
        expect(storage.addTagAssignment).not.toHaveBeenCalled();
        expect(screen.getByTestId('tags').textContent).toContain('tag-new');
        expect(screen.getByTestId('assignments').textContent).toBe('as-new');
        expect(screen.getByTestId('batches').textContent).toBe(
            'add_tags+add_tag_assignments'
        );
        expect(screen.getByTestId('actions').textContent).not.toContain(
            'add_tags,'
        );
    });

    it('rejects duplicates and invalid targets without local or storage writes', async () => {
        const user = userEvent.setup();
        renderEditor();
        await user.click(screen.getByRole('button', { name: 'load' }));
        const tagsBefore = screen.getByTestId('tags').textContent;

        await user.click(screen.getByRole('button', { name: 'reject' }));
        expect(storage.createTagAndAssign).not.toHaveBeenCalled();
        expect(screen.getByTestId('tags').textContent).toBe(tagsBefore);
        expect(screen.getByTestId('assignments').textContent).toBe('');
        expect(screen.getByTestId('actions').textContent).not.toContain(
            'apply_operation_batch'
        );

        batchEvents.length = 0;
        await user.click(
            screen.getByRole('button', { name: 'invalid-target' })
        );
        expect(storage.createTagAndAssign).not.toHaveBeenCalled();
        expect(screen.getByTestId('tags').textContent).toBe(tagsBefore);
        expect(screen.getByTestId('batches').textContent).toBe('');
    });

    it('undo removes the tag pair and redo restores it with one batch', async () => {
        const user = userEvent.setup();
        renderEditor();
        await user.click(screen.getByRole('button', { name: 'load' }));
        await user.click(screen.getByRole('button', { name: 'create' }));

        await user.click(screen.getByRole('button', { name: 'undo' }));

        expect(screen.getByTestId('tags').textContent).toBe('tag-backend');
        expect(screen.getByTestId('assignments').textContent).toBe('');

        batchEvents.length = 0;
        await user.click(screen.getByRole('button', { name: 'redo' }));

        expect(screen.getByTestId('tags').textContent).toContain('tag-new');
        expect(screen.getByTestId('assignments').textContent).toBe('as-new');
        expect(screen.getByTestId('batches').textContent).toBe(
            'add_tags+add_tag_assignments'
        );
    });

    it('rolls back when persistence fails', async () => {
        storage.createTagAndAssign.mockRejectedValueOnce(
            new Error('duplicate_tag_name')
        );
        const user = userEvent.setup();
        renderEditor();
        await user.click(screen.getByRole('button', { name: 'load' }));
        const tagsBefore = screen.getByTestId('tags').textContent;

        await user.click(screen.getByRole('button', { name: 'create' }));

        expect(screen.getByTestId('tags').textContent).toBe(tagsBefore);
        expect(screen.getByTestId('assignments').textContent).toBe('');
        expect(screen.getByTestId('batches').textContent).toBe('');
    });
});
