import type { Diagram } from '@/lib/domain/diagram';
import type { DiffOperation } from './diff-types';

export interface MergeSelectionConflict {
    readonly key: string;
    readonly operationIds: readonly string[];
    readonly kind: 'requiresSelected' | 'conflictsWith' | 'blocked';
}

export interface MergeSelectionStatus {
    readonly conflicts: readonly MergeSelectionConflict[];
    readonly blocking: boolean;
    readonly compositePrimaryKeyReduction: boolean;
}

const pairKey = (left: string, right: string): string =>
    left < right ? `${left}\0${right}` : `${right}\0${left}`;

export const evaluateMergeSelectionStatus = (
    operations: readonly DiffOperation[],
    selected: ReadonlySet<string>
): MergeSelectionStatus => {
    const byId = new Map(
        operations.map((operation) => [operation.id, operation])
    );
    const conflicts: MergeSelectionConflict[] = [];
    const seenPairs = new Set<string>();
    let compositePrimaryKeyReduction = false;

    for (const operation of operations) {
        if (!selected.has(operation.id)) {
            continue;
        }

        if (operation.blocked) {
            conflicts.push({
                key: `blocked:${operation.id}`,
                operationIds: [operation.id],
                kind: 'blocked',
            });
        }

        if (
            (operation.warnings ?? []).includes(
                'composite_primary_key_reduction'
            )
        ) {
            compositePrimaryKeyReduction = true;
        }

        for (const requiredId of operation.requiresSelected ?? []) {
            if (!selected.has(requiredId)) {
                conflicts.push({
                    key: `requires:${operation.id}:${requiredId}`,
                    operationIds: [operation.id, requiredId],
                    kind: 'requiresSelected',
                });
            }
        }

        for (const conflictId of operation.conflictsWith ?? []) {
            if (!selected.has(conflictId) || !byId.has(conflictId)) {
                continue;
            }

            const key = pairKey(operation.id, conflictId);

            if (seenPairs.has(key)) {
                continue;
            }

            seenPairs.add(key);
            conflicts.push({
                key: `conflict:${key}`,
                operationIds: [operation.id, conflictId],
                kind: 'conflictsWith',
            });
        }
    }

    return {
        conflicts,
        blocking: conflicts.length > 0,
        compositePrimaryKeyReduction,
    };
};

export const projectedCompositePrimaryKeyReduction = (
    baseDiagram: Diagram,
    previewDiagram: Diagram
): { reduced: boolean; tables: string[] } => {
    const previewTables = new Map(
        (previewDiagram.tables ?? []).map((table) => [table.id, table])
    );
    const tables: string[] = [];

    for (const table of baseDiagram.tables ?? []) {
        const currentPrimaryKeys = table.fields.filter(
            (field) => field.primaryKey
        );

        if (currentPrimaryKeys.length < 2) {
            continue;
        }

        const previewTable = previewTables.get(table.id);

        if (!previewTable) {
            continue;
        }

        const previewPrimaryKeyIds = new Set(
            previewTable.fields
                .filter((field) => field.primaryKey)
                .map((field) => field.id)
        );
        const retained = currentPrimaryKeys.filter((field) =>
            previewPrimaryKeyIds.has(field.id)
        );

        if (retained.length < currentPrimaryKeys.length) {
            tables.push(table.name);
        }
    }

    return { reduced: tables.length > 0, tables };
};

export const operationHasActiveConflict = (
    operation: DiffOperation,
    selected: ReadonlySet<string>,
    status: MergeSelectionStatus
): boolean =>
    status.conflicts.some((conflict) =>
        conflict.operationIds.includes(operation.id)
    ) && selected.has(operation.id);

export const warningSeverity = (
    operation: DiffOperation,
    selected: ReadonlySet<string>,
    status: MergeSelectionStatus
): 'blocked' | 'conflict' | 'warning' | null => {
    if (operation.blocked) {
        return 'blocked';
    }

    if (operationHasActiveConflict(operation, selected, status)) {
        return 'conflict';
    }

    if ((operation.warnings ?? []).length > 0) {
        return 'warning';
    }

    return null;
};
