import 'fake-indexeddb/auto';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ApiError } from '@/lib/api/client';
import { DatabaseType } from '@/lib/domain/database-type';
import type { Diagram } from '@/lib/domain/diagram';

const postDiagramOperations = vi.hoisted(() => vi.fn());
const fetchDiagramRevision = vi.hoisted(() => vi.fn());

vi.mock('@/lib/api/diagrams', () => ({
    postDiagramOperations: (...args: unknown[]) =>
        postDiagramOperations(...args),
    fetchDiagramRevision: (...args: unknown[]) => fetchDiagramRevision(...args),
    fetchCommittedOperations: vi.fn(),
    getDiagram: vi.fn(),
}));

import { drainOnlineOperations } from '../online-operation-drain';
import {
    bindOnlineOperationQueue,
    enqueueOnlineOperation,
    listOnlineOperations,
    openOnlineOperationDatabase,
    setOnlineOperationActor,
    type OnlineOperationTable,
} from '../online-operation-queue';
import {
    clearOnlineConfirmedDocument,
    seedOnlineConfirmedDocument,
    subscribeRenderedOnlineDocument,
} from '../online-confirmed-document';
import { getClientId } from '@/lib/realtime/client-id';

const databases: string[] = [];

const diagram = (): Diagram =>
    ({
        id: '42',
        name: 'Orders',
        databaseType: DatabaseType.POSTGRESQL,
        tables: [
            {
                id: 'users',
                name: 'users',
                x: 0,
                y: 0,
                fields: [
                    {
                        id: 'id',
                        name: 'id',
                        type: { id: 'bigint', name: 'bigint' },
                        primaryKey: true,
                        unique: true,
                        nullable: false,
                        createdAt: 1,
                    },
                ],
                indexes: [],
                color: '#fff',
                isView: false,
                createdAt: 1,
            },
        ],
        relationships: [],
        createdAt: new Date(0),
        updatedAt: new Date(0),
    }) as Diagram;

const open = (): OnlineOperationTable => {
    const name = `foxaldb-drain-${crypto.randomUUID()}`;
    databases.push(name);
    const table = openOnlineOperationDatabase(name);
    bindOnlineOperationQueue(table);
    return table;
};

afterEach(async () => {
    bindOnlineOperationQueue(null);
    setOnlineOperationActor(null);
    clearOnlineConfirmedDocument();
    postDiagramOperations.mockReset();
    fetchDiagramRevision.mockReset();
    await Promise.all(
        databases.splice(0).map((name) => indexedDB.deleteDatabase(name))
    );
});

