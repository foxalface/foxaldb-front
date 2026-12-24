import type {
    DiffOperation,
    FieldIdentity,
    RelationshipEndpointIdentity,
    TableIdentity,
    ViewIdentity,
} from '@/lib/schema-merge/diff-types';
import type { MergeText } from './format-merge-change';

export interface MergeLabelContext {
    readonly defaultSchema: string | null;
    readonly qualifiedNames: ReadonlySet<string>;
}

const schemaBucket = (
    schema: string | null,
    defaultSchema: string | null
): string => {
    if (
        schema === null ||
        schema.length === 0 ||
        (defaultSchema !== null && schema === defaultSchema)
    ) {
        return '';
    }

    return schema;
};

const rememberName = (
    buckets: Map<string, Set<string>>,
    name: string,
    schema: string | null,
    defaultSchema: string | null
) => {
    const bucket = buckets.get(name) ?? new Set<string>();
    bucket.add(schemaBucket(schema, defaultSchema));
    buckets.set(name, bucket);
};

export const buildMergeLabelContext = (
    operations: readonly DiffOperation[],
    defaultSchema: string | null
): MergeLabelContext => {
    const buckets = new Map<string, Set<string>>();

    for (const operation of operations) {
        if (operation.category === 'table' || operation.category === 'view') {
            rememberName(
                buckets,
                operation.identity.name,
                operation.identity.schema,
                defaultSchema
            );

            if (operation.type === 'rename') {
                rememberName(
                    buckets,
                    operation.renameTo.name,
                    operation.renameTo.schema,
                    defaultSchema
                );
            }
        } else if (
            operation.category === 'field' ||
            operation.category === 'index' ||
            operation.category === 'check'
        ) {
            rememberName(
                buckets,
                operation.identity.table,
                operation.identity.schema,
                defaultSchema
            );

            if (operation.type === 'rename') {
                rememberName(
                    buckets,
                    operation.renameTo.table,
                    operation.renameTo.schema,
                    defaultSchema
                );
            }
        } else {
            rememberName(
                buckets,
                operation.identity.source.table,
                operation.identity.source.schema,
                defaultSchema
            );
            rememberName(
                buckets,
                operation.identity.target.table,
                operation.identity.target.schema,
                defaultSchema
            );
        }
    }

    const qualifiedNames = new Set<string>();

    for (const [name, schemas] of buckets) {
        if (schemas.size > 1) {
            qualifiedNames.add(name);
        }
    }

    return { defaultSchema, qualifiedNames };
};

const qualify = (
    schema: string | null,
    name: string,
    context: MergeLabelContext
): string => {
    if (!context.qualifiedNames.has(name)) {
        return name;
    }

    const shown =
        schema !== null && schema.length > 0 ? schema : context.defaultSchema;

    return shown ? `${shown}.${name}` : name;
};

const fieldLabel = (
    identity: FieldIdentity,
    context: MergeLabelContext
): string =>
    `${qualify(identity.schema, identity.table, context)}.${identity.name}`;

const endpointLabel = (
    endpoint: RelationshipEndpointIdentity,
    context: MergeLabelContext
): string =>
    `${qualify(endpoint.schema, endpoint.table, context)}.${endpoint.field}`;

const namedEntity = (
    identity: TableIdentity | ViewIdentity,
    context: MergeLabelContext
): string => qualify(identity.schema, identity.name, context);

const indexRenameTargetLabel = (
    operation: Extract<DiffOperation, { category: 'index'; type: 'rename' }>,
    context: MergeLabelContext
): string => {
    const sameTable =
        operation.identity.table === operation.renameTo.table &&
        schemaBucket(operation.identity.schema, context.defaultSchema) ===
            schemaBucket(operation.renameTo.schema, context.defaultSchema);

    if (sameTable) {
        return operation.renameTo.name;
    }

    return `${qualify(operation.renameTo.schema, operation.renameTo.table, context)}.${operation.renameTo.name}`;
};

