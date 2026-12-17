import 'fake-indexeddb/auto';
import { EventEmitter } from 'ahooks/lib/useEventEmitter';
import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { ChartDBEvent } from '@/context/chartdb-context/chartdb-context';
import {
    outboundReplayDepthRef,
    remoteSyncDepthRef,
} from '@/lib/realtime/diagram-sync-state';
import type { DiagramTag } from '@/lib/domain/diagram-tag';

const harness = vi.hoisted(() => ({
    onlineId: '42' as string | null,
    postDiagramOperations: vi.fn(),
    notifyDuplicateTagNameConflict: vi.fn(),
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
    useOnlineDiagramId: () => harness.onlineId,
}));

vi.mock('@/hooks/use-chartdb', () => ({
    useChartDB: () => ({
        events,
        currentDiagram: { id: '42', name: 'Tagged', tags: [] },
    }),
}));

vi.mock('@/lib/api/diagrams', () => ({
    postDiagramOperations: (...args: unknown[]) =>
        harness.postDiagramOperations(...args),
}));

vi.mock('@/lib/diagram-autosave/diagram-autosave-controller', () => ({
    notifyDuplicateTagNameConflict: () =>
        harness.notifyDuplicateTagNameConflict(),
    notifySavedFilterConflict: vi.fn(),
}));

import { ApiError } from '@/lib/api/client';
import {
    bindOnlineOperationQueue,
    openOnlineOperationDatabase,
} from '@/lib/diagram/online-operation-queue';
import { clearPendingDiagramOperationSyncTimers } from '@/lib/realtime/diagram-sync-state';
import { useDiagramOperationSync } from '@/pages/editor-page/use-diagram-operation-sync';

const tag = (id: string): DiagramTag => ({
    id,
    name: 'Backend',
});

