import type { Diagram } from '@/lib/domain/diagram';
import type { DBDependency } from '@/lib/domain/db-dependency';
import type { DBField } from '@/lib/domain/db-field';
import type { DBRelationship } from '@/lib/domain/db-relationship';
import type { DBTable } from '@/lib/domain/db-table';
import { snapshotMergeBaseDiagram } from '../snapshot-merge-base-diagram';
import type {
    AttributeChange,
    DiffOperation,
    FieldIdentity,
    JsonValue,
    RelationshipIdentity,
    TableIdentity,
    ViewIdentity,
} from '../diff-types';
import {
    applyFieldAttributeChange,
    applyRelationshipAttributeChange,
    applyTableAttributeChange,
    checksFromSemanticChange,
    extractCustomTypeFromFieldTypeChange,
    indexesFromSemanticChange,
} from './apply-preview-attributes';
import {
    fieldExistsOnTable,
    findIncomingField,
    findIncomingRelationship,
    findIncomingTable,
    findIncomingView,
} from './incoming-lookup';
import {
    fieldIdentityKey,
    resolvePreviewSchema,
    semanticIdentityKey,
    tableIdentityKey,
    viewIdentityKey,
} from './identity-key';
import {
    createPreviewIdentityRegistry,
    registerTableRenameAliases,
} from './preview-identity-registry';
import type { PreviewIdentityRegistry } from './preview-identity-registry';
import { transformRelationshipIdentityForIncoming } from './transform-relationship-identity-for-incoming';
import {
    defaultPreviewTableWidth,
    PreviewTablePlacement,
} from './preview-placement';
import {
    previewCheckId,
    previewDependencyId,
    previewFieldId,
    previewIndexId,
    previewRelationshipId,
    previewTableId,
} from './preview-id';
import type {
    BuildSchemaMergePreviewInput,
    MergeChangeVisual,
    MergePreviewDecorations,
    SchemaMergePreviewResult,
} from './preview-types';
import { emptyMergePreviewDecorations } from './preview-types';

const cloneField = (field: DBField, id: string): DBField => ({
    ...structuredClone(field),
    id,
});

const cloneTableFromIncoming = (
    incoming: DBTable,
    tableId: string,
    position: { x: number; y: number },
    defaultSchema: string | null
): DBTable => {
    const schema = resolvePreviewSchema(incoming.schema, defaultSchema);

    return {
        ...structuredClone(incoming),
        id: tableId,
        schema,
        x: position.x,
        y: position.y,
        width: defaultPreviewTableWidth(),
        expanded: true,
        fields: [],
        indexes: [],
        checkConstraints: incoming.checkConstraints
            ? []
            : incoming.checkConstraints,
    };
};

const materializeAddedTableChildren = (
    table: DBTable,
    incoming: DBTable
): void => {
    const previewFieldIdByIncomingId = new Map<string, string>();

    for (const incomingField of incoming.fields) {
        const previewField = table.fields.find(
            (field) => field.name === incomingField.name
        );

        if (previewField) {
            previewFieldIdByIncomingId.set(incomingField.id, previewField.id);
        }
    }

    table.indexes = (incoming.indexes ?? []).flatMap((index) => {
        const fieldIds: string[] = [];

        for (const incomingFieldId of index.fieldIds) {
            const previewFieldId =
                previewFieldIdByIncomingId.get(incomingFieldId);

            if (!previewFieldId) {
                return [];
            }

            fieldIds.push(previewFieldId);
        }

        if (fieldIds.length === 0) {
            return [];
        }

        return [
            {
                ...structuredClone(index),
                id: previewIndexId(
                    `${table.id}:${index.name}:${fieldIds.join(',')}`
                ),
                fieldIds,
            },
        ];
    });

    table.checkConstraints = incoming.checkConstraints
        ? incoming.checkConstraints
              .filter((check) => check.expression.trim().length > 0)
              .map((check, index) => ({
                  ...structuredClone(check),
                  id: previewCheckId(
                      `${table.id}:${check.expression}:${index}`
                  ),
              }))
        : incoming.checkConstraints;
};

const isJsonRecord = (
    value: JsonValue
): value is { [key: string]: JsonValue } =>
    typeof value === 'object' && value !== null && !Array.isArray(value);

const dependencyDocument = (
    tableId: string,
    dependentTableId: string
): DBDependency => ({
    id: previewDependencyId(`${dependentTableId}:${tableId}`),
    schema: null,
    tableId,
    dependentSchema: null,
    dependentTableId,
    createdAt: 0,
});

