import { sha256HexFromBytes } from '@/lib/utils/sha256-pure';

import type { DBTable } from '../db-table';
import type { Diagram } from '../diagram';
import type {
    CheckAnalysisSnapshotBuildResult,
    CheckAnalysisSnapshotCheck,
    CheckAnalysisSnapshotTable,
    CheckOccurrenceIdentity,
} from './types';

const GENERATED_PREFIX = '__foxaldb:';
const DUPLICATE_PREFIX = '__foxaldb:dup:';
const HASHED_PREFIX = '__foxaldb:h:';
/** Matches backend `AnalyzeDiagramChecksRequest` identifier byte cap. */
export const CHECK_ANALYSIS_MAX_IDENTIFIER_BYTES = 255;

const identifierByteLength = (value: string): number =>
    new TextEncoder().encode(value).length;

const hashedOccurrenceId = (value: string): string =>
    `${HASHED_PREFIX}${sha256HexFromBytes(new TextEncoder().encode(value))}`;

const fitOccurrenceId = (value: string): string =>
    identifierByteLength(value) <= CHECK_ANALYSIS_MAX_IDENTIFIER_BYTES
        ? value
        : hashedOccurrenceId(value);

export type OccurrenceIdAllocate = (baseId: string) => string;

export const createTableOccurrenceIdAllocator = (): OccurrenceIdAllocate => {
    const used = new Set<string>();

    return (desiredId: string): string => {
        const fittedDesired = fitOccurrenceId(desiredId);

        if (!used.has(fittedDesired)) {
            used.add(fittedDesired);

            return fittedDesired;
        }

        let counter = 2;

        while (true) {
            const candidate = fitOccurrenceId(
                `${DUPLICATE_PREFIX}${counter}\u001f${desiredId}`
            );

            if (!used.has(candidate)) {
                used.add(candidate);

                return candidate;
            }

            counter += 1;
        }
    };
};

const defaultAllocate = (): OccurrenceIdAllocate =>
    createTableOccurrenceIdAllocator();

export interface TableCheckOccurrenceRef {
    readonly constraintIndex: number;
    readonly expression: string;
    readonly occurrenceId: string;
    readonly scope: 'table';
}

export interface FieldCheckOccurrenceRef {
    readonly expression: string;
    readonly fieldId: string;
    readonly occurrenceId: string;
    readonly scope: 'field';
}

export const listTableCheckOccurrences = (
    table: DBTable,
    allocate: OccurrenceIdAllocate = defaultAllocate()
): readonly TableCheckOccurrenceRef[] => {
    const entries: TableCheckOccurrenceRef[] = [];

    for (const [index, constraint] of (
        table.checkConstraints ?? []
    ).entries()) {
        const expression = constraint.expression;

        if (typeof expression !== 'string' || expression === '') {
            continue;
        }

        const baseId =
            typeof constraint.id === 'string' && constraint.id !== ''
                ? constraint.id
                : `${GENERATED_PREFIX}table:${index}`;
        const occurrenceId = allocate(baseId);

        entries.push({
            constraintIndex: index,
            expression,
            occurrenceId,
            scope: 'table',
        });
    }

    return entries;
};

export const listFieldCheckOccurrences = (
    table: DBTable,
    allocate: OccurrenceIdAllocate = defaultAllocate()
): readonly FieldCheckOccurrenceRef[] => {
    const entries: FieldCheckOccurrenceRef[] = [];

    for (const field of table.fields) {
        const expression =
            typeof field.check === 'string' && field.check !== ''
                ? field.check
                : null;

        if (expression === null) {
            continue;
        }

        const baseId = field.id;
        const occurrenceId = allocate(baseId);

        entries.push({
            expression,
            occurrenceId,
            scope: 'field',
            fieldId: field.id,
        });
    }

    return entries;
};

const buildTableSnapshot = (
    table: DBTable
): {
    snapshot: CheckAnalysisSnapshotTable | null;
    identities: CheckOccurrenceIdentity[];
} => {
    const allocate = createTableOccurrenceIdAllocator();
    const tableChecks = listTableCheckOccurrences(table, allocate);
    const fieldChecks = listFieldCheckOccurrences(table, allocate);

    if (tableChecks.length === 0 && fieldChecks.length === 0) {
        return { snapshot: null, identities: [] };
    }

    const checks: CheckAnalysisSnapshotCheck[] = [
        ...tableChecks.map((entry) => ({
            id: entry.occurrenceId,
            scope: 'table' as const,
            expression: entry.expression,
        })),
        ...fieldChecks.map((entry) => ({
            id: entry.occurrenceId,
            scope: 'field' as const,
            fieldId: entry.fieldId,
            expression: entry.expression,
        })),
    ];

    const identities: CheckOccurrenceIdentity[] = checks.map((check) => ({
        tableId: table.id,
        occurrenceId: check.id,
        scope: check.scope,
        fieldId: check.scope === 'field' ? check.fieldId : undefined,
    }));

    return {
        snapshot: {
            id: table.id,
            name: table.name,
            schema: table.schema ?? null,
            fields: table.fields.map((field) => ({
                id: field.id,
                name: field.name,
            })),
            checks,
        },
        identities,
    };
};

/**
 * Builds the minimal analysis snapshot from the original diagram.
 * Does not mutate the source diagram.
 */
export const buildCheckAnalysisSnapshot = (
    diagram: Diagram
): CheckAnalysisSnapshotBuildResult => {
    const tables: CheckAnalysisSnapshotTable[] = [];
    const identities: CheckOccurrenceIdentity[] = [];

    for (const table of diagram.tables ?? []) {
        const built = buildTableSnapshot(table);

        if (built.snapshot !== null) {
            tables.push(built.snapshot);
            identities.push(...built.identities);
        }
    }

    return {
        snapshot: {
            databaseType: diagram.databaseType,
            tables,
        },
        identities,
    };
};
