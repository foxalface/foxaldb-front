import type { Area } from '@/lib/domain/area';
import type { DBCheckConstraint } from '@/lib/domain/db-check-constraint';
import type { DBCustomType } from '@/lib/domain/db-custom-type';
import type { DBDependency } from '@/lib/domain/db-dependency';
import type { DBField } from '@/lib/domain/db-field';
import type { DBIndex } from '@/lib/domain/db-index';
import { getTableIndexesWithPrimaryKey } from '@/lib/domain/db-index';
import type { DBRelationship } from '@/lib/domain/db-relationship';
import type { DBTable } from '@/lib/domain/db-table';
import type { Diagram } from '@/lib/domain/diagram';
import type {
    DiagramTag,
    DiagramTagAssignment,
} from '@/lib/domain/diagram-tag';
import {
    canonicalSavedFilterDefinition,
    parseSavedFilter,
    type DiagramSavedFilter,
} from '@/lib/domain/diagram-saved-filter';
import type { Note } from '@/lib/domain/note';
import { DatabaseType } from '@/lib/domain/database-type';
import { dbIndexSchema } from '@/lib/domain/db-index';
import { z } from 'zod';

export interface CommittedAction {
    action: string;
    data: Record<string, unknown>;
}

export class CommittedActionApplyError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'CommittedActionApplyError';
    }
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
    typeof value === 'object' && value !== null && !Array.isArray(value);

const stringIds = (value: unknown): string[] => {
    if (!Array.isArray(value)) {
        throw new CommittedActionApplyError('missing_ids');
    }

    return value.map((item) => {
        if (typeof item !== 'string' || item.length === 0) {
            throw new CommittedActionApplyError('missing_ids');
        }

        return item;
    });
};

const requireId = (value: unknown): string => {
    if (typeof value !== 'string' || value.length === 0) {
        throw new CommittedActionApplyError('missing_id');
    }

    return value;
};

const records = (value: unknown): Record<string, unknown>[] => {
    if (!Array.isArray(value)) {
        throw new CommittedActionApplyError('missing_list');
    }

    return value.map((item) => {
        if (!isRecord(item)) {
            throw new CommittedActionApplyError('missing_list');
        }

        return item;
    });
};

const sameJson = (left: unknown, right: unknown): boolean =>
    JSON.stringify(left) === JSON.stringify(right);

const assignAllowed = <T extends object>(
    target: T,
    patch: Record<string, unknown>,
    allowed: readonly (keyof T)[]
): T => {
    const next: T = { ...target };

    for (const key of allowed) {
        if (Object.prototype.hasOwnProperty.call(patch, key)) {
            const value = patch[key as string];
            (next as Record<string, unknown>)[key as string] = value;
        }
    }

    return next;
};

const stableIndexes = (table: DBTable): DBIndex[] => {
    const primaryKeyFields = table.fields
        .filter((field) => field.primaryKey)
        .map((field) => field.id);
    const indexes = getTableIndexesWithPrimaryKey({ table });

    return indexes.map((index) => {
        if (!index.isPrimaryKey || primaryKeyFields.length === 0) {
            return index;
        }

        const keptExisting = table.indexes.some(
            (existing) => existing.isPrimaryKey && existing.id === index.id
        );

        if (keptExisting) {
            return index;
        }

        return {
            ...index,
            id: `pk_${table.id}_${primaryKeyFields.join('_')}`,
        };
    });
};

const indexesWithoutField = (indexes: DBIndex[], fieldId: string): DBIndex[] =>
    indexes.flatMap((index) => {
        const fieldIds = index.fieldIds.filter((id) => id !== fieldId);

        if (fieldIds.length === 0) {
            return [];
        }

        return [{ ...index, fieldIds }];
    });

const canonicalIndexes = (value: unknown): DBIndex[] | null => {
    if (value === undefined) {
        return null;
    }

    const parsed = z.array(dbIndexSchema).safeParse(value);

    if (!parsed.success) {
        throw new CommittedActionApplyError('invalid_indexes');
    }

    return parsed.data;
};

const withoutIds = <T extends { id: string }>(
    items: readonly T[],
    ids: readonly string[]
): T[] => items.filter((item) => !ids.includes(item.id));

const upsertList = <T extends { id: string }>(
    items: readonly T[],
    incoming: readonly T[]
): T[] => {
    const next = [...items];

    for (const item of incoming) {
        const existing = next.find((candidate) => candidate.id === item.id);

        if (!existing) {
            next.push(item);
            continue;
        }

        if (!sameJson(existing, item)) {
            throw new CommittedActionApplyError('conflicting_entity');
        }
    }

    return next;
};