const replaceTableDependencies = (
    diagram: Diagram,
    dependentTableId: string,
    after: JsonValue,
    registry: PreviewIdentityRegistry,
    defaultSchema: string | null
): void => {
    diagram.dependencies = (diagram.dependencies ?? []).filter(
        (dependency) => dependency.dependentTableId !== dependentTableId
    );

    if (!Array.isArray(after)) {
        return;
    }

    for (const edge of after) {
        if (!isJsonRecord(edge) || typeof edge.table !== 'string') {
            continue;
        }

        if (edge.table === '') {
            continue;
        }

        const schema = resolvePreviewSchema(
            typeof edge.schema === 'string' || edge.schema === null
                ? edge.schema
                : null,
            defaultSchema
        );
        const targetId = registry.resolveTableOrViewId(schema, edge.table);

        if (!targetId) {
            continue;
        }

        diagram.dependencies = [
            ...(diagram.dependencies ?? []),
            dependencyDocument(targetId, dependentTableId),
        ];
    }
};

const projectAddedTableDependencies = (
    diagram: Diagram,
    incomingDiagram: Diagram,
    incoming: DBTable,
    dependentTableId: string,
    registry: PreviewIdentityRegistry,
    defaultSchema: string | null
): void => {
    for (const dependency of incomingDiagram.dependencies ?? []) {
        if (dependency.dependentTableId !== incoming.id) {
            continue;
        }

        const incomingTarget = (incomingDiagram.tables ?? []).find(
            (table) => table.id === dependency.tableId
        );

        if (!incomingTarget) {
            continue;
        }

        const targetId = registry.resolveTableOrViewId(
            resolvePreviewSchema(incomingTarget.schema, defaultSchema),
            incomingTarget.name
        );

        if (!targetId) {
            continue;
        }

        diagram.dependencies = [
            ...(diagram.dependencies ?? []),
            dependencyDocument(targetId, dependentTableId),
        ];
    }
};

const applyTableCollectionChanges = (
    diagram: Diagram,
    table: DBTable,
    changes: readonly AttributeChange[],
    registry: PreviewIdentityRegistry,
    defaultSchema: string | null
): void => {
    for (const change of changes) {
        if (change.attribute === 'indexes') {
            table.indexes = indexesFromSemanticChange(table, change.after);
            continue;
        }

        if (change.attribute === 'checks') {
            table.checkConstraints = checksFromSemanticChange(
                table.id,
                change.after
            );
            continue;
        }

        if (change.attribute === 'dependencies') {
            replaceTableDependencies(
                diagram,
                table.id,
                change.after,
                registry,
                defaultSchema
            );
        }
    }
};

const setDecoration = (
    decorations: MergePreviewDecorations,
    category: DiffOperation['category'],
    id: string,
    operation: DiffOperation,
    visual: MergeChangeVisual
): void => {
    const entry = { change: visual, operationId: operation.id };

    switch (category) {
        case 'table':
        case 'view':
            decorations.tables[id] = entry;
            break;
        case 'field':
            decorations.fields[id] = entry;
            break;
        case 'relationship':
            decorations.relationships[id] = entry;
            break;
        default:
            break;
    }
};

const findTableByEntityId = (
    diagram: Diagram,
    entityId: string
): DBTable | null =>
    (diagram.tables ?? []).find((table) => table.id === entityId) ?? null;

const findFieldByEntityId = (
    diagram: Diagram,
    entityId: string
): { table: DBTable; field: DBField } | null => {
    for (const table of diagram.tables ?? []) {
        const field = table.fields.find(
            (candidate) => candidate.id === entityId
        );

        if (field) {
            return { table, field };
        }
    }

    return null;
};

const findRelationshipByEntityId = (
    diagram: Diagram,
    entityId: string
): DBRelationship | null =>
    (diagram.relationships ?? []).find(
        (relationship) => relationship.id === entityId
    ) ?? null;

const findTableByEntityIdInDiagram = (
    diagram: Diagram,
    tableId: string
): DBTable | null =>
    (diagram.tables ?? []).find((table) => table.id === tableId) ?? null;

const resolveRelationshipFieldIds = (
    registry: PreviewIdentityRegistry,
    identity: RelationshipIdentity
): { sourceFieldId: string; targetFieldId: string } | null => {
    const sourceFieldId = registry.resolveFieldEndpoint(identity.source);
    const targetFieldId = registry.resolveFieldEndpoint(identity.target);

    if (!sourceFieldId || !targetFieldId) {
        return null;
    }

    return { sourceFieldId, targetFieldId };
};

