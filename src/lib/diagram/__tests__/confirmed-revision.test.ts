import { describe, expect, it } from 'vitest';
import {
    emptyConfirmedRevision,
    incorporateRevision,
    installSnapshotRevision,
    overlayUntilIncorporated,
    type OverlayOperation,
} from '../confirmed-revision';

const operation = (
    sequence: number,
    status: OverlayOperation['status'],
    acceptedRevision: number | null
): OverlayOperation => ({
    sequence,
    clientOperationId: `op-${sequence}`,
    status,
    acceptedRevision,
    actions: [
        { action: 'update_diagram_name', data: { name: String(sequence) } },
    ],
});

describe('confirmed revision', () => {
    it('does not advance past a missing revision when a later ack arrives', () => {
        const acked = incorporateRevision(emptyConfirmedRevision(), 12, []);

        expect(acked.revision).toBe(0);
        expect(acked.pendingRemote.has(12)).toBe(true);

        const contiguous = incorporateRevision(acked, 1, []);
        expect(contiguous.revision).toBe(1);
    });

    it('ignores a snapshot older than the installed revision', () => {
        const installed = installSnapshotRevision(
            emptyConfirmedRevision(),
            8,
            'hash-8'
        );

        expect(installed?.revision).toBe(8);
        expect(
            installSnapshotRevision(
                installed ?? emptyConfirmedRevision(),
                7,
                'hash-7'
            )
        ).toBeNull();
    });

    it('replays an accepted operation before a later pending operation', () => {
        const overlay = overlayUntilIncorporated(10, [
            operation(2, 'queued', null),
            operation(1, 'accepted', 12),
        ]);

        expect(overlay.map((item) => item.sequence)).toEqual([1, 2]);
    });

    it('drops an accepted operation once its revision is contiguous', () => {
        const overlay = overlayUntilIncorporated(12, [
            operation(1, 'accepted', 12),
            operation(2, 'queued', null),
        ]);

        expect(overlay.map((item) => item.clientOperationId)).toEqual(['op-2']);
    });

    it('keeps sequence order across a duplicate delivery', () => {
        const once = incorporateRevision(emptyConfirmedRevision(), 1, []);
        const twice = incorporateRevision(once, 1, []);

        expect(twice.revision).toBe(1);
        expect(twice.pendingRemote.size).toBe(0);
    });
});
