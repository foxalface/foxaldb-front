import 'fake-indexeddb/auto';
import { afterEach, describe, expect, it } from 'vitest';
import {
    adoptStaleOnlineOperations,
    bindOnlineOperationQueue,
    enqueueOnlineOperation,
    hasPendingAuthoritativeOperations,
    listOnlineOperations,
    openOnlineOperationDatabase,
    registerOperationFlusher,
    type OnlineOperationTable,
} from '../online-operation-queue';

const databases: string[] = [];

const open = (): OnlineOperationTable => {
    const name = `foxaldb-queue-${crypto.randomUUID()}`;
    databases.push(name);
    return openOnlineOperationDatabase(name);
};

afterEach(async () => {
    await Promise.all(
        databases.splice(0).map((name) => indexedDB.deleteDatabase(name))
    );
});

describe('online operation queue', () => {
    it('keeps a stable sequence when an accepted operation precedes a pending one', async () => {
        const table = open();
        const accepted = await enqueueOnlineOperation(table, {
            diagramId: '42',
            userId: '7',
            ownerId: 'tab-a',
            coalesceKey: null,
            actions: [{ action: 'update_diagram_name', data: { name: 'A' } }],
            now: 1,
        });
        await table.update(accepted.sequence ?? 0, {
            status: 'accepted',
            acceptedRevision: 12,
        });
        const pending = await enqueueOnlineOperation(table, {
            diagramId: '42',
            userId: '7',
            ownerId: 'tab-a',
            coalesceKey: null,
            actions: [{ action: 'update_diagram_name', data: { name: 'B' } }],
            now: 2,
        });
        const rows = await listOnlineOperations(table, '42');

        expect(rows.map((row) => row.actions[0]?.data.name)).toEqual([
            'A',
            'B',
        ]);
        expect((accepted.sequence ?? 0) < (pending.sequence ?? 0)).toBe(true);
    });

    it('coalesces a queued tail without changing its operation id or sequence', async () => {
        const table = open();
        const first = await enqueueOnlineOperation(table, {
            diagramId: '42',
            userId: '7',
            ownerId: 'tab-a',
            coalesceKey: 'field:1',
            actions: [{ action: 'update_field', data: { name: 'a' } }],
            now: 1,
        });
        const second = await enqueueOnlineOperation(table, {
            diagramId: '42',
            userId: '7',
            ownerId: 'tab-a',
            coalesceKey: 'field:1',
            actions: [{ action: 'update_field', data: { name: 'ab' } }],
            now: 2,
        });

        expect(second.sequence).toBe(first.sequence);
        expect(second.clientOperationId).toBe(first.clientOperationId);
        expect(second.actions[0]?.data.name).toBe('ab');
        expect(await table.count()).toBe(1);
    });

    it('adopts a closed tab and does not replay another account', async () => {
        const table = open();
        await enqueueOnlineOperation(table, {
            diagramId: '42',
            userId: '7',
            ownerId: 'closed-tab',
            coalesceKey: null,
            actions: [{ action: 'update_diagram_name', data: { name: 'A' } }],
            now: 1_000,
        });
        await enqueueOnlineOperation(table, {
            diagramId: '42',
            userId: '8',
            ownerId: 'closed-tab',
            coalesceKey: null,
            actions: [
                { action: 'update_diagram_name', data: { name: 'Other' } },
            ],
            now: 1_000,
        });

        const adopted = await adoptStaleOnlineOperations(
            table,
            '42',
            'new-tab',
            1_000 + 20_000
        );
        const rows = await listOnlineOperations(table, '42');

        expect(adopted).toBe(2);
        expect(rows.every((row) => row.ownerId === 'new-tab')).toBe(true);
        expect(rows.map((row) => row.userId).sort()).toEqual(['7', '8']);
    });

    it('does not adopt an owner that is still heartbeating', async () => {
        const table = open();
        await enqueueOnlineOperation(table, {
            diagramId: '42',
            userId: '7',
            ownerId: 'tab-a',
            coalesceKey: null,
            actions: [{ action: 'update_diagram_name', data: { name: 'A' } }],
            now: 5_000,
        });

        const adopted = await adoptStaleOnlineOperations(
            table,
            '42',
            'tab-b',
            6_000
        );
        const [row] = await listOnlineOperations(table, '42');

        expect(adopted).toBe(0);
        expect(row?.ownerId).toBe('tab-a');
    });

    it('enqueues when crypto.randomUUID is unavailable', async () => {
        const table = open();
        const cryptoObject = globalThis.crypto;
        const previousUuid = cryptoObject?.randomUUID;

        Object.defineProperty(globalThis, 'crypto', {
            configurable: true,
            value: {
                ...cryptoObject,
                randomUUID: undefined,
            },
        });

        try {
            const row = await enqueueOnlineOperation(table, {
                diagramId: '42',
                userId: '7',
                ownerId: 'tab-a',
                coalesceKey: null,
                actions: [
                    { action: 'update_diagram_name', data: { name: 'LAN' } },
                ],
                now: 1,
            });

            expect(row.clientOperationId.length).toBeGreaterThan(0);
            expect(row.clientOperationId.length).toBeLessThanOrEqual(64);
            expect(row.clientOperationId).toMatch(/^[0-9a-z]+$/);
        } finally {
            if (cryptoObject === undefined) {
                // @ts-expect-error test teardown
                delete globalThis.crypto;
            } else {
                Object.defineProperty(globalThis, 'crypto', {
                    configurable: true,
                    value: cryptoObject,
                });
                if (previousUuid !== undefined) {
                    Object.defineProperty(cryptoObject, 'randomUUID', {
                        configurable: true,
                        value: previousUuid,
                    });
                }
            }
        }
    });

    it('does not treat an unreadable queue as empty', async () => {
        registerOperationFlusher(async () => undefined);
        bindOnlineOperationQueue({
            where: () => {
                throw Object.assign(new Error('IndexedDB API missing'), {
                    name: 'MissingAPIError',
                });
            },
        } as unknown as OnlineOperationTable);

        try {
            await expect(hasPendingAuthoritativeOperations('42')).resolves.toBe(
                true
            );
        } finally {
            bindOnlineOperationQueue(null);
            registerOperationFlusher(null);
        }
    });
});