const ensureCustomTypeFromIncoming = (
    diagram: Diagram,
    incomingDiagram: Diagram,
    customTypePayload: Record<string, unknown>
): void => {
    const name =
        typeof customTypePayload.name === 'string'
            ? customTypePayload.name
            : '';
    const schema =
        typeof customTypePayload.schema === 'string'
            ? customTypePayload.schema
            : customTypePayload.schema === null
              ? null
              : undefined;

    if (name.length === 0) {
        return;
    }

    const exists = (diagram.customTypes ?? []).some(
        (type) =>
            type.name === name && (type.schema ?? null) === (schema ?? null)
    );

    if (exists) {
        return;
    }

    const incoming = (incomingDiagram.customTypes ?? []).find(
        (type) =>
            type.name === name && (type.schema ?? null) === (schema ?? null)
    );

    if (!incoming) {
        return;
    }

    diagram.customTypes = [
        ...(diagram.customTypes ?? []),
        structuredClone(incoming),
    ];
};

const selectedOperations = (
    operations: readonly DiffOperation[],
    selectedOperationIds: ReadonlySet<string>
): DiffOperation[] =>
    operations.filter((operation) => selectedOperationIds.has(operation.id));

const byCategoryThenId = (
    left: DiffOperation,
    right: DiffOperation
): number => {
    const order = ['table', 'view', 'field', 'relationship'];
    const leftIndex = order.indexOf(left.category);
    const rightIndex = order.indexOf(right.category);

    if (leftIndex !== rightIndex) {
        return leftIndex - rightIndex;
    }

    return left.id.localeCompare(right.id);
};