const patchById = <T extends { id: string }>(
    items: readonly T[],
    id: string,
    patch: Record<string, unknown>,
    allowed: readonly (keyof T)[]
): T[] => {
    let found = false;
    const next = items.map((item) => {
        if (item.id !== id) {
            return item;
        }

        found = true;
        return assignAllowed(item, patch, allowed);
    });

    if (!found) {
        throw new CommittedActionApplyError('missing_operation_target');
    }

    return next;
};

const findTable = (diagram: Diagram, tableId: string): DBTable => {
    const table = (diagram.tables ?? []).find((item) => item.id === tableId);

    if (!table) {
        throw new CommittedActionApplyError('missing_operation_target');
    }

    return table;
};

const replaceTable = (diagram: Diagram, table: DBTable): Diagram => ({
    ...diagram,
    tables: (diagram.tables ?? []).map((item) =>
        item.id === table.id ? table : item
    ),
});

const TABLE_KEYS = [
    'name',
    'schema',
    'x',
    'y',
    'color',
    'isView',
    'isMaterializedView',
    'width',
    'comments',
    'order',
    'expanded',
    'parentAreaId',
] as const satisfies readonly (keyof DBTable)[];

const FIELD_KEYS = [
    'name',
    'type',
    'primaryKey',
    'unique',
    'nullable',
    'increment',
    'isArray',
    'characterMaximumLength',
    'precision',
    'scale',
    'default',
    'collation',
    'comments',
    'check',
] as const satisfies readonly (keyof DBField)[];

const RELATIONSHIP_KEYS = [
    'name',
    'sourceSchema',
    'sourceTableId',
    'targetSchema',
    'targetTableId',
    'sourceFieldId',
    'targetFieldId',
    'sourceCardinality',
    'targetCardinality',
    'onDelete',
    'onUpdate',
] as const satisfies readonly (keyof DBRelationship)[];

const DEPENDENCY_KEYS = [
    'tableId',
    'dependentTableId',
    'schema',
    'dependentSchema',
] as const satisfies readonly (keyof DBDependency)[];

const NOTE_KEYS = [
    'content',
    'x',
    'y',
    'width',
    'height',
    'color',
    'order',
] as const satisfies readonly (keyof Note)[];

const AREA_KEYS = [
    'name',
    'x',
    'y',
    'width',
    'height',
    'color',
    'order',
] as const satisfies readonly (keyof Area)[];

const CUSTOM_TYPE_KEYS = [
    'schema',
    'name',
    'kind',
    'values',
    'fields',
    'order',
] as const satisfies readonly (keyof DBCustomType)[];

const CHECK_KEYS = [
    'expression',
] as const satisfies readonly (keyof DBCheckConstraint)[];

const INDEX_KEYS = [
    'name',
    'unique',
    'fieldIds',
    'type',
    'isPrimaryKey',
    'comments',
] as const satisfies readonly (keyof DBIndex)[];

const patchRecord = (
    data: Record<string, unknown>
): Record<string, unknown> => {
    const attributes =
        data.attributes ??
        data.table ??
        data.field ??
        data.note ??
        data.area ??
        data.relationship ??
        data.dependency ??
        data.customType ??
        data.index ??
        data.constraint;

    if (!isRecord(attributes)) {
        throw new CommittedActionApplyError('missing_attributes');
    }

    return attributes;
};

const removeAssignments = (
    diagram: Diagram,
    ids: readonly string[]
): Diagram => ({
    ...diagram,
    tagAssignments: withoutIds(diagram.tagAssignments ?? [], ids),
});

const assignmentIdsFor = (
    diagram: Diagram,
    predicate: (assignment: DiagramTagAssignment) => boolean
): string[] =>
    (diagram.tagAssignments ?? [])
        .filter(predicate)
        .map((assignment) => assignment.id);

const readSavedFilter = (value: unknown): DiagramSavedFilter => {
    const parsed = parseSavedFilter(value);

    if (!parsed) {
        throw new CommittedActionApplyError('invalid_saved_filter');
    }

    return parsed;
};

