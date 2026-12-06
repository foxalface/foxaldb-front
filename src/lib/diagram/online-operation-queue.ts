import Dexie, { type EntityTable } from 'dexie';
import { generateClientOperationId } from '@/lib/utils';
import { bumpRecoveryEpoch } from './online-confirmed-document';

export type OnlineOperationStatus =
    | 'queued'
    | 'inflight'
    | 'accepted'
    | 'rejected';

export interface OnlineOperationAction {
    action: string;
    data: Record<string, unknown>;
}

export interface OnlineOperationRecord {
    sequence?: number;
    diagramId: string;
    userId: string;
    clientOperationId: string;
    coalesceKey: string | null;
    actions: OnlineOperationAction[];
    status: OnlineOperationStatus;
    acceptedRevision: number | null;
    ownerId: string;
    ownerSeenAt: number;
    updatedAt: number;
    rejectionCode: string | null;
}

export type OnlineOperationTable = EntityTable<
    OnlineOperationRecord,
    'sequence'
>;

const STALE_OWNER_MS = 15_000;

export const enqueueOnlineOperation = async (
    table: OnlineOperationTable,
    input: {
        diagramId: string;
        userId: string;
        ownerId: string;
        coalesceKey: string | null;
        actions: OnlineOperationAction[];
        now: number;
    }
): Promise<OnlineOperationRecord> => {
    let stored: OnlineOperationRecord | undefined;

    await table.db.transaction('rw', table, async () => {
        const rows = await table
            .where('diagramId')
            .equals(input.diagramId)
            .sortBy('sequence');
        const tail = rows[rows.length - 1];

        const tailIsOwned =
            tail !== undefined &&
            (tail.ownerId === input.ownerId ||
                input.now - tail.ownerSeenAt >= STALE_OWNER_MS);

        if (
            input.coalesceKey !== null &&
            tail &&
            tailIsOwned &&
            tail.status === 'queued' &&
            tail.coalesceKey === input.coalesceKey &&
            tail.userId === input.userId &&
            tail.sequence !== undefined
        ) {
            await table.update(tail.sequence, {
                actions: input.actions,
                updatedAt: input.now,
                ownerId: input.ownerId,
                ownerSeenAt: input.now,
            });
            stored = {
                ...tail,
                actions: input.actions,
                updatedAt: input.now,
                ownerId: input.ownerId,
                ownerSeenAt: input.now,
            };
            return;
        }

        const record: OnlineOperationRecord = {
            diagramId: input.diagramId,
            userId: input.userId,
            clientOperationId: generateClientOperationId(),
            coalesceKey: input.coalesceKey,
            actions: input.actions,
            status: 'queued',
            acceptedRevision: null,
            ownerId: input.ownerId,
            ownerSeenAt: input.now,
            updatedAt: input.now,
            rejectionCode: null,
        };
        const sequence = await table.add(record);
        stored = { ...record, sequence: Number(sequence) };
    });

    if (!stored) {
        throw new Error('online_operation_queue_write_failed');
    }

    return stored;
};

export const listOnlineOperations = async (
    table: OnlineOperationTable,
    diagramId: string
): Promise<OnlineOperationRecord[]> =>
    table.where('diagramId').equals(diagramId).sortBy('sequence');

export const markOnlineOperation = async (
    table: OnlineOperationTable,
    sequence: number,
    patch: Partial<OnlineOperationRecord>
): Promise<void> => {
    await table.update(sequence, patch);
};

export const deleteOnlineOperation = async (
    table: OnlineOperationTable,
    sequence: number
): Promise<void> => {
    await table.delete(sequence);
};

/**
 * A tab may update a row only while it still owns it.
 * A stale owner cannot overwrite a row another tab has claimed.
 */
export const updateOwnedOnlineOperation = async (
    table: OnlineOperationTable,
    sequence: number,
    ownerId: string,
    now: number,
    patch: Partial<OnlineOperationRecord>
): Promise<boolean> => {
    let updated = false;

    await table.db.transaction('rw', table, async () => {
        const row = await table.get(sequence);

        if (!row || row.ownerId !== ownerId) {
            return;
        }

        await table.update(sequence, {
            ...patch,
            ownerSeenAt: now,
            updatedAt: now,
        });
        updated = true;
    });

    return updated;
};

/**
 * Another tab may adopt a queue whose owner has stopped heartbeating.
 * IndexedDB's readwrite transaction keeps two tabs from both winning.
 */
export const adoptStaleOnlineOperations = async (
    table: OnlineOperationTable,
    diagramId: string,
    ownerId: string,
    now: number
): Promise<number> => {
    let adopted = 0;

    await table.db.transaction('rw', table, async () => {
        const rows = await table.where('diagramId').equals(diagramId).toArray();

        for (const row of rows) {
            if (row.sequence === undefined || row.status === 'accepted') {
                continue;
            }

            if (row.ownerId === ownerId) {
                await table.update(row.sequence, { ownerSeenAt: now });
                continue;
            }

            if (now - row.ownerSeenAt < STALE_OWNER_MS) {
                continue;
            }

            await table.update(row.sequence, {
                ownerId,
                ownerSeenAt: now,
            });
            adopted += 1;
        }
    });

    return adopted;
};

let boundTable: OnlineOperationTable | null = null;
let operationFlusher: ((diagramId: string) => Promise<void>) | null = null;
let operationDrainer: ((diagramId: string) => Promise<void>) | null = null;

export interface OnlineOperationActor {
    diagramId: string;
    userId: string;
}

let onlineActor: OnlineOperationActor | null = null;

export const setOnlineOperationActor = (
    actor: OnlineOperationActor | null
): void => {
    const changed =
        actor?.diagramId !== onlineActor?.diagramId ||
        actor?.userId !== onlineActor?.userId;
    onlineActor = actor;

    if (changed) {
        bumpRecoveryEpoch();
    }
};

export const readOnlineOperationActor = (): OnlineOperationActor | null =>
    onlineActor;

export const registerOperationDrainer = (
    drainer: ((diagramId: string) => Promise<void>) | null
): void => {
    operationDrainer = drainer;
};

export const requestOnlineOperationDrain = (diagramId: string): Promise<void> =>
    operationDrainer?.(diagramId) ?? Promise.resolve();

export const registerOperationFlusher = (
    flusher: ((diagramId: string) => Promise<void>) | null
): void => {
    operationFlusher = flusher;
};

export const flushAuthoritativeOperations = (
    diagramId: string
): Promise<void> => operationFlusher?.(diagramId) ?? Promise.resolve();

export const hasPendingAuthoritativeOperations = async (
    diagramId: string
): Promise<boolean> => {
    // A bound table without a flusher is not this session's queue. Querying it
    // would also touch IndexedDB after the editor hook has already unmounted.
    if (!boundTable || operationFlusher === null) {
        return false;
    }

    try {
        const rows = await listOnlineOperations(boundTable, diagramId);

        return rows.some(
            (row) => row.status === 'queued' || row.status === 'inflight'
        );
    } catch {
        // A failed queue read is not proof that nothing is pending.
        return true;
    }
};

export const bindOnlineOperationQueue = (
    table: OnlineOperationTable | null
): void => {
    boundTable = table;
};

export const getBoundOnlineOperationTable = (): OnlineOperationTable | null =>
    boundTable;

export const openOnlineOperationDatabase = (
    name: string
): OnlineOperationTable => {
    const db = new Dexie(name) as Dexie & {
        online_operation_queue: OnlineOperationTable;
    };
    db.version(1).stores({
        online_operation_queue:
            '++sequence, diagramId, userId, status, clientOperationId',
    });

    return db.online_operation_queue;
};