export const buildSchemaMergePreview = (
    input: BuildSchemaMergePreviewInput
): SchemaMergePreviewResult => {
    const diagram = snapshotMergeBaseDiagram(input.baseDiagram);
    const decorations = emptyMergePreviewDecorations();

    if (input.selectedOperationIds.size === 0) {
        return { diagram, decorations };
    }

    const selected = selectedOperations(
        input.operations,
        input.selectedOperationIds
    );

    const identityRegistry = createPreviewIdentityRegistry(
        diagram,
        input.defaultSchema
    );
    const addedIncomingByPreviewId = new Map<string, DBTable>();
    const addedPreviewIds: string[] = [];

    const placement = new PreviewTablePlacement(diagram.tables ?? []);

    const tableRenames = selected.filter(
        (operation) =>
            (operation.category === 'table' || operation.category === 'view') &&
            operation.type === 'rename'
    );
    const fieldRenames = selected.filter(
        (operation) =>
            operation.category === 'field' && operation.type === 'rename'
    );
    const tableAdds = selected.filter(
        (operation) =>
            (operation.category === 'table' || operation.category === 'view') &&
            operation.type === 'add'
    );
    const fieldAdds = selected.filter(
        (operation) =>
            operation.category === 'field' && operation.type === 'add'
    );
    const modifies = selected.filter(
        (operation) =>
            operation.type === 'modify' && operation.category !== 'relationship'
    );
    const relationshipOps = selected.filter(
        (operation) => operation.category === 'relationship'
    );
    const deletes = selected.filter((operation) => operation.type === 'delete');

    for (const operation of tableRenames) {
        if (!operation.entityId || !operation.renameTo) {
            continue;
        }

        const table = findTableByEntityId(diagram, operation.entityId);

        if (!table) {
            continue;
        }

        const oldTableName = table.name;
        const oldSchema = table.schema ?? null;

        if (operation.category === 'view') {
            const renameTo = operation.renameTo as ViewIdentity;
            table.name = renameTo.name;
            table.schema = renameTo.schema;
            registerTableRenameAliases(
                identityRegistry,
                table,
                oldTableName,
                renameTo.name,
                oldSchema,
                renameTo.schema,
                'view'
            );
        } else {
            const renameTo = operation.renameTo as TableIdentity;
            table.name = renameTo.name;
            table.schema = renameTo.schema;
            registerTableRenameAliases(
                identityRegistry,
                table,
                oldTableName,
                renameTo.name,
                oldSchema,
                renameTo.schema,
                'table'
            );
        }

        for (const change of operation.changes) {
            if (
                operation.category === 'table' ||
                operation.category === 'view'
            ) {
                applyTableAttributeChange(table, change);
            }
        }

        setDecoration(
            decorations,
            operation.category,
            table.id,
            operation,
            'rename'
        );
    }

    for (const operation of fieldRenames) {
        if (!operation.entityId || !operation.renameTo) {
            continue;
        }

        const located = findFieldByEntityId(diagram, operation.entityId);

        if (!located) {
            continue;
        }

        const renameTo = operation.renameTo as FieldIdentity;
        located.field.name = renameTo.name;

        identityRegistry.registerFieldAliases(located.field.id, [
            operation.identity as FieldIdentity,
            renameTo,
        ]);

        for (const change of operation.changes) {
            applyFieldAttributeChange(located.field, change);
            const customType = extractCustomTypeFromFieldTypeChange(change);

            if (customType) {
                ensureCustomTypeFromIncoming(
                    diagram,
                    input.incomingDiagram,
                    customType
                );
            }
        }

        setDecoration(
            decorations,
            'field',
            located.field.id,
            operation,
            'rename'
        );
    }

    for (const operation of tableAdds) {
        const incoming =
            operation.category === 'view'
                ? findIncomingView(
                      input.incomingDiagram,
                      operation.identity as ViewIdentity,
                      input.defaultSchema
                  )
                : findIncomingTable(
                      input.incomingDiagram,
                      operation.identity as TableIdentity,
                      input.defaultSchema
                  );

        if (!incoming) {
            continue;
        }

        const identityKey =
            operation.category === 'view'
                ? viewIdentityKey(operation.identity as ViewIdentity)
                : tableIdentityKey(operation.identity as TableIdentity);
        const tableId = previewTableId(identityKey);

        const added = cloneTableFromIncoming(
            incoming,
            tableId,
            { x: 0, y: 0 },
            input.defaultSchema
        );

        diagram.tables = [...(diagram.tables ?? []), added];
        addedIncomingByPreviewId.set(tableId, incoming);
        addedPreviewIds.push(tableId);
        if (operation.category === 'view') {
            identityRegistry.registerTableIdentity(
                operation.identity as ViewIdentity,
                tableId
            );
        } else {
            identityRegistry.registerTableIdentity(
                operation.identity as TableIdentity,
                tableId
            );
        }
        setDecoration(
            decorations,
            operation.category,
            tableId,
            operation,
            'add'
        );
    }

    for (const operation of fieldAdds) {
        const identity = operation.identity as FieldIdentity;
        const parentTableId = identityRegistry.resolveTableOrViewId(
            resolvePreviewSchema(identity.schema, input.defaultSchema),
            identity.table
        );
        const parent = parentTableId
            ? findTableByEntityIdInDiagram(diagram, parentTableId)
            : null;

        if (!parent) {
            continue;
        }

        if (fieldExistsOnTable(parent, identity, input.defaultSchema)) {
            continue;
        }

        const incoming = findIncomingField(
            input.incomingDiagram,
            identity,
            input.defaultSchema
        );

        if (!incoming) {
            continue;
        }

        const fieldId = previewFieldId(fieldIdentityKey(identity));
        const field = cloneField(incoming.field, fieldId);

        for (const change of operation.changes) {
            applyFieldAttributeChange(field, change);
            const customType = extractCustomTypeFromFieldTypeChange(change);

            if (customType) {
                ensureCustomTypeFromIncoming(
                    diagram,
                    input.incomingDiagram,
                    customType
                );
            }
        }

        parent.fields = [...parent.fields, field];
        identityRegistry.registerFieldIdentity(identity, fieldId);
        setDecoration(decorations, 'field', fieldId, operation, 'add');
    }

    for (const [tableId, incoming] of addedIncomingByPreviewId) {
        const table = findTableByEntityId(diagram, tableId);

        if (table) {
            materializeAddedTableChildren(table, incoming);
            projectAddedTableDependencies(
                diagram,
                input.incomingDiagram,
                incoming,
                tableId,
                identityRegistry,
                input.defaultSchema
            );
        }
    }

    for (const operation of [...tableRenames, ...modifies]) {
        if (operation.category === 'table' || operation.category === 'view') {
            if (!operation.entityId) {
                continue;
            }

            const table = findTableByEntityId(diagram, operation.entityId);

            if (!table) {
                continue;
            }

            if (operation.type === 'modify') {
                for (const change of operation.changes) {
                    applyTableAttributeChange(table, change);
                }
            }

            applyTableCollectionChanges(
                diagram,
                table,
                operation.changes,
                identityRegistry,
                input.defaultSchema
            );

            if (operation.type === 'rename') {
                continue;
            }

            if (decorations.tables[table.id]?.change !== 'rename') {
                setDecoration(
                    decorations,
                    operation.category,
                    table.id,
                    operation,
                    'modify'
                );
            }

            continue;
        }

        if (operation.category === 'field') {
            if (!operation.entityId) {
                continue;
            }

            const located = findFieldByEntityId(diagram, operation.entityId);

            if (!located) {
                continue;
            }

            for (const change of operation.changes) {
                applyFieldAttributeChange(located.field, change);
                const customType = extractCustomTypeFromFieldTypeChange(change);

                if (customType) {
                    ensureCustomTypeFromIncoming(
                        diagram,
                        input.incomingDiagram,
                        customType
                    );
                }
            }

            if (decorations.fields[located.field.id]?.change !== 'rename') {
                setDecoration(
                    decorations,
                    'field',
                    located.field.id,
                    operation,
                    'modify'
                );
            }

            continue;
        }

        if (operation.category === 'relationship') {
            if (!operation.entityId) {
                continue;
            }

            const relationship = findRelationshipByEntityId(
                diagram,
                operation.entityId
            );

            if (!relationship) {
                continue;
            }

            for (const change of operation.changes) {
                applyRelationshipAttributeChange(relationship, change);
            }

            setDecoration(
                decorations,
                'relationship',
                relationship.id,
                operation,
                'modify'
            );
        }
    }

    const sortedRelationshipOps = [...relationshipOps].sort(byCategoryThenId);

    for (const operation of sortedRelationshipOps) {
        if (operation.type === 'add') {
            const lookupIdentity = transformRelationshipIdentityForIncoming(
                operation.identity as RelationshipIdentity,
                fieldRenames,
                tableRenames
            );
            const incoming = findIncomingRelationship(
                input.incomingDiagram,
                lookupIdentity,
                input.defaultSchema
            );

            if (!incoming) {
                continue;
            }

            const endpointIds = resolveRelationshipFieldIds(
                identityRegistry,
                operation.identity as RelationshipIdentity
            );

            if (!endpointIds) {
                continue;
            }

            const { sourceFieldId, targetFieldId } = endpointIds;

            const sourceTable = (diagram.tables ?? []).find((table) =>
                table.fields.some((field) => field.id === sourceFieldId)
            );
            const targetTable = (diagram.tables ?? []).find((table) =>
                table.fields.some((field) => field.id === targetFieldId)
            );

            if (!sourceTable || !targetTable) {
                continue;
            }

            const relationshipId = previewRelationshipId(
                semanticIdentityKey(operation.identity as RelationshipIdentity)
            );

            const relationship: DBRelationship = {
                ...structuredClone(incoming),
                id: relationshipId,
                sourceTableId: sourceTable.id,
                targetTableId: targetTable.id,
                sourceFieldId,
                targetFieldId,
                sourceSchema: operation.identity.source.schema,
                targetSchema: operation.identity.target.schema,
            };

            diagram.relationships = [
                ...(diagram.relationships ?? []),
                relationship,
            ];
            setDecoration(
                decorations,
                'relationship',
                relationshipId,
                operation,
                'add'
            );
            continue;
        }

        if (operation.type === 'modify' && operation.entityId) {
            const relationship = findRelationshipByEntityId(
                diagram,
                operation.entityId
            );

            if (!relationship) {
                continue;
            }

            for (const change of operation.changes) {
                applyRelationshipAttributeChange(relationship, change);
            }

            setDecoration(
                decorations,
                'relationship',
                relationship.id,
                operation,
                'modify'
            );
        }
    }

    for (const operation of deletes) {
        if (operation.category === 'table' || operation.category === 'view') {
            if (!operation.entityId) {
                continue;
            }

            const table = findTableByEntityId(diagram, operation.entityId);

            if (!table) {
                continue;
            }

            setDecoration(
                decorations,
                operation.category,
                table.id,
                operation,
                'delete'
            );
            continue;
        }

        if (operation.category === 'field') {
            if (!operation.entityId) {
                continue;
            }

            const located = findFieldByEntityId(diagram, operation.entityId);

            if (!located) {
                continue;
            }

            setDecoration(
                decorations,
                'field',
                located.field.id,
                operation,
                'delete'
            );
            continue;
        }

        if (operation.category === 'relationship') {
            if (!operation.entityId) {
                continue;
            }

            const relationship = findRelationshipByEntityId(
                diagram,
                operation.entityId
            );

            if (!relationship) {
                continue;
            }

            setDecoration(
                decorations,
                'relationship',
                relationship.id,
                operation,
                'delete'
            );
        }
    }

    for (const tableId of addedPreviewIds) {
        const table = findTableByEntityId(diagram, tableId);

        if (!table) {
            continue;
        }

        const position = placement.placeNext(table);
        table.x = position.x;
        table.y = position.y;
    }

    return { diagram, decorations };
};