const addSavedFilters = (
    diagram: Diagram,
    data: Record<string, unknown>
): Diagram => {
    const incoming = records(data.filters).map((filter) =>
        readSavedFilter(filter)
    );
    let next = diagram.savedFilters ?? [];

    for (const filter of incoming) {
        const existing = next.find((item) => item.id === filter.id);

        if (!existing) {
            next = [...next, filter];
            continue;
        }

        if (
            canonicalSavedFilterDefinition(existing) !==
            canonicalSavedFilterDefinition(filter)
        ) {
            throw new CommittedActionApplyError('conflicting_entity');
        }
    }

    return { ...diagram, savedFilters: next };
};

const updateSavedFilter = (
    diagram: Diagram,
    data: Record<string, unknown>
): Diagram => {
    const filter = readSavedFilter(data.filter);
    const id = requireId(data.id);

    if (filter.id !== id) {
        throw new CommittedActionApplyError('invalid_saved_filter');
    }

    const current = diagram.savedFilters ?? [];
    const existing = current.find((item) => item.id === id);

    if (!existing) {
        throw new CommittedActionApplyError('missing_operation_target');
    }

    if (
        canonicalSavedFilterDefinition(existing) ===
        canonicalSavedFilterDefinition(filter)
    ) {
        return diagram;
    }

    const baseDefinitionHash = data.baseDefinitionHash;

    if (typeof baseDefinitionHash !== 'string') {
        throw new CommittedActionApplyError('invalid_saved_filter');
    }

    return {
        ...diagram,
        savedFilters: current.map((item) => (item.id === id ? filter : item)),
    };
};

const removeSavedFilters = (
    diagram: Diagram,
    data: Record<string, unknown>
): Diagram => {
    const ids = new Set(stringIds(data.savedFilterIds));
    const bases = isRecord(data.baseDefinitions) ? data.baseDefinitions : null;

    return {
        ...diagram,
        savedFilters: (diagram.savedFilters ?? []).filter((filter) => {
            if (!ids.has(filter.id)) {
                return true;
            }

            if (bases === null) {
                return false;
            }

            const expected = bases[filter.id];

            return (
                typeof expected !== 'string' ||
                canonicalSavedFilterDefinition(filter) !== expected
            );
        }),
    };
};

/**
 * Applies the actions the server actually committed.
 * A snapshot boundary cannot be applied as a patch.
 */
export const applyCommittedActions = (
    diagram: Diagram,
    actions: readonly CommittedAction[]
): { diagram: Diagram; needsSnapshot: boolean } => {
    let next = structuredClone(diagram);

    for (const action of actions) {
        if (
            action.action === 'snapshot_boundary' ||
            action.action === 'replace_document'
        ) {
            return { diagram: next, needsSnapshot: true };
        }

        next = applyOne(next, action);
    }

    return { diagram: next, needsSnapshot: false };
};