describe('online operation drain', () => {
    it('retries an interrupted in-flight operation with its original id and payload', async () => {
        const table = open();
        const ownerId = getClientId();
        setOnlineOperationActor({ diagramId: '42', userId: '7' });
        const stored = await enqueueOnlineOperation(table, {
            diagramId: '42',
            userId: '7',
            ownerId,
            coalesceKey: null,
            actions: [
                {
                    action: 'add_field',
                    data: {
                        tableId: 'users',
                        field: { id: 'email', name: 'email' },
                    },
                },
            ],
            now: 1,
        });
        await table.update(stored.sequence ?? 0, { status: 'inflight' });
        postDiagramOperations.mockResolvedValue({
            result: 'accepted',
            clientOperationId: stored.clientOperationId,
            acceptedRevision: 2,
            currentRevision: 2,
            currentContentHash: 'hash',
            replayed: true,
            recovery: 'patch',
            actions: stored.actions,
        });

        await drainOnlineOperations('42', { immediate: true });

        expect(postDiagramOperations).toHaveBeenCalledTimes(1);
        expect(postDiagramOperations.mock.calls[0]?.[1]).toEqual({
            clientOperationId: stored.clientOperationId,
            clientId: ownerId,
            actions: stored.actions,
        });
    });

    it('drops a rejected field and keeps an unrelated queued edit', async () => {
        const table = open();
        const ownerId = getClientId();
        setOnlineOperationActor({ diagramId: '42', userId: '7' });
        seedOnlineConfirmedDocument({
            diagramId: '42',
            userId: '7',
            diagram: diagram(),
            revision: 1,
            contentHash: 'hash',
        });
        fetchDiagramRevision.mockResolvedValue({
            revision: 1,
            contentHash: 'hash',
        });
        const rendered: Diagram[] = [];
        const unsubscribe = subscribeRenderedOnlineDocument((next) => {
            rendered.push(next.diagram);
        });
        await enqueueOnlineOperation(table, {
            diagramId: '42',
            userId: '7',
            ownerId,
            coalesceKey: null,
            actions: [
                {
                    action: 'add_field',
                    data: {
                        tableId: 'users',
                        field: { id: 'ghost', name: 'ghost' },
                    },
                },
            ],
            now: 1,
        });
        await enqueueOnlineOperation(table, {
            diagramId: '42',
            userId: '7',
            ownerId,
            coalesceKey: null,
            actions: [
                {
                    action: 'update_table',
                    data: {
                        id: 'users',
                        table: { name: 'accounts' },
                    },
                },
            ],
            now: 2,
        });
        postDiagramOperations
            .mockRejectedValueOnce(
                new ApiError('rejected', 422, { code: 'invalid_field' })
            )
            .mockResolvedValueOnce({
                result: 'accepted',
                acceptedRevision: 2,
                currentRevision: 2,
                currentContentHash: 'hash-2',
                replayed: false,
                recovery: 'patch',
                actions: [
                    {
                        action: 'update_table',
                        data: {
                            id: 'users',
                            table: { name: 'accounts' },
                        },
                    },
                ],
            });

        try {
            await drainOnlineOperations('42', { immediate: true });
        } finally {
            unsubscribe();
        }

        const rolledBack = rendered.find((item) =>
            item.tables?.some((table) => table.name === 'accounts')
        );
        const fields = rolledBack?.tables?.[0]?.fields ?? [];

        expect(fields.map((field) => field.id)).not.toContain('ghost');
        expect(rolledBack?.tables?.[0]?.name).toBe('accounts');
    });

    it('keeps an accepted field removal and still sends the next queued edit', async () => {
        const table = open();
        const ownerId = getClientId();
        setOnlineOperationActor({ diagramId: '42', userId: '7' });
        seedOnlineConfirmedDocument({
            diagramId: '42',
            userId: '7',
            diagram: diagram(),
            revision: 1,
            contentHash: 'hash',
        });
        fetchDiagramRevision.mockResolvedValue({
            revision: 1,
            contentHash: 'hash',
        });
        const removal = await enqueueOnlineOperation(table, {
            diagramId: '42',
            userId: '7',
            ownerId,
            coalesceKey: null,
            actions: [
                {
                    action: 'remove_field',
                    data: { tableId: 'users', fieldId: 'gone' },
                },
            ],
            now: 1,
        });
        await enqueueOnlineOperation(table, {
            diagramId: '42',
            userId: '7',
            ownerId,
            coalesceKey: null,
            actions: [
                {
                    action: 'update_table',
                    data: {
                        id: 'users',
                        table: { name: 'accounts' },
                    },
                },
            ],
            now: 2,
        });
        postDiagramOperations
            .mockResolvedValueOnce({
                result: 'accepted',
                acceptedRevision: 2,
                currentRevision: 2,
                currentContentHash: 'hash',
                replayed: true,
                recovery: 'patch',
                actions: [
                    {
                        action: 'remove_field',
                        data: {
                            tableId: 'users',
                            fieldId: 'gone',
                            indexes: [],
                        },
                    },
                ],
            })
            .mockResolvedValueOnce({
                result: 'accepted',
                acceptedRevision: 3,
                currentRevision: 3,
                currentContentHash: 'hash-3',
                replayed: false,
                recovery: 'patch',
                actions: [
                    {
                        action: 'update_table',
                        data: {
                            id: 'users',
                            table: { name: 'accounts' },
                        },
                    },
                ],
            });

        await drainOnlineOperations('42', { immediate: true });

        const rows = await listOnlineOperations(table, '42');
        const storedRemoval = rows.find(
            (row) => row.sequence === removal.sequence
        );

        expect(storedRemoval?.status).toBe('accepted');
        expect(storedRemoval?.acceptedRevision).toBe(2);
        expect(postDiagramOperations).toHaveBeenCalledTimes(2);
        expect(postDiagramOperations.mock.calls[1]?.[1]).toMatchObject({
            actions: [{ action: 'update_table' }],
        });
    });
});
