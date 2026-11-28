import { DatabaseType } from './database-type';
import type { DBRelationship } from './db-relationship';
import type { DBTable } from './db-table';
import {
    canonicalizeTagAssignments,
    tagAssignmentKey,
    type DiagramTag,
    type DiagramTagAssignment,
} from './diagram-tag';
import type { Diagram } from './diagram';

export type TagAssignmentGroupKind =
    | 'table'
    | 'view'
    | 'field'
    | 'relationship';

export interface TagAssignmentTarget {
    key: string;
    assignmentIds: string[];
    kind: TagAssignmentGroupKind;
    targetId: string;
    label: string;
    tableId?: string;
    fieldId?: string;
    relationshipId?: string;
    sourceTableId?: string;
    targetTableId?: string;
}

export interface TagAssignmentGroup {
    kind: TagAssignmentGroupKind;
    targets: TagAssignmentTarget[];
}

export interface IndexedTagAssignments {
    groupsByTagId: Map<string, TagAssignmentGroup[]>;
    countByTagId: Map<string, number>;
}

const GROUP_ORDER: readonly TagAssignmentGroupKind[] = [
    'table',
    'view',
    'field',
    'relationship',
];

const compareLabels = (left: string, right: string): number =>
    left.localeCompare(right);

/**
 * Resolves assignment labels from the current diagram.
 * Duplicate records of the same tag and target count once.
 * Assignments whose target or label cannot be resolved are omitted.
 */
export const indexTagAssignments = ({
    tags,
    tagAssignments,
    tables,
    relationships,
}: {
    tags: readonly DiagramTag[];
    tagAssignments: readonly DiagramTagAssignment[];
    tables: readonly DBTable[];
    relationships: readonly DBRelationship[];
}): IndexedTagAssignments => {
    const diagram: Diagram = {
        id: 'tag-assignment-index',
        name: '',
        databaseType: DatabaseType.GENERIC,
        createdAt: new Date(0),
        updatedAt: new Date(0),
        tags: [...tags],
        tagAssignments: [...tagAssignments],
        tables: [...tables],
        relationships: [...relationships],
    };
    const canonical = canonicalizeTagAssignments(diagram);
    const tablesById = new Map(tables.map((table) => [table.id, table]));
    const fieldsById = new Map<
        string,
        { id: string; name: string; table: DBTable }
    >();

    for (const table of tables) {
        for (const field of table.fields) {
            fieldsById.set(field.id, { id: field.id, name: field.name, table });
        }
    }

    const relationshipsById = new Map(
        relationships.map((relationship) => [relationship.id, relationship])
    );
    const grouped = new Map<string, Map<string, TagAssignmentTarget>>();

    for (const assignment of canonical.tagAssignments ?? []) {
        const resolved = resolveAssignment(
            assignment,
            tablesById,
            fieldsById,
            relationshipsById
        );

        if (!resolved) {
            continue;
        }

        const byKey = grouped.get(assignment.tagId) ?? new Map();
        const current = byKey.get(resolved.key);

        if (current) {
            current.assignmentIds.push(assignment.id);
        } else {
            byKey.set(resolved.key, {
                ...resolved,
                assignmentIds: [assignment.id],
            });
        }

        grouped.set(assignment.tagId, byKey);
    }

    const groupsByTagId = new Map<string, TagAssignmentGroup[]>();
    const countByTagId = new Map<string, number>();

    for (const tag of tags) {
        const targets = [...(grouped.get(tag.id)?.values() ?? [])];
        const groups: TagAssignmentGroup[] = [];

        for (const kind of GROUP_ORDER) {
            const kindTargets = targets
                .filter((target) => target.kind === kind)
                .sort((left, right) => compareLabels(left.label, right.label));

            if (kindTargets.length > 0) {
                groups.push({ kind, targets: kindTargets });
            }
        }

        groupsByTagId.set(tag.id, groups);
        countByTagId.set(
            tag.id,
            groups.reduce((total, group) => total + group.targets.length, 0)
        );
    }

    return { groupsByTagId, countByTagId };
};

const resolveAssignment = (
    assignment: DiagramTagAssignment,
    tablesById: ReadonlyMap<string, DBTable>,
    fieldsById: ReadonlyMap<
        string,
        { id: string; name: string; table: DBTable }
    >,
    relationshipsById: ReadonlyMap<string, DBRelationship>
): Omit<TagAssignmentTarget, 'assignmentIds'> | null => {
    if (assignment.targetType === 'table') {
        const table = tablesById.get(assignment.targetId);

        if (!table) {
            return null;
        }

        return {
            key: tagAssignmentKey(assignment),
            kind: table.isView ? 'view' : 'table',
            targetId: table.id,
            label: table.name,
            tableId: table.id,
        };
    }

    if (assignment.targetType === 'field') {
        const field = fieldsById.get(assignment.targetId);

        if (!field) {
            return null;
        }

        return {
            key: tagAssignmentKey(assignment),
            kind: 'field',
            targetId: field.id,
            label: `${field.table.name}.${field.name}`,
            tableId: field.table.id,
            fieldId: field.id,
        };
    }

    const relationship = relationshipsById.get(assignment.targetId);

    if (!relationship) {
        return null;
    }

    const sourceTable = tablesById.get(relationship.sourceTableId);
    const targetTable = tablesById.get(relationship.targetTableId);
    const sourceField = fieldsById.get(relationship.sourceFieldId);
    const targetField = fieldsById.get(relationship.targetFieldId);

    if (!sourceTable || !targetTable || !sourceField || !targetField) {
        return null;
    }

    return {
        key: tagAssignmentKey(assignment),
        kind: 'relationship',
        targetId: relationship.id,
        label: `${sourceTable.name}.${sourceField.name} -> ${targetTable.name}.${targetField.name}`,
        relationshipId: relationship.id,
        sourceTableId: relationship.sourceTableId,
        targetTableId: relationship.targetTableId,
    };
};