const applyOne = (diagram: Diagram, action: CommittedAction): Diagram => {
    const data = action.data;

    switch (action.action) {
        case 'update_diagram_name': {
            const name = data.name;

            if (typeof name !== 'string' || name.trim().length === 0) {
                throw new CommittedActionApplyError('invalid_operation');
            }

            return { ...diagram, name };
        }
        case 'update_database': {
            const databaseType = data.databaseType;

            if (
                typeof databaseType !== 'string' ||
                !Object.values(DatabaseType).includes(
                    databaseType as DatabaseType
                )
            ) {
                throw new CommittedActionApplyError('invalid_operation');
            }

            const next: Diagram = {
                ...diagram,
                databaseType: databaseType as DatabaseType,
            };

            if (Object.prototype.hasOwnProperty.call(data, 'databaseEdition')) {
                const edition = data.databaseEdition;
                next.databaseEdition =
                    typeof edition === 'string'
                        ? (edition as Diagram['databaseEdition'])
                        : undefined;
            }

            return next;
        }
        case 'add_tables':
            return {
                ...diagram,
                tables: upsertList(
                    diagram.tables ?? [],
                    records(data.tables) as unknown as DBTable[]
                ),
            };
        case 'update_table': {
            const table = findTable(diagram, requireId(data.id));
            return replaceTable(
                diagram,
                assignAllowed(table, patchRecord(data), TABLE_KEYS)
            );
        }
        case 'remove_tables':
            return removeTables(diagram, data);
        case 'add_field':
            return addField(diagram, data);
        case 'update_field':
            return updateField(diagram, data);
        case 'remove_field':
            return removeField(diagram, data);
        case 'add_index':
            return addNested(diagram, data, 'indexes', 'index');
        case 'update_index':
            return updateNested(diagram, data, 'indexes', INDEX_KEYS);
        case 'remove_index':
            return removeNested(diagram, data, 'indexes', 'indexId');
        case 'add_check_constraint':
            return addNested(diagram, data, 'checkConstraints', 'constraint');
        case 'update_check_constraint':
            return updateNested(diagram, data, 'checkConstraints', CHECK_KEYS);
        case 'remove_check_constraint':
            return removeNested(
                diagram,
                data,
                'checkConstraints',
                'constraintId'
            );
        case 'add_relationships':
            return {
                ...diagram,
                relationships: upsertList(
                    diagram.relationships ?? [],
                    records(data.relationships) as unknown as DBRelationship[]
                ),
            };
        case 'update_relationship':
            return {
                ...diagram,
                relationships: patchById(
                    diagram.relationships ?? [],
                    requireId(data.id),
                    patchRecord(data),
                    RELATIONSHIP_KEYS
                ),
            };
        case 'remove_relationships':
            return {
                ...diagram,
                relationships: withoutIds(
                    diagram.relationships ?? [],
                    stringIds(data.relationshipIds)
                ),
            };
        case 'add_dependencies':
            return {
                ...diagram,
                dependencies: upsertList(
                    diagram.dependencies ?? [],
                    records(data.dependencies) as unknown as DBDependency[]
                ),
            };
        case 'update_dependency':
            return {
                ...diagram,
                dependencies: patchById(
                    diagram.dependencies ?? [],
                    requireId(data.id),
                    patchRecord(data),
                    DEPENDENCY_KEYS
                ),
            };
        case 'remove_dependencies':
            return {
                ...diagram,
                dependencies: withoutIds(
                    diagram.dependencies ?? [],
                    stringIds(data.dependencyIds)
                ),
            };
        case 'add_notes':
            return {
                ...diagram,
                notes: upsertList(
                    diagram.notes ?? [],
                    records(data.notes) as unknown as Note[]
                ),
            };
        case 'update_note':
            return {
                ...diagram,
                notes: patchById(
                    diagram.notes ?? [],
                    requireId(data.id),
                    patchRecord(data),
                    NOTE_KEYS
                ),
            };
        case 'remove_notes':
            return {
                ...diagram,
                notes: withoutIds(diagram.notes ?? [], stringIds(data.noteIds)),
            };
        case 'add_areas':
            return {
                ...diagram,
                areas: upsertList(
                    diagram.areas ?? [],
                    records(data.areas) as unknown as Area[]
                ),
            };
        case 'update_area':
            return {
                ...diagram,
                areas: patchById(
                    diagram.areas ?? [],
                    requireId(data.id),
                    patchRecord(data),
                    AREA_KEYS
                ),
            };
        case 'remove_areas':
            return removeAreas(diagram, data);
        case 'add_custom_types':
            return {
                ...diagram,
                customTypes: upsertList(
                    diagram.customTypes ?? [],
                    records(data.customTypes) as unknown as DBCustomType[]
                ),
            };
        case 'update_custom_type':
            return {
                ...diagram,
                customTypes: patchById(
                    diagram.customTypes ?? [],
                    requireId(data.id),
                    patchRecord(data),
                    CUSTOM_TYPE_KEYS
                ),
            };
        case 'remove_custom_types':
            return {
                ...diagram,
                customTypes: withoutIds(
                    diagram.customTypes ?? [],
                    stringIds(data.customTypeIds)
                ),
            };
        case 'add_tags':
            return {
                ...diagram,
                tags: upsertList(
                    diagram.tags ?? [],
                    records(data.tags) as unknown as DiagramTag[]
                ),
            };
        case 'update_tag': {
            const attributes = patchRecord(data);
            const name = attributes.name;

            if (typeof name !== 'string') {
                throw new CommittedActionApplyError('invalid_operation');
            }

            return {
                ...diagram,
                tags: patchById(
                    diagram.tags ?? [],
                    requireId(data.id),
                    { name },
                    ['name']
                ),
            };
        }
        case 'remove_tags':
            return removeTags(diagram, data);
        case 'add_tag_assignments':
            return {
                ...diagram,
                tagAssignments: upsertList(
                    diagram.tagAssignments ?? [],
                    records(
                        data.assignments
                    ) as unknown as DiagramTagAssignment[]
                ),
            };
        case 'remove_tag_assignments':
            return removeAssignments(diagram, stringIds(data.assignmentIds));
        case 'add_saved_filters':
            return addSavedFilters(diagram, data);
        case 'update_saved_filter':
            return updateSavedFilter(diagram, data);
        case 'remove_saved_filters':
            return removeSavedFilters(diagram, data);
        default:
            throw new CommittedActionApplyError(
                `unknown_action:${action.action}`
            );
    }
};

