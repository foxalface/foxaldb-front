import React, { useState } from 'react';
import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DatabaseType } from '@/lib/domain/database-type';
import type { Diagram } from '@/lib/domain/diagram';
import type { DBField } from '@/lib/domain/db-field';
import { DiagramLocationProvider } from '@/context/diagram-location-context/diagram-location-provider';
import { RedoUndoStackProvider } from '@/context/history-context/redo-undo-stack-provider';
import { HistoryProvider } from '@/context/history-context/history-provider';
import { useChartDB } from '@/hooks/use-chartdb';
import { deviceDiagramLocation } from '@/lib/diagram/diagram-location';

const updateDiagram = vi.fn();
const updateTable = vi.fn();
const getTable = vi.fn();

vi.mock('@/context/diff-context/use-diff', () => ({
    useDiff: () => ({
        hasDiff: false,
        events: {
            useSubscription: () => undefined,
        },
    }),
}));

vi.mock('@/hooks/use-storage', () => ({
    useStorage: () => ({
        updateDiagram,
        updateTable,
        getTable,
    }),
}));

import { ChartDBProvider } from '../chartdb-provider';

const originalField: DBField = {
    id: 'field-1',
    name: 'id',
    type: { id: 'text', name: 'text' },
    primaryKey: false,
    unique: false,
    nullable: true,
    createdAt: 1,
};

const diagram = (): Diagram =>
    ({
        id: 'local-1',
        name: 'Device',
        databaseType: DatabaseType.GENERIC,
        tables: [
            {
                id: 'table-1',
                name: 'users',
                x: 0,
                y: 0,
                fields: [originalField],
                indexes: [],
                color: '#8eb7ff',
                isView: false,
                createdAt: 1,
            },
        ],
        relationships: [],
        dependencies: [],
        areas: [],
        customTypes: [],
        notes: [],
        createdAt: new Date('2026-01-01T00:00:00.000Z'),
        updatedAt: new Date('2026-01-01T00:00:00.000Z'),
    }) as Diagram;

interface PendingWrite {
    fieldIds: string[];
    release: () => void;
}

const Probe: React.FC = () => {
    const { loadDiagramFromData, createField, events, tables } = useChartDB();
    const [fieldListLengths, setFieldListLengths] = useState<number[]>([]);
    const table = tables.find((item) => item.id === 'table-1');

    events.useSubscription((event) => {
        if (event.action !== 'add_field') {
            return;
        }

        setFieldListLengths((current) => [
            ...current,
            event.data.fields.length,
        ]);
    });

    return (
        <div>
            <p data-testid="count">{String(table?.fields.length ?? 0)}</p>
            <p data-testid="lists">{fieldListLengths.join(',')}</p>
            <button
                type="button"
                onClick={() => loadDiagramFromData(diagram())}
            >
                load
            </button>
            <button
                type="button"
                onClick={() => {
                    void Promise.all(
                        Array.from({ length: 5 }, () => createField('table-1'))
                    );
                }}
            >
                add-five
            </button>
        </div>
    );
};

describe('field creation persistence', () => {
    const pending: PendingWrite[] = [];
    let storedFieldIds: string[] = [];

    beforeEach(() => {
        pending.splice(0, pending.length);
        storedFieldIds = [];
        updateDiagram.mockReset();
        updateDiagram.mockResolvedValue(undefined);
        getTable.mockReset();
        getTable.mockResolvedValue({
            id: 'table-1',
            fields: [originalField],
        });
        updateTable.mockReset();
        updateTable.mockImplementation(
            async ({
                attributes,
            }: {
                attributes: { fields?: { id: string }[] };
            }) => {
                const fieldIds = (attributes.fields ?? []).map(
                    (field) => field.id
                );
                await new Promise<void>((resolve) => {
                    pending.push({ fieldIds, release: resolve });
                });
                storedFieldIds = fieldIds;
            }
        );
    });

    it('keeps every rapid field in the editor, the emitted snapshot, and the last write', async () => {
        const user = userEvent.setup();
        render(
            <DiagramLocationProvider
                initialLocation={deviceDiagramLocation('local-1')}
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

        await user.click(screen.getByRole('button', { name: 'load' }));
        await user.click(screen.getByRole('button', { name: 'add-five' }));

        await waitFor(() => {
            expect(screen.getByTestId('count')).toHaveTextContent('6');
        });

        await waitFor(() => {
            expect(pending.length).toBeGreaterThan(0);
        });

        for (
            let guard = 0;
            guard < 20 && storedFieldIds.length < 6;
            guard += 1
        ) {
            const next = pending.pop();

            if (!next) {
                await Promise.resolve();
                continue;
            }

            await act(async () => {
                next.release();
                await Promise.resolve();
                await Promise.resolve();
            });
        }

        expect(screen.getByTestId('lists').textContent).toBe('2,3,4,5,6');
        expect(storedFieldIds).toHaveLength(6);
        expect(new Set(storedFieldIds).size).toBe(6);
    });
});
