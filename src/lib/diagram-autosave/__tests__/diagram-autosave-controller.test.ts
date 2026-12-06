import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DatabaseType } from '@/lib/domain/database-type';
import type { Diagram } from '@/lib/domain/diagram';
import { ApiError } from '@/lib/api/client';
import { markOnlineQueueUndurable } from '@/lib/diagram/diagram-write-pending';

const flushAuthoritativeOperations = vi.hoisted(() => vi.fn());
const hasPendingAuthoritativeOperations = vi.hoisted(() => vi.fn());

vi.mock('@/lib/diagram/online-operation-queue', () => ({
    flushAuthoritativeOperations: (...args: unknown[]) =>
        flushAuthoritativeOperations(...args),
    hasPendingAuthoritativeOperations: (...args: unknown[]) =>
        hasPendingAuthoritativeOperations(...args),
}));

import {
    AUTOSAVE_DEBOUNCE_MS,
    abandonDiagramAutosave,
    acceptAuthoritativeDiagram,
    cancelPendingDiagramAutosave,
    configureDiagramAutosaveDuplicateTagNotifier,
    configureDiagramAutosaveFailureNotifier,
    configureDiagramAutosaveStaleHandlers,
    diagramAutosavePayload,
    flushDiagramAutosave,
    initializeDiagramAutosaveFromServer,
    observeDiagramForAutosave,
    resumeScheduledDiagramAutosave,
    readDiagramAutosaveBaseline,
    readDiagramAutosaveContentHash,
    resetDiagramAutosaveForTests,
    setDiagramAutosaveContentHash,
    setDiagramAutosaveEnabled,
} from '../diagram-autosave-controller';

const hashA = 'a'.repeat(64);
const hashB = 'b'.repeat(64);
const hashC = 'c'.repeat(64);

const diagram = (name: string, tableId = 'table-1', id = '42'): Diagram =>
    ({
        id,
        name,
        databaseType: DatabaseType.POSTGRESQL,
        tables: [
            {
                id: tableId,
                name: 'users',
                x: 10,
                y: 20,
                fields: [],
                indexes: [],
                color: '#8eb7ff',
                isView: false,
                createdAt: 0,
            },
        ],
        relationships: [],
        dependencies: [],
        areas: [],
        customTypes: [],
        notes: [],
        createdAt: new Date(0),
        updatedAt: new Date(0),
    }) as Diagram;

const flushMicrotasks = async (): Promise<void> => {
    await Promise.resolve();
    await Promise.resolve();
};

