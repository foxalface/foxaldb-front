import type { Diagram } from '@/lib/domain/diagram';
import type { DBDependency } from '@/lib/domain/db-dependency';
import type { DBField } from '@/lib/domain/db-field';
import type { DBRelationship } from '@/lib/domain/db-relationship';
import type { DBTable } from '@/lib/domain/db-table';
import type { DBIndex } from '@/lib/domain/db-index';
import type { CheckIdentity } from '../diff-types';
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
    extractCustomTypeFromFieldTypeChange,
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

const materializeAddedTableChildren = (table: DBTable): void => {
    table.indexes = [];
    table.checkConstraints = table.checkConstraints
        ? []
        : table.checkConstraints;
};

const findPreviewTable = (
    diagram: Diagram,
    schema: string | null,
    name: string,
    registry: PreviewIdentityRegistry,
    defaultSchema: string | null
): DBTable | null => {
    const tableId = registry.resolveTableOrViewId(
        resolvePreviewSchema(schema, defaultSchema),
        name
    );

    return tableId ? findTableByEntityId(diagram, tableId) : null;
};

const indexFieldsFromOperation = (operation: DiffOperation): string[] => {
    const change = operation.changes.find(
        (item) => item.attribute === 'fields'
    );

    if (Array.isArray(change?.after)) {
        return change.after.filter(
            (item): item is string => typeof item === 'string'
        );
    }

    return operation.category === 'index'
        ? (operation.identity.fields ?? [])
        : [];
};

const applyIndexOperations = (
    diagram: Diagram,
    selected: readonly DiffOperation[],
    registry: PreviewIdentityRegistry,
    defaultSchema: string | null
): void => {
    for (const operation of selected) {
        if (operation.category !== 'index') {
            continue;
        }

        const identity =
            operation.type === 'rename'
                ? operation.renameTo
                : operation.identity;
        const table = findPreviewTable(
            diagram,
            identity.schema,
            identity.table,
            registry,
            defaultSchema
        );

        if (!table) {
            continue;
        }

        if (operation.type === 'delete' && operation.entityId) {
            table.indexes = table.indexes.filter(
                (index) => index.id !== operation.entityId
            );
            continue;
        }

        const fieldIds: string[] = [];
        let missing = false;

        for (const name of indexFieldsFromOperation(operation)) {
            const field = table.fields.find(
                (candidate) => candidate.name === name
            );

            if (!field) {
                missing = true;
                break;
            }

            fieldIds.push(field.id);
        }

        if (missing || fieldIds.length === 0) {
            continue;
        }

        const nameChange = operation.changes.find(
            (change) => change.attribute === 'name'
        );
        const uniqueChange = operation.changes.find(
            (change) => change.attribute === 'unique'
        );
        const typeChange = operation.changes.find(
            (change) => change.attribute === 'type'
        );
        const commentChange = operation.changes.find(
            (change) => change.attribute === 'comment'
        );
        const next: DBIndex = {
            id:
                operation.entityId ??
                previewIndexId(
                    `${table.id}:${identity.name}:${fieldIds.join(',')}`
                ),
            name:
                typeof nameChange?.after === 'string'
                    ? nameChange.after
                    : identity.name,
            unique: uniqueChange
                ? uniqueChange.after === true
                : identity.unique === true,
            fieldIds,
            createdAt: 0,
            type:
                typeof typeChange?.after === 'string' && typeChange.after !== ''
                    ? (typeChange.after as DBIndex['type'])
                    : null,
            isPrimaryKey: false,
            comments:
                typeof commentChange?.after === 'string'
                    ? commentChange.after
                    : null,
        };

        if (operation.type === 'add') {
            table.indexes = [...table.indexes, next];
            continue;
        }

        table.indexes = table.indexes.map((index) =>
            index.id === operation.entityId
                ? {
                      ...index,
                      ...next,
                      id: index.id,
                      createdAt: index.createdAt,
                  }
                : index
        );
    }
};

const applyCheckOperations = (
    diagram: Diagram,
    selected: readonly DiffOperation[],
    registry: PreviewIdentityRegistry,
    defaultSchema: string | null
): void => {
    for (const operation of selected) {
        if (operation.category !== 'check') {
            continue;
        }

        const identity = operation.identity as CheckIdentity;
        const table = findPreviewTable(
            diagram,
            identity.schema,
            identity.table,
            registry,
            defaultSchema
        );

        if (!table) {
            continue;
        }

        if (operation.type === 'delete' && operation.entityId) {
            table.checkConstraints = (table.checkConstraints ?? []).filter(
                (check) => check.id !== operation.entityId
            );
            continue;
        }

        if (operation.type !== 'add') {
            continue;
        }

        table.checkConstraints = [
            ...(table.checkConstraints ?? []),
            {
                id: previewCheckId(
                    `${table.id}:${identity.expression}:${identity.occurrence}`
                ),
                expression: identity.expression,
                createdAt: 0,
            },
        ];
    }
};