const addNested = (
    diagram: Diagram,
    data: Record<string, unknown>,
    bucket: 'indexes' | 'checkConstraints',
    itemKey: 'index' | 'constraint'
): Diagram => {
    const table = findTable(diagram, requireId(data.tableId));
    const item = data[itemKey];

    if (!isRecord(item) || typeof item.id !== 'string') {
        throw new CommittedActionApplyError('invalid_operation');
    }

    if (bucket === 'indexes') {
        const indexes = upsertList(table.indexes, [item as unknown as DBIndex]);
        return replaceTable(diagram, { ...table, indexes });
    }

    const checkConstraints = upsertList(table.checkConstraints ?? [], [
        item as unknown as DBCheckConstraint,
    ]);
    return replaceTable(diagram, { ...table, checkConstraints });
};

const updateNested = (
    diagram: Diagram,
    data: Record<string, unknown>,
    bucket: 'indexes' | 'checkConstraints',
    allowed: readonly (keyof DBIndex)[] | readonly (keyof DBCheckConstraint)[]
): Diagram => {
    const table = findTable(diagram, requireId(data.tableId));
    const id = requireId(data.id ?? data.indexId ?? data.constraintId);
    const patch = patchRecord(data);

    if (bucket === 'indexes') {
        return replaceTable(diagram, {
            ...table,
            indexes: patchById(
                table.indexes,
                id,
                patch,
                allowed as readonly (keyof DBIndex)[]
            ),
        });
    }

    return replaceTable(diagram, {
        ...table,
        checkConstraints: patchById(
            table.checkConstraints ?? [],
            id,
            patch,
            allowed as readonly (keyof DBCheckConstraint)[]
        ),
    });
};

const removeNested = (
    diagram: Diagram,
    data: Record<string, unknown>,
    bucket: 'indexes' | 'checkConstraints',
    idKey: 'indexId' | 'constraintId'
): Diagram => {
    const table = findTable(diagram, requireId(data.tableId));
    const id = requireId(data[idKey] ?? data.id);
    const current =
        bucket === 'indexes' ? table.indexes : (table.checkConstraints ?? []);

    if (!current.some((item) => item.id === id)) {
        throw new CommittedActionApplyError('missing_operation_target');
    }

    if (bucket === 'indexes') {
        return replaceTable(diagram, {
            ...table,
            indexes: table.indexes.filter((item) => item.id !== id),
        });
    }

    return replaceTable(diagram, {
        ...table,
        checkConstraints: (table.checkConstraints ?? []).filter(
            (item) => item.id !== id
        ),
    });
};

const addField = (diagram: Diagram, data: Record<string, unknown>): Diagram => {
    const table = findTable(diagram, requireId(data.tableId));
    const field = data.field;

    if (!isRecord(field) || typeof field.id !== 'string') {
        throw new CommittedActionApplyError('invalid_operation');
    }

    const fields = upsertList(table.fields, [field as unknown as DBField]);
    const indexes =
        canonicalIndexes(data.indexes) ?? stableIndexes({ ...table, fields });

    return replaceTable(diagram, { ...table, fields, indexes });
};

const updateField = (
    diagram: Diagram,
    data: Record<string, unknown>
): Diagram => {
    const table = findTable(diagram, requireId(data.tableId));
    const fieldId = requireId(data.fieldId);
    const fields = patchById(
        table.fields,
        fieldId,
        patchRecord(data),
        FIELD_KEYS
    );
    const indexes =
        canonicalIndexes(data.indexes) ?? stableIndexes({ ...table, fields });

    return replaceTable(diagram, { ...table, fields, indexes });
};

