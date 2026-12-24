import type { Diagram } from '@/lib/domain/diagram';
import type { DBField } from '@/lib/domain/db-field';
import type { DBRelationship } from '@/lib/domain/db-relationship';
import type { DBTable } from '@/lib/domain/db-table';
import type {
    FieldIdentity,
    RelationshipIdentity,
    TableIdentity,
    ViewIdentity,
} from '../diff-types';
import {
    fieldIdentityFromParts,
    fieldIdentityKey,
    resolvePreviewSchema,
    semanticIdentityKey,
    tableIdentityKey,
    viewIdentityKey,
} from './identity-key';

export const findIncomingTable = (
    diagram: Diagram,
    identity: TableIdentity,
    defaultSchema: string | null = null
): DBTable | null => {
    const key = tableIdentityKey({
        ...identity,
        schema: resolvePreviewSchema(identity.schema, defaultSchema),
    });

    for (const table of diagram.tables ?? []) {
        if (table.isView) {
            continue;
        }

        if (
            tableIdentityKey({
                kind: 'table',
                schema: resolvePreviewSchema(table.schema, defaultSchema),
                name: table.name,
            }) === key
        ) {
            return table;
        }
    }

    return null;
};

export const findIncomingView = (
    diagram: Diagram,
    identity: ViewIdentity,
    defaultSchema: string | null = null
): DBTable | null => {
    const key = viewIdentityKey({
        ...identity,
        schema: resolvePreviewSchema(identity.schema, defaultSchema),
    });

    for (const table of diagram.tables ?? []) {
        if (!table.isView) {
            continue;
        }

        if (
            viewIdentityKey({
                kind: 'view',
                schema: resolvePreviewSchema(table.schema, defaultSchema),
                name: table.name,
            }) === key
        ) {
            return table;
        }
    }

    return null;
};

export const findIncomingField = (
    diagram: Diagram,
    identity: FieldIdentity,
    defaultSchema: string | null = null
): { table: DBTable; field: DBField } | null => {
    const key = fieldIdentityKey({
        ...identity,
        schema: resolvePreviewSchema(identity.schema, defaultSchema),
    });

    for (const table of diagram.tables ?? []) {
        for (const field of table.fields) {
            const candidate = fieldIdentityFromParts(
                resolvePreviewSchema(table.schema, defaultSchema),
                table.name,
                field.name
            );

            if (fieldIdentityKey(candidate) === key) {
                return { table, field };
            }
        }
    }

    return null;
};

export const findIncomingRelationship = (
    diagram: Diagram,
    identity: RelationshipIdentity,
    defaultSchema: string | null = null
): DBRelationship | null => {
    const key = semanticIdentityKey({
        ...identity,
        source: {
            ...identity.source,
            schema: resolvePreviewSchema(identity.source.schema, defaultSchema),
        },
        target: {
            ...identity.target,
            schema: resolvePreviewSchema(identity.target.schema, defaultSchema),
        },
    });

    for (const relationship of diagram.relationships ?? []) {
        const sourceTable = (diagram.tables ?? []).find(
            (table) => table.id === relationship.sourceTableId
        );
        const targetTable = (diagram.tables ?? []).find(
            (table) => table.id === relationship.targetTableId
        );
        const sourceField = sourceTable?.fields.find(
            (field) => field.id === relationship.sourceFieldId
        );
        const targetField = targetTable?.fields.find(
            (field) => field.id === relationship.targetFieldId
        );

        if (!sourceTable || !targetTable || !sourceField || !targetField) {
            continue;
        }

        const candidate: RelationshipIdentity = {
            kind: 'relationship',
            source: {
                schema: resolvePreviewSchema(
                    relationship.sourceSchema ?? sourceTable.schema,
                    defaultSchema
                ),
                table: sourceTable.name,
                field: sourceField.name,
            },
            target: {
                schema: resolvePreviewSchema(
                    relationship.targetSchema ?? targetTable.schema,
                    defaultSchema
                ),
                table: targetTable.name,
                field: targetField.name,
            },
        };

        if (semanticIdentityKey(candidate) === key) {
            return relationship;
        }
    }

    return null;
};

export const fieldExistsOnTable = (
    table: DBTable,
    identity: FieldIdentity,
    defaultSchema: string | null = null
): boolean =>
    table.fields.some(
        (field) =>
            fieldIdentityKey(
                fieldIdentityFromParts(
                    resolvePreviewSchema(table.schema, defaultSchema),
                    table.name,
                    field.name
                )
            ) ===
            fieldIdentityKey({
                ...identity,
                schema: resolvePreviewSchema(identity.schema, defaultSchema),
            })
    );
