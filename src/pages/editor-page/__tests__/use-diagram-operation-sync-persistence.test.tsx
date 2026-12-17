import 'fake-indexeddb/auto';
import { EventEmitter } from 'ahooks/lib/useEventEmitter';
import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { ChartDBEvent } from '@/context/chartdb-context/chartdb-context';
import { DatabaseType } from '@/lib/domain/database-type';
import {
    bindOnlineOperationQueue,
    openOnlineOperationDatabase,
} from '@/lib/diagram/online-operation-queue';
import { useDiagramOperationSync } from '../use-diagram-operation-sync';

const harness = vi.hoisted(() => ({
    postDiagramOperations: vi.fn(),
}));

const events = new EventEmitter<ChartDBEvent>();

vi.mock('@/hooks/use-auth', () => ({
    useAuth: () => ({
        isAuthenticated: true,
        isLoading: false,
        user: { id: 7 },
    }),
}));

vi.mock('@/hooks/use-diagram-access', () => ({
    useDiagramAccess: () => ({
        diagramAccess: {
            role: 'editor',
            can_edit: true,
            can_manage_members: false,
        },
    }),
}));

vi.mock('@/hooks/use-diagram-location', () => ({
    useOnlineDiagramId: () => '42',
}));

vi.mock('@/hooks/use-chartdb', () => ({
    useChartDB: () => ({
        events,
        currentDiagram: { id: '42', name: 'Online' },
    }),
}));

vi.mock('@/lib/api/diagrams', () => ({
    postDiagramOperations: (...args: unknown[]) =>
        harness.postDiagramOperations(...args),
    fetchDiagramRevision: async () => ({ revision: 1, contentHash: null }),
    fetchCommittedOperations: async () => ({
        recovery: 'patch',
        currentRevision: 1,
        actions: [],
    }),
}));

vi.mock('@/lib/diagram-autosave/diagram-autosave-controller', () => ({
    notifyDiagramSaveFailure: vi.fn(),
    notifyDuplicateTagNameConflict: vi.fn(),
    notifySavedFilterConflict: vi.fn(),
}));

harness.postDiagramOperations.mockResolvedValue({
    result: 'accepted',
    acceptedRevision: 1,
    currentRevision: 1,
    currentContentHash: null,
    replayed: false,
    recovery: 'patch',
    actions: [],
});

const indexStub = {
    id: 'ix_users_email',
    name: 'users_email',
    unique: true,
    fieldIds: ['email'],
    isPrimaryKey: false,
    createdAt: 1,
};

const persistenceEvents: readonly {
    label: string;
    event: ChartDBEvent;
    expectedActions: string[];
}[] = [
    {
        label: 'add_index batch',
        event: {
            action: 'apply_operation_batch',
            data: {
                coalesceKey: null,
                actions: [
                    {
                        action: 'add_index',
                        data: { tableId: 't1', index: indexStub },
                    },
                ],
            },
        },
        expectedActions: ['add_index'],
    },
    {
        label: 'add_check_constraint batch',
        event: {
            action: 'apply_operation_batch',
            data: {
                coalesceKey: null,
                actions: [
                    {
                        action: 'add_check_constraint',
                        data: {
                            tableId: 't1',
                            constraint: {
                                id: 'chk1',
                                name: 'positive',
                                expression: 'x > 0',
                            },
                        },
                    },
                ],
            },
        },
        expectedActions: ['add_check_constraint'],
    },
    {
        label: 'add_custom_types batch',
        event: {
            action: 'apply_operation_batch',
            data: {
                coalesceKey: null,
                actions: [
                    {
                        action: 'add_custom_types',
                        data: {
                            customTypes: [
                                { id: 'ct1', name: 'email', values: [] },
                            ],
                        },
                    },
                ],
            },
        },
        expectedActions: ['add_custom_types'],
    },
    {
        label: 'update_database batch',
        event: {
            action: 'apply_operation_batch',
            data: {
                coalesceKey: null,
                actions: [
                    {
                        action: 'update_database',
                        data: {
                            databaseType: DatabaseType.MYSQL,
                            databaseEdition: '8.0',
                        },
                    },
                ],
            },
        },
        expectedActions: ['update_database'],
    },
    {
        label: 'parentAreaId and drag-end tables in one batch',
        event: {
            action: 'apply_operation_batch',
            data: {
                coalesceKey: null,
                actions: [
                    {
                        action: 'update_table',
                        data: {
                            id: 'child',
                            table: { parentAreaId: 'area-1' },
                        },
                    },
                    {
                        action: 'update_area',
                        data: { id: 'area-1', attributes: { x: 5, y: 6 } },
                    },
                    {
                        action: 'update_table',
                        data: { id: 'child', table: { x: 100, y: 120 } },
                    },
                ],
            },
        },
        expectedActions: ['update_table', 'update_area', 'update_table'],
    },
];

describe('useDiagramOperationSync persistence', () => {
    beforeEach(() => {
        harness.postDiagramOperations.mockClear();
        bindOnlineOperationQueue(
            openOnlineOperationDatabase(`foxaldb-sync-${crypto.randomUUID()}`)
        );
    });

    it.each(persistenceEvents)(
        'posts $label through the durable queue',
        async ({ event, expectedActions }) => {
            renderHook(() => useDiagramOperationSync());

            await act(async () => {
                events.emit(event);
                await Promise.resolve();
            });

            await waitFor(() => {
                expect(harness.postDiagramOperations).toHaveBeenCalledTimes(1);
            });

            const body = harness.postDiagramOperations.mock.calls[0]?.[1] as {
                actions: { action: string }[];
            };
            expect(body.actions.map((item) => item.action)).toEqual(
                expectedActions
            );
        }
    );

    it('coalesces rapid field edits into one outbound update', async () => {
        renderHook(() => useDiagramOperationSync());

        await act(async () => {
            events.emit({
                action: 'update_field',
                data: {
                    tableId: 't1',
                    fieldId: 'f1',
                    field: { name: 'alpha' },
                },
            });
            events.emit({
                action: 'update_field',
                data: {
                    tableId: 't1',
                    fieldId: 'f1',
                    field: { name: 'omega' },
                },
            });
        });

        await waitFor(
            async () => {
                await new Promise((resolve) => {
                    setTimeout(resolve, 200);
                });
                expect(harness.postDiagramOperations).toHaveBeenCalledTimes(1);
            },
            { timeout: 3_000 }
        );

        const body = harness.postDiagramOperations.mock.calls[0]?.[1] as {
            actions: {
                action: string;
                data: { attributes: { name: string } };
            }[];
        };
        expect(body.actions[0]?.action).toBe('update_field');
        expect(body.actions[0]?.data.attributes.name).toBe('omega');
    });
});