export const mergeOperationLabel = (
    operation: DiffOperation,
    context: MergeLabelContext,
    text: MergeText
): string => {
    void text;
    if (operation.category === 'relationship') {
        return `${endpointLabel(operation.identity.source, context)} → ${endpointLabel(operation.identity.target, context)}`;
    }

    if (operation.category === 'index') {
        const table = qualify(
            operation.identity.schema,
            operation.identity.table,
            context
        );
        const fieldChange = operation.changes.find(
            (change) => change.attribute === 'fields'
        );
        const fields =
            operation.identity.fields ??
            (Array.isArray(fieldChange?.after)
                ? fieldChange.after.filter(
                      (item): item is string => typeof item === 'string'
                  )
                : []);
        const current =
            operation.identity.name.length > 0
                ? `${table}.${operation.identity.name}`
                : `${table} (${fields.join(', ')})`;

        if (operation.type === 'rename') {
            const sameTable =
                operation.identity.table === operation.renameTo.table &&
                schemaBucket(
                    operation.identity.schema,
                    context.defaultSchema
                ) ===
                    schemaBucket(
                        operation.renameTo.schema,
                        context.defaultSchema
                    );

            if (sameTable) {
                return `${current} → ${operation.renameTo.name}`;
            }

            const nextTable = qualify(
                operation.renameTo.schema,
                operation.renameTo.table,
                context
            );

            return `${current} → ${nextTable}.${operation.renameTo.name}`;
        }

        return current;
    }

    if (operation.category === 'check') {
        const table = qualify(
            operation.identity.schema,
            operation.identity.table,
            context
        );

        return `${table} (${operation.identity.expression})`;
    }

    if (operation.category === 'field') {
        const current = fieldLabel(operation.identity, context);

        if (operation.type !== 'rename') {
            return current;
        }

        const sameTable =
            operation.identity.table === operation.renameTo.table &&
            schemaBucket(operation.identity.schema, context.defaultSchema) ===
                schemaBucket(operation.renameTo.schema, context.defaultSchema);

        if (sameTable) {
            return `${current} → ${operation.renameTo.name}`;
        }

        return `${current} → ${fieldLabel(operation.renameTo, context)}`;
    }

    const current = namedEntity(operation.identity, context);

    if (operation.type === 'rename') {
        return `${current} → ${namedEntity(operation.renameTo, context)}`;
    }

    return current;
};

export const mergeOperationSelectLabel = (
    operation: DiffOperation,
    context: MergeLabelContext,
    text: MergeText
): string => {
    const description =
        operation.category === 'field' && operation.type === 'rename'
            ? text('merge_wizard.result.action_description.rename', {
                  from: fieldLabel(operation.identity, context),
                  to:
                      operation.identity.table === operation.renameTo.table
                          ? operation.renameTo.name
                          : fieldLabel(operation.renameTo, context),
              })
            : (operation.category === 'table' ||
                    operation.category === 'view') &&
                operation.type === 'rename'
              ? text('merge_wizard.result.action_description.rename', {
                    from: namedEntity(operation.identity, context),
                    to: namedEntity(operation.renameTo, context),
                })
              : operation.category === 'index' && operation.type === 'rename'
                ? text('merge_wizard.result.action_description.rename', {
                      from: mergeOperationLabel(
                          { ...operation, type: 'modify', renameTo: null },
                          context,
                          text
                      ),
                      to: indexRenameTargetLabel(operation, context),
                  })
                : (operation.category === 'table' ||
                        operation.category === 'view') &&
                    (operation.type === 'add' || operation.type === 'delete')
                  ? text(
                        `merge_wizard.result.action_description.${operation.type}`,
                        {
                            label: text(
                                operation.category === 'table'
                                    ? 'merge_wizard.result.entity.table'
                                    : 'merge_wizard.result.entity.view',
                                {
                                    name: mergeOperationLabel(
                                        operation,
                                        context,
                                        text
                                    ),
                                }
                            ),
                        }
                    )
                  : text(
                        `merge_wizard.result.action_description.${operation.type}`,
                        {
                            label: mergeOperationLabel(
                                operation,
                                context,
                                text
                            ),
                        }
                    );

    return text('merge_wizard.result.select_change', { description });
};