describe('diagram autosave flush', () => {
    beforeEach(() => {
        vi.useFakeTimers({
            toFake: ['setTimeout', 'clearTimeout'],
        });
        flushAuthoritativeOperations.mockReset();
        flushAuthoritativeOperations.mockResolvedValue({
            id: 42,
            content_hash: hashB,
        });
        hasPendingAuthoritativeOperations.mockReset();
        hasPendingAuthoritativeOperations.mockResolvedValue(false);
        resetDiagramAutosaveForTests();
        setDiagramAutosaveEnabled(true);
        initializeDiagramAutosaveFromServer('42', hashA);
    });

    afterEach(() => {
        resetDiagramAutosaveForTests();
        vi.useRealTimers();
    });

    it('stores the initial authoritative hash from server load', () => {
        expect(readDiagramAutosaveContentHash()).toBe(hashA);
    });

    it('resolves immediately when nothing is pending', async () => {
        observeDiagramForAutosave(diagram('Saved'), { schedule: false });
        observeDiagramForAutosave(diagram('Saved'), { schedule: true });

        await flushDiagramAutosave();

        expect(flushAuthoritativeOperations).not.toHaveBeenCalled();
    });

    it('runs a pending debounced save immediately and cancels the timer', async () => {
        observeDiagramForAutosave(diagram('Saved'), { schedule: false });
        observeDiagramForAutosave(diagram('Edited'), { schedule: true });

        const pending = flushDiagramAutosave();
        await flushMicrotasks();
        expect(flushAuthoritativeOperations).toHaveBeenCalledTimes(1);
        expect(flushAuthoritativeOperations.mock.calls[0]?.[0]).toBe('42');
        await pending;

        await vi.advanceTimersByTimeAsync(AUTOSAVE_DEBOUNCE_MS);
        expect(flushAuthoritativeOperations).toHaveBeenCalledTimes(1);
    });

    it('awaits an in-flight save', async () => {
        let release: () => void = () => undefined;
        flushAuthoritativeOperations.mockImplementation(
            () =>
                new Promise((resolve) => {
                    release = () => resolve({ id: 42, content_hash: hashB });
                })
        );
        observeDiagramForAutosave(diagram('Saved'), { schedule: false });
        observeDiagramForAutosave(diagram('Edited'), { schedule: true });
        await vi.advanceTimersByTimeAsync(AUTOSAVE_DEBOUNCE_MS);
        expect(flushAuthoritativeOperations).toHaveBeenCalledTimes(1);

        let settled = false;
        const pending = flushDiagramAutosave().then(() => {
            settled = true;
        });
        await flushMicrotasks();
        expect(settled).toBe(false);
        release();
        await pending;
        expect(settled).toBe(true);
        expect(flushAuthoritativeOperations).toHaveBeenCalledTimes(1);
    });

    it('persists a newer snapshot queued during an in-flight save', async () => {
        let releaseFirst: () => void = () => undefined;
        flushAuthoritativeOperations.mockImplementationOnce(
            () =>
                new Promise((resolve) => {
                    releaseFirst = () =>
                        resolve({ id: 42, content_hash: hashB });
                })
        );
        flushAuthoritativeOperations.mockResolvedValueOnce({
            id: 42,
            content_hash: hashC,
        });
        observeDiagramForAutosave(diagram('Saved'), { schedule: false });
        observeDiagramForAutosave(diagram('First'), { schedule: true });

        const pending = flushDiagramAutosave();
        await flushMicrotasks();
        expect(flushAuthoritativeOperations).toHaveBeenCalledTimes(1);
        observeDiagramForAutosave(diagram('Second'), { schedule: true });
        releaseFirst();
        await pending;

        expect(flushAuthoritativeOperations).toHaveBeenCalledTimes(2);
        expect(flushAuthoritativeOperations.mock.calls[1]?.[0]).toBe('42');
        expect(readDiagramAutosaveBaseline()).toBe(
            diagramAutosavePayload(diagram('Second'))
        );
        expect(readDiagramAutosaveContentHash()).toBe(hashA);
    });

    it('rejects flush when the save fails', async () => {
        flushAuthoritativeOperations.mockRejectedValueOnce(
            new Error('offline')
        );
        observeDiagramForAutosave(diagram('Saved'), { schedule: false });
        observeDiagramForAutosave(diagram('Edited'), { schedule: true });

        await expect(flushDiagramAutosave()).rejects.toThrow('offline');
        expect(readDiagramAutosaveBaseline()).toBe(
            diagramAutosavePayload(diagram('Saved'))
        );
    });

    it('marks an authoritative replacement clean and does not save it again', async () => {
        observeDiagramForAutosave(diagram('Saved'), { schedule: false });
        observeDiagramForAutosave(diagram('Edited'), { schedule: true });
        const merged = diagram('Merged', 'backend-id');

        acceptAuthoritativeDiagram(merged, hashB);
        observeDiagramForAutosave(merged, { schedule: true });
        await vi.advanceTimersByTimeAsync(AUTOSAVE_DEBOUNCE_MS);
        await flushDiagramAutosave();

        expect(flushAuthoritativeOperations).not.toHaveBeenCalled();
        expect(readDiagramAutosaveBaseline()).toBe(
            diagramAutosavePayload(merged)
        );
        expect(readDiagramAutosaveContentHash()).toBe(hashB);
    });

    it('does not PUT a scheduled save after session end abandons it', async () => {
        observeDiagramForAutosave(diagram('Saved'), { schedule: false });
        observeDiagramForAutosave(diagram('Edited'), { schedule: true });

        abandonDiagramAutosave();

        await vi.advanceTimersByTimeAsync(AUTOSAVE_DEBOUNCE_MS);
        await flushDiagramAutosave();

        expect(flushAuthoritativeOperations).not.toHaveBeenCalled();
        expect(readDiagramAutosaveBaseline()).toBeNull();
    });

    it('ignores an in-flight save that finishes after session end', async () => {
        let resolveSave: (value: unknown) => void = () => undefined;
        flushAuthoritativeOperations.mockImplementation(
            () =>
                new Promise((resolve) => {
                    resolveSave = resolve;
                })
        );
        observeDiagramForAutosave(diagram('Saved'), { schedule: false });
        observeDiagramForAutosave(diagram('Edited'), { schedule: true });

        await vi.advanceTimersByTimeAsync(AUTOSAVE_DEBOUNCE_MS);
        await flushMicrotasks();
        expect(flushAuthoritativeOperations).toHaveBeenCalledTimes(1);

        abandonDiagramAutosave();
        resolveSave({ id: 42, content_hash: hashB });
        await flushMicrotasks();
        await flushDiagramAutosave();

        expect(flushAuthoritativeOperations).toHaveBeenCalledTimes(1);
        expect(readDiagramAutosaveBaseline()).toBeNull();
    });

    it('does not let a stale pending save fire after an authoritative replacement', async () => {
        observeDiagramForAutosave(diagram('Saved'), { schedule: false });
        observeDiagramForAutosave(diagram('Edited'), { schedule: true });
        cancelPendingDiagramAutosave();
        acceptAuthoritativeDiagram(diagram('Merged', 'backend-id'), hashB);

        await vi.advanceTimersByTimeAsync(AUTOSAVE_DEBOUNCE_MS);
        await flushDiagramAutosave();

        expect(flushAuthoritativeOperations).not.toHaveBeenCalled();
    });

    it('does not retry the same payload after a stale 409', async () => {
        const refetchDiagram = vi.fn().mockResolvedValue(diagram('Server'));
        const replaceAuthoritative = vi.fn().mockResolvedValue(undefined);

        configureDiagramAutosaveStaleHandlers({
            refetchDiagram,
            replaceAuthoritative,
        });

        flushAuthoritativeOperations.mockRejectedValueOnce(
            new ApiError('stale', 409, { code: 'stale_content' })
        );

        observeDiagramForAutosave(diagram('Saved'), { schedule: false });
        observeDiagramForAutosave(diagram('Edited'), { schedule: true });

        await expect(flushDiagramAutosave()).rejects.toBeInstanceOf(ApiError);
        await vi.advanceTimersByTimeAsync(AUTOSAVE_DEBOUNCE_MS);

        expect(flushAuthoritativeOperations).toHaveBeenCalledTimes(1);
        expect(refetchDiagram).toHaveBeenCalledTimes(1);
        expect(replaceAuthoritative).toHaveBeenCalledTimes(1);
    });

    it('resyncs a duplicate tag name the same way as stale content', async () => {
        const refetchDiagram = vi.fn().mockResolvedValue(diagram('Server'));
        const replaceAuthoritative = vi.fn().mockResolvedValue(undefined);
        const onDuplicate = vi.fn();
        const onFailure = vi.fn();

        configureDiagramAutosaveStaleHandlers({
            refetchDiagram,
            replaceAuthoritative,
        });
        configureDiagramAutosaveDuplicateTagNotifier(onDuplicate);
        configureDiagramAutosaveFailureNotifier(onFailure);

        flushAuthoritativeOperations.mockRejectedValueOnce(
            new ApiError('duplicate', 422, { code: 'duplicate_tag_name' })
        );

        observeDiagramForAutosave(diagram('Saved'), { schedule: false });
        observeDiagramForAutosave(diagram('Edited'), { schedule: true });

        await expect(flushDiagramAutosave()).rejects.toBeInstanceOf(ApiError);

        expect(onDuplicate).toHaveBeenCalledTimes(1);
        expect(onFailure).not.toHaveBeenCalled();
        expect(replaceAuthoritative).toHaveBeenCalledTimes(1);
        expect(flushAuthoritativeOperations).toHaveBeenCalledTimes(1);
    });

    it('updates only the hash when local edits diverged from the stale payload', async () => {
        const refetchDiagram = vi
            .fn()
            .mockImplementation(async () => diagram('Server'));
        const replaceAuthoritative = vi.fn().mockResolvedValue(undefined);

        configureDiagramAutosaveStaleHandlers({
            refetchDiagram,
            replaceAuthoritative,
        });

        let release: () => void = () => undefined;
        flushAuthoritativeOperations.mockImplementationOnce(
            () =>
                new Promise((_, reject) => {
                    release = () =>
                        reject(
                            new ApiError('stale', 409, {
                                code: 'stale_content',
                            })
                        );
                })
        );

        observeDiagramForAutosave(diagram('Saved'), { schedule: false });
        observeDiagramForAutosave(diagram('Stale'), { schedule: true });
        const pending = flushDiagramAutosave();
        await flushMicrotasks();
        observeDiagramForAutosave(diagram('Newer local'), { schedule: true });
        setDiagramAutosaveContentHash('42', hashC);
        release();

        await expect(pending).rejects.toBeInstanceOf(ApiError);
        expect(replaceAuthoritative).not.toHaveBeenCalled();
        expect(readDiagramAutosaveContentHash()).toBe(hashC);
    });

    it('does not let an in-flight save for diagram A refresh diagram B', async () => {
        let resolveSave: (value: unknown) => void = () => undefined;
        flushAuthoritativeOperations.mockImplementation(
            () =>
                new Promise((resolve) => {
                    resolveSave = resolve;
                })
        );

        const diagramA = diagram('Saved', 'table-1', '42');
        const diagramB = diagram('Other', 'table-b', '99');
        observeDiagramForAutosave(diagramA, { schedule: false });
        observeDiagramForAutosave(diagram('Edited', 'table-1', '42'), {
            schedule: true,
        });
        await vi.advanceTimersByTimeAsync(AUTOSAVE_DEBOUNCE_MS);
        await flushMicrotasks();
        expect(flushAuthoritativeOperations).toHaveBeenCalledTimes(1);

        initializeDiagramAutosaveFromServer('99', hashC);
        observeDiagramForAutosave(diagramB, { schedule: true });
        expect(readDiagramAutosaveContentHash()).toBe(hashC);

        resolveSave({ id: 42, content_hash: hashB });
        await flushMicrotasks();

        expect(flushAuthoritativeOperations).toHaveBeenCalledTimes(1);
        expect(readDiagramAutosaveContentHash()).toBe(hashC);
        expect(readDiagramAutosaveBaseline()).toBe(
            diagramAutosavePayload(diagramB)
        );
    });

    it('does not refresh the baseline when an in-flight save finishes after disable', async () => {
        let resolveSave: (value: unknown) => void = () => undefined;
        flushAuthoritativeOperations.mockImplementation(
            () =>
                new Promise((resolve) => {
                    resolveSave = resolve;
                })
        );

        const saved = diagram('Saved');
        observeDiagramForAutosave(saved, { schedule: false });
        observeDiagramForAutosave(diagram('Edited'), { schedule: true });
        await vi.advanceTimersByTimeAsync(AUTOSAVE_DEBOUNCE_MS);
        await flushMicrotasks();

        setDiagramAutosaveEnabled(false);
        resolveSave({ id: 42, content_hash: hashB });
        await flushMicrotasks();

        expect(readDiagramAutosaveContentHash()).toBe(hashA);
        expect(readDiagramAutosaveBaseline()).toBe(
            diagramAutosavePayload(saved)
        );
        expect(flushAuthoritativeOperations).toHaveBeenCalledTimes(1);
    });

    it('updates the content hash after a successful save of the same diagram', async () => {
        const saved = diagram('Saved');
        const edited = diagram('Edited');
        observeDiagramForAutosave(saved, { schedule: false });
        observeDiagramForAutosave(edited, { schedule: true });

        await flushDiagramAutosave();

        expect(flushAuthoritativeOperations).toHaveBeenCalledTimes(1);
        expect(readDiagramAutosaveContentHash()).toBe(hashA);
        expect(readDiagramAutosaveBaseline()).toBe(
            diagramAutosavePayload(edited)
        );
    });

    it('keeps the authoritative hash when an in-flight save resolves afterward', async () => {
        let resolveSave: (value: unknown) => void = () => undefined;
        flushAuthoritativeOperations.mockImplementation(
            () =>
                new Promise((resolve) => {
                    resolveSave = resolve;
                })
        );

        observeDiagramForAutosave(diagram('Saved'), { schedule: false });
        observeDiagramForAutosave(diagram('Edited'), { schedule: true });
        await vi.advanceTimersByTimeAsync(AUTOSAVE_DEBOUNCE_MS);
        await flushMicrotasks();

        const merged = diagram('Merged', 'table-merged', '42');
        acceptAuthoritativeDiagram(merged, hashC);
        resolveSave({ id: 42, content_hash: hashB });
        await flushMicrotasks();
        await flushDiagramAutosave();

        expect(flushAuthoritativeOperations).toHaveBeenCalledTimes(1);
        expect(readDiagramAutosaveContentHash()).toBe(hashC);
        expect(readDiagramAutosaveBaseline()).toBe(
            diagramAutosavePayload(merged)
        );
    });

    it('treats the first observation as the baseline', async () => {
        resetDiagramAutosaveForTests();
        setDiagramAutosaveEnabled(true);
        observeDiagramForAutosave(diagram('Edited'), { schedule: true });

        await flushDiagramAutosave();

        expect(flushAuthoritativeOperations).not.toHaveBeenCalled();
    });

    it('does not mark a snapshot saved while operations are still pending', async () => {
        const notify = vi.fn();
        configureDiagramAutosaveFailureNotifier(notify);
        hasPendingAuthoritativeOperations.mockResolvedValue(true);
        observeDiagramForAutosave(diagram('Saved'), { schedule: false });
        observeDiagramForAutosave(diagram('Edited'), { schedule: true });

        await flushDiagramAutosave();

        expect(readDiagramAutosaveBaseline()).toBe(
            diagramAutosavePayload(diagram('Saved'))
        );
        expect(notify).toHaveBeenCalledTimes(1);
        expect(hasPendingAuthoritativeOperations).toHaveBeenCalledWith('42');
    });

    it('does not mark a snapshot saved when the queue write was not durable', async () => {
        const notify = vi.fn();
        configureDiagramAutosaveFailureNotifier(notify);
        hasPendingAuthoritativeOperations.mockResolvedValue(false);
        observeDiagramForAutosave(diagram('Saved'), { schedule: false });
        markOnlineQueueUndurable();
        observeDiagramForAutosave(diagram('Edited'), { schedule: true });

        await flushDiagramAutosave();

        expect(readDiagramAutosaveBaseline()).toBe(
            diagramAutosavePayload(diagram('Saved'))
        );
        expect(notify).toHaveBeenCalledTimes(1);
    });

    it('resumes a suppressed autosave after remote sync without another edit', async () => {
        observeDiagramForAutosave(diagram('Saved'), { schedule: false });
        observeDiagramForAutosave(diagram('Edited'), { schedule: false });

        resumeScheduledDiagramAutosave();
        await vi.advanceTimersByTimeAsync(AUTOSAVE_DEBOUNCE_MS);

        expect(flushAuthoritativeOperations).toHaveBeenCalledTimes(1);
        expect(readDiagramAutosaveBaseline()).toBe(
            diagramAutosavePayload(diagram('Edited'))
        );
    });

    it('notifies save failure once per episode until success', async () => {
        const notify = vi.fn();
        configureDiagramAutosaveFailureNotifier(notify);
        flushAuthoritativeOperations.mockRejectedValue(new Error('network'));

        observeDiagramForAutosave(diagram('Saved'), { schedule: false });
        observeDiagramForAutosave(diagram('Edited'), { schedule: true });

        await vi.advanceTimersByTimeAsync(AUTOSAVE_DEBOUNCE_MS);
        await flushMicrotasks();
        await vi.advanceTimersByTimeAsync(AUTOSAVE_DEBOUNCE_MS);
        await flushMicrotasks();

        expect(notify).toHaveBeenCalledTimes(1);

        flushAuthoritativeOperations.mockResolvedValue({
            id: 42,
            content_hash: hashB,
        });
        await flushDiagramAutosave();
        observeDiagramForAutosave(diagram('Edited again'), { schedule: true });
        flushAuthoritativeOperations.mockRejectedValue(
            new Error('network again')
        );
        await vi.advanceTimersByTimeAsync(AUTOSAVE_DEBOUNCE_MS);
        await flushMicrotasks();

        expect(notify).toHaveBeenCalledTimes(2);
    });
});
