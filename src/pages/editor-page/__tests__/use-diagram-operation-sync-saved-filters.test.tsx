import 'fake-indexeddb/auto';
import { EventEmitter } from 'ahooks/lib/useEventEmitter';
import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { ChartDBEvent } from '@/context/chartdb-context/chartdb-context';
import type { DiagramSavedFilter } from '@/lib/domain/diagram-saved-filter';
import { createFilterGroup } from '@/lib/domain/filter-expression';
import {
    outboundReplayDepthRef,
    remoteSyncDepthRef,
} from '@/lib/realtime/diagram-sync-state';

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
        currentDiagram: { id: '42', name: 'Filtered', savedFilters: [] },
    }),
}));

vi.mock('@/lib/api/diagrams', () => ({
    postDiagramOperations: (...args: unknown[]) =>
        harness.postDiagramOperations(...args),
}));

vi.mock('@/lib/diagram-autosave/diagram-autosave-controller', () => ({
    notifyDuplicateTagNameConflict: vi.fn(),
    notifySavedFilterConflict: vi.fn(),
}));

import {
    bindOnlineOperationQueue,
    openOnlineOperationDatabase,
} from '@/lib/diagram/online-operation-queue';
import { clearPendingDiagramOperationSyncTimers } from '@/lib/realtime/diagram-sync-state';
import { useDiagramOperationSync } from '@/pages/editor-page/use-diagram-operation-sync';

const filter = (name: string): DiagramSavedFilter => ({
    id: 'filter-1',
    name,
    expression: createFilterGroup(
        'and',
        [
            {
                kind: 'condition',
                id: 'name',
                target: 'table',
                property: 'name',
                operator: 'is',
                value: 'users',
            },
        ],
        'root'
    ),
});

describe('useDiagramOperationSync saved filters', () => {
    beforeEach(() => {
        harness.postDiagramOperations.mockReset();
        harness.postDiagramOperations.mockResolvedValue({
            result: 'accepted',
            acceptedRevision: 1,
            currentRevision: 1,
            replayed: false,
            recovery: 'patch',
            actions: [],
        });
        remoteSyncDepthRef.current = 0;
        outboundReplayDepthRef.current = 0;
        clearPendingDiagramOperationSyncTimers();
        bindOnlineOperationQueue(
            openOnlineOperationDatabase(`foxaldb-sync-${crypto.randomUUID()}`)
        );
    });

    it('posts create, update, and delete with the definition baseline', async () => {
        renderHook(() => useDiagramOperationSync());
        const saved = filter('Orders');

        act(() => {
            events.emit({
                action: 'add_saved_filters',
                data: { filters: [saved] },
            });
            events.emit({
                action: 'update_saved_filter',
                data: {
                    id: saved.id,
                    filter: filter('Customers'),
                    baseDefinitionHash: 'a'.repeat(64),
                },
            });
            events.emit({
                action: 'remove_saved_filters',
                data: {
                    savedFilterIds: [saved.id],
                    baseDefinitionHashes: { [saved.id]: 'b'.repeat(64) },
                    baseDefinitions: { [saved.id]: '{"name":"Customers"}' },
                },
            });
        });

        await waitFor(() => {
            expect(harness.postDiagramOperations).toHaveBeenCalledTimes(3);
        });

        const actions = harness.postDiagramOperations.mock.calls.map(
            (call) =>
                (
                    call[1] as {
                        actions: {
                            action: string;
                            data: Record<string, unknown>;
                        }[];
                    }
                ).actions[0]
        );

        expect(actions.map((action) => action?.action)).toEqual([
            'add_saved_filters',
            'update_saved_filter',
            'remove_saved_filters',
        ]);
        expect(actions[1]?.data.baseDefinitionHash).toBe('a'.repeat(64));
        expect(actions[2]?.data.baseDefinitionHashes).toEqual({
            'filter-1': 'b'.repeat(64),
        });
    });
});