const primaryKeyFieldIds = (table: DBTable): string[] =>
    table.fields.filter((field) => field.primaryKey).map((field) => field.id);

const syncPreviewPrimaryKeyIndexes = (
    diagram: Diagram,
    initialPrimaryKeyFieldIds: ReadonlyMap<string, readonly string[]>
): void => {
    for (const table of diagram.tables ?? []) {
        const pkFieldIds = primaryKeyFieldIds(table);
        const initial = initialPrimaryKeyFieldIds.get(table.id);

        if (
            initial &&
            initial.length === pkFieldIds.length &&
            initial.every((id, index) => id === pkFieldIds[index])
        ) {
            continue;
        }
        const existing = table.indexes.find((index) => index.isPrimaryKey);

        if (pkFieldIds.length === 0) {
            if (existing) {
                table.indexes = table.indexes.filter(
                    (index) => !index.isPrimaryKey
                );
            }
            continue;
        }

        if (existing) {
            if (
                existing.fieldIds.length === pkFieldIds.length &&
                existing.fieldIds.every((id, index) => id === pkFieldIds[index])
            ) {
                continue;
            }

            existing.fieldIds = pkFieldIds;
            existing.unique = true;
            continue;
        }

        table.indexes = [
            ...table.indexes,
            {
                id: previewIndexId(`${table.id}:pk`),
                name: 'pk',
                unique: true,
                fieldIds: pkFieldIds,
                createdAt: 0,
                isPrimaryKey: true,
            },
        ];
    }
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

const incomingFieldOrder = (
    table: DBTable,
    incomingDiagram: Diagram,
    defaultSchema: string | null
): Map<string, number> => {
    const incoming = table.isView
        ? findIncomingView(
              incomingDiagram,
              {
                  kind: 'view',
                  schema: table.schema ?? null,
                  name: table.name,
              },
              defaultSchema
          )
        : findIncomingTable(
              incomingDiagram,
              {
                  kind: 'table',
                  schema: table.schema ?? null,
                  name: table.name,
              },
              defaultSchema
          );
    const order = new Map<string, number>();

    incoming?.fields.forEach((field, index) => {
        order.set(field.name, index);
    });

    return order;
};

const compareIncomingFieldOrder = (
    left: DBField,
    right: DBField,
    order: Map<string, number>
): number =>
    (order.get(left.name) ?? Number.MAX_SAFE_INTEGER) -
    (order.get(right.name) ?? Number.MAX_SAFE_INTEGER);

const orderPreviewFields = (
    diagram: Diagram,
    baseDiagram: Diagram,
    incomingDiagram: Diagram,
    addedPreviewIds: readonly string[],
    defaultSchema: string | null
): void => {
    const addedIds = new Set(addedPreviewIds);
    const baseTables = new Map(
        (baseDiagram.tables ?? []).map((table) => [table.id, table])
    );

    for (const table of diagram.tables ?? []) {
        const order = incomingFieldOrder(table, incomingDiagram, defaultSchema);

        if (addedIds.has(table.id)) {
            table.fields = [...table.fields].sort((left, right) =>
                compareIncomingFieldOrder(left, right, order)
            );
            continue;
        }

        const originalIds = new Set(
            (baseTables.get(table.id)?.fields ?? []).map((field) => field.id)
        );
        const surviving = table.fields.filter((field) =>
            originalIds.has(field.id)
        );
        const added = table.fields
            .filter((field) => !originalIds.has(field.id))
            .sort((left, right) =>
                compareIncomingFieldOrder(left, right, order)
            );

        table.fields = [...surviving, ...added];
    }
};

export const buildSchemaMergePreview = (
    input: BuildSchemaMergePreviewInput
): SchemaMergePreviewResult => {
    const diagram = snapshotMergeBaseDiagram(input.baseDiagram);
    const decorations = emptyMergePreviewDecorations();
    const initialPrimaryKeyFieldIds = new Map(
        (diagram.tables ?? []).map((table) => [
            table.id,
            primaryKeyFieldIds(table),
        ])
    );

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
            materializeAddedTableChildren(table);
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

    applyIndexOperations(
        diagram,
        selected,
        identityRegistry,
        input.defaultSchema
    );
    applyCheckOperations(
        diagram,
        selected,
        identityRegistry,
        input.defaultSchema
    );
    syncPreviewPrimaryKeyIndexes(diagram, initialPrimaryKeyFieldIds);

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

    orderPreviewFields(
        diagram,
        input.baseDiagram,
        input.incomingDiagram,
        addedPreviewIds,
        input.defaultSchema
    );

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