const removeField = (
    diagram: Diagram,
    data: Record<string, unknown>
): Diagram => {
    const table = findTable(diagram, requireId(data.tableId));
    const fieldId = requireId(data.fieldId);

    if (!table.fields.some((field) => field.id === fieldId)) {
        throw new CommittedActionApplyError('missing_operation_target');
    }

    const fields = table.fields.filter((field) => field.id !== fieldId);
    const indexes =
        canonicalIndexes(data.indexes) ??
        indexesWithoutField(stableIndexes({ ...table, fields }), fieldId);
    const derivedRelationshipIds = (diagram.relationships ?? [])
        .filter(
            (relationship) =>
                relationship.sourceFieldId === fieldId ||
                relationship.targetFieldId === fieldId
        )
        .map((relationship) => relationship.id);
    const relationshipIds = Array.from(
        new Set([
            ...derivedRelationshipIds,
            ...(Array.isArray(data.relationshipIds)
                ? stringIds(data.relationshipIds)
                : []),
        ])
    );
    const relationshipIdSet = new Set(relationshipIds);
    const derivedAssignmentIds = assignmentIdsFor(
        diagram,
        (assignment) =>
            (assignment.targetType === 'field' &&
                assignment.targetId === fieldId) ||
            (assignment.targetType === 'relationship' &&
                relationshipIdSet.has(assignment.targetId))
    );
    const assignmentIds = Array.from(
        new Set([
            ...derivedAssignmentIds,
            ...(Array.isArray(data.assignmentIds)
                ? stringIds(data.assignmentIds)
                : []),
        ])
    );

    return removeAssignments(
        {
            ...replaceTable(diagram, { ...table, fields, indexes }),
            relationships: withoutIds(
                diagram.relationships ?? [],
                relationshipIds
            ),
        },
        assignmentIds
    );
};

const removeTables = (
    diagram: Diagram,
    data: Record<string, unknown>
): Diagram => {
    const tableIds = stringIds(data.tableIds);
    const tables = diagram.tables ?? [];

    if (tableIds.some((id) => !tables.some((table) => table.id === id))) {
        throw new CommittedActionApplyError('missing_operation_target');
    }

    const removedTables = tables.filter((table) => tableIds.includes(table.id));
    const fieldIds = new Set(
        removedTables.flatMap((table) => table.fields.map((field) => field.id))
    );
    const tableIdSet = new Set(tableIds);
    const relationshipIds = (diagram.relationships ?? [])
        .filter(
            (relationship) =>
                tableIdSet.has(relationship.sourceTableId) ||
                tableIdSet.has(relationship.targetTableId) ||
                fieldIds.has(relationship.sourceFieldId) ||
                fieldIds.has(relationship.targetFieldId)
        )
        .map((relationship) => relationship.id);
    const dependencyIds = (diagram.dependencies ?? [])
        .filter(
            (dependency) =>
                tableIdSet.has(dependency.tableId) ||
                tableIdSet.has(dependency.dependentTableId)
        )
        .map((dependency) => dependency.id);
    const relationshipIdSet = new Set(relationshipIds);
    const assignmentIds = assignmentIdsFor(
        diagram,
        (assignment) =>
            (assignment.targetType === 'table' &&
                tableIdSet.has(assignment.targetId)) ||
            (assignment.targetType === 'field' &&
                fieldIds.has(assignment.targetId)) ||
            (assignment.targetType === 'relationship' &&
                relationshipIdSet.has(assignment.targetId))
    );

    return {
        ...removeAssignments(diagram, assignmentIds),
        tables: withoutIds(tables, tableIds),
        relationships: withoutIds(diagram.relationships ?? [], relationshipIds),
        dependencies: withoutIds(diagram.dependencies ?? [], dependencyIds),
    };
};

const removeAreas = (
    diagram: Diagram,
    data: Record<string, unknown>
): Diagram => {
    const areaIds = new Set(stringIds(data.areaIds));

    return {
        ...diagram,
        areas: (diagram.areas ?? []).filter((area) => !areaIds.has(area.id)),
        tables: (diagram.tables ?? []).map((table) =>
            table.parentAreaId && areaIds.has(table.parentAreaId)
                ? { ...table, parentAreaId: null }
                : table
        ),
    };
};

const removeTags = (
    diagram: Diagram,
    data: Record<string, unknown>
): Diagram => {
    const tagIds = new Set(stringIds(data.tagIds));
    const derived = assignmentIdsFor(diagram, (assignment) =>
        tagIds.has(assignment.tagId)
    );
    const assignmentIds = Array.from(
        new Set([
            ...derived,
            ...(Array.isArray(data.assignmentIds)
                ? stringIds(data.assignmentIds)
                : []),
        ])
    );

    return {
        ...removeAssignments(diagram, assignmentIds),
        tags: (diagram.tags ?? []).filter((tag) => !tagIds.has(tag.id)),
    };
};

export const replayOverlayActions = (
    confirmed: Diagram,
    operations: readonly { actions: readonly CommittedAction[] }[]
): Diagram => {
    let next = confirmed;

    for (const operation of operations) {
        const applied = applyCommittedActions(next, operation.actions);

        if (applied.needsSnapshot) {
            throw new CommittedActionApplyError('snapshot_in_overlay');
        }

        next = applied.diagram;
    }

    return next;
};