describe('useDiagramOperationSync tags', () => {
    beforeEach(() => {
        harness.onlineId = '42';
        harness.postDiagramOperations.mockReset();
        harness.postDiagramOperations.mockResolvedValue({
            result: 'accepted',
            acceptedRevision: 1,
            currentRevision: 1,
            replayed: false,
            recovery: 'patch',
            actions: [],
        });
        harness.notifyDuplicateTagNameConflict.mockReset();
        remoteSyncDepthRef.current = 0;
        outboundReplayDepthRef.current = 0;
        clearPendingDiagramOperationSyncTimers();
        bindOnlineOperationQueue(
            openOnlineOperationDatabase(`foxaldb-sync-${crypto.randomUUID()}`)
        );
    });

    it('does not post operations for a device diagram', () => {
        harness.onlineId = null;
        renderHook(() => useDiagramOperationSync());

        act(() => {
            events.emit({
                action: 'add_tags',
                data: { tags: [tag('tag-backend')] },
            });
        });

        expect(harness.postDiagramOperations).not.toHaveBeenCalled();
    });

    it('posts a user mutation while a remote operation is being applied', async () => {
        remoteSyncDepthRef.current = 1;
        renderHook(() => useDiagramOperationSync());

        act(() => {
            events.emit({
                action: 'add_tags',
                data: { tags: [tag('tag-backend')] },
            });
        });

        await waitFor(() => {
            expect(harness.postDiagramOperations).toHaveBeenCalledTimes(1);
        });
    });

    it('posts add_field while a remote operation is being applied', async () => {
        remoteSyncDepthRef.current = 1;
        renderHook(() => useDiagramOperationSync());

        act(() => {
            for (let index = 0; index < 5; index += 1) {
                events.emit({
                    action: 'add_field',
                    data: {
                        tableId: 'table-1',
                        field: {
                            id: `field-${index}`,
                            name: `field_${index}`,
                            type: { id: 'text', name: 'text' },
                            primaryKey: false,
                            unique: false,
                            nullable: true,
                            createdAt: index,
                        },
                        fields: [],
                    },
                });
            }
        });

        await waitFor(() => {
            expect(harness.postDiagramOperations).toHaveBeenCalledTimes(5);
        });

        const postedIds = harness.postDiagramOperations.mock.calls.map(
            (call) => {
                const body = call[1] as {
                    actions: { data: { field: { id: string } } }[];
                };
                return body.actions[0]?.data.field.id;
            }
        );
        expect(postedIds).toEqual([
            'field-0',
            'field-1',
            'field-2',
            'field-3',
            'field-4',
        ]);
    });

    it('does not post add_field during outbound undo replay', async () => {
        outboundReplayDepthRef.current = 1;
        renderHook(() => useDiagramOperationSync());

        act(() => {
            events.emit({
                action: 'add_field',
                data: {
                    tableId: 'table-1',
                    field: {
                        id: 'field-undo',
                        name: 'field_undo',
                        type: { id: 'text', name: 'text' },
                        primaryKey: false,
                        unique: false,
                        nullable: true,
                        createdAt: 1,
                    },
                    fields: [],
                },
            });
        });

        await Promise.resolve();
        expect(harness.postDiagramOperations).not.toHaveBeenCalled();
        outboundReplayDepthRef.current = 0;
    });

    it('posts update_tag with the name only', async () => {
        renderHook(() => useDiagramOperationSync());

        act(() => {
            events.emit({
                action: 'update_tag',
                data: {
                    id: 'tag-backend',
                    tag: { name: 'API' },
                },
            });
        });

        expect(harness.postDiagramOperations).not.toHaveBeenCalled();

        await waitFor(() => {
            expect(harness.postDiagramOperations).toHaveBeenCalledWith(
                '42',
                expect.objectContaining({
                    clientOperationId: expect.any(String),
                    clientId: expect.any(String),
                    actions: [
                        {
                            action: 'update_tag',
                            data: {
                                id: 'tag-backend',
                                attributes: { name: 'API' },
                            },
                        },
                    ],
                })
            );
        });
        const body = harness.postDiagramOperations.mock.calls[0]?.[1] as {
            actions: { data: Record<string, unknown> }[];
        };
        expect(body.actions[0]?.data).not.toHaveProperty('selectedTagIds');
        expect(body.actions[0]?.data).not.toHaveProperty('matchMode');
        expect(body.actions[0]?.data.attributes).not.toHaveProperty('color');
    });

    it('does not post an empty tag update', async () => {
        vi.useFakeTimers({
            toFake: [
                'setTimeout',
                'clearTimeout',
                'setInterval',
                'clearInterval',
            ],
        });
        renderHook(() => useDiagramOperationSync());

        act(() => {
            events.emit({
                action: 'update_tag',
                data: { id: 'tag-backend', tag: { name: '   ' } },
            });
        });

        await act(async () => {
            await vi.advanceTimersByTimeAsync(150);
        });

        expect(harness.postDiagramOperations).not.toHaveBeenCalled();
        vi.useRealTimers();
    });

    it('posts a tag assignment only after the earlier operation settles', async () => {
        let releaseTable: (() => void) | undefined;
        harness.postDiagramOperations.mockImplementation(
            (_diagramId: string, body: { actions: { action: string }[] }) => {
                if (body.actions[0]?.action === 'add_tags') {
                    return new Promise((resolve) => {
                        releaseTable = () =>
                            resolve({
                                result: 'accepted',
                                acceptedRevision: 1,
                            });
                    });
                }

                return Promise.resolve({
                    result: 'accepted',
                    acceptedRevision: 2,
                });
            }
        );

        renderHook(() => useDiagramOperationSync());

        await act(async () => {
            events.emit({
                action: 'add_tags',
                data: { tags: [tag('tag-backend')] },
            });
            events.emit({
                action: 'add_tag_assignments',
                data: {
                    assignments: [
                        {
                            id: 'as-1',
                            tagId: 'tag-backend',
                            targetType: 'table',
                            targetId: 'table-users',
                        },
                    ],
                },
            });
            await Promise.resolve();
        });

        await waitFor(() => {
            expect(harness.postDiagramOperations).toHaveBeenCalledTimes(1);
        });
        expect(harness.postDiagramOperations.mock.calls[0]?.[1]).toMatchObject({
            actions: [{ action: 'add_tags' }],
        });

        await act(async () => {
            releaseTable?.();
        });

        await waitFor(() => {
            expect(harness.postDiagramOperations).toHaveBeenCalledTimes(2);
        });
        expect(harness.postDiagramOperations.mock.calls[1]?.[1]).toMatchObject({
            actions: [{ action: 'add_tag_assignments' }],
        });
    });

    it('notifies and reconciles when a duplicate tag operation is rejected', async () => {
        harness.postDiagramOperations.mockRejectedValue(
            new ApiError('duplicate', 422, { code: 'duplicate_tag_name' })
        );

        renderHook(() => useDiagramOperationSync());

        await act(async () => {
            events.emit({
                action: 'add_tags',
                data: { tags: [tag('tag-backend')] },
            });
            await Promise.resolve();
        });

        await waitFor(() => {
            expect(
                harness.notifyDuplicateTagNameConflict
            ).toHaveBeenCalledTimes(1);
        });
    });
});
