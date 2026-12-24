import type {
    FieldIdentity,
    RelationshipEndpointIdentity,
    RelationshipIdentity,
    SemanticIdentity,
    TableIdentity,
    ViewIdentity,
} from '../diff-types';

const identityPayload = (
    identity: SemanticIdentity
): Record<string, unknown> => {
    switch (identity.kind) {
        case 'table':
            return {
                kind: 'table',
                schema: identity.schema,
                name: identity.name,
            };
        case 'view':
            return {
                kind: 'view',
                schema: identity.schema,
                name: identity.name,
            };
        case 'field':
            return {
                kind: 'field',
                schema: identity.schema,
                table: identity.table,
                name: identity.name,
            };
        case 'relationship':
            return {
                kind: 'relationship',
                source: endpointPayload(identity.source),
                target: endpointPayload(identity.target),
            };
        case 'index':
            return {
                kind: 'index',
                schema: identity.schema,
                table: identity.table,
                parentKind: identity.parentKind,
                name: identity.name,
                fields: identity.fields,
                unique: identity.unique,
                type: identity.type,
                occurrence: identity.occurrence,
            };
        case 'check':
            return {
                kind: 'check',
                schema: identity.schema,
                table: identity.table,
                parentKind: identity.parentKind,
                expression: identity.expression,
                occurrence: identity.occurrence,
            };
    }
};

const endpointPayload = (
    endpoint: RelationshipEndpointIdentity
): Record<string, unknown> => ({
    schema: endpoint.schema,
    table: endpoint.table,
    field: endpoint.field,
});

/**
 * Stable semantic map key aligned with backend IdentityKey::of (JSON of identity array).
 */
export const semanticIdentityKey = (identity: SemanticIdentity): string =>
    JSON.stringify(identityPayload(identity));

export const tableIdentityKey = (identity: TableIdentity): string =>
    semanticIdentityKey(identity);

export const viewIdentityKey = (identity: ViewIdentity): string =>
    semanticIdentityKey(identity);

export const fieldIdentityKey = (identity: FieldIdentity): string =>
    semanticIdentityKey(identity);

export const relationshipIdentityKey = (
    identity: RelationshipIdentity
): string => semanticIdentityKey(identity);

export const fieldIdentityFromParts = (
    schema: string | null,
    table: string,
    name: string
): FieldIdentity => ({
    kind: 'field',
    schema,
    table,
    name,
});

/**
 * Treat an absent schema as the diagram default, matching backend compare.
 * Named schemas stay distinct from the default.
 */
export const resolvePreviewSchema = (
    schema: string | null | undefined,
    defaultSchema: string | null
): string | null => {
    if (typeof schema === 'string' && schema.length > 0) {
        return schema;
    }

    return defaultSchema;
};
