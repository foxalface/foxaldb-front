import { describe, expect, it } from 'vitest';
import { DatabaseType } from '@/lib/domain/database-type';
import type { Diagram } from '@/lib/domain/diagram';
import type { DBTable } from '@/lib/domain/db-table';
import { importDiagramFromJson } from '@/lib/import/import-diagram-from-json';
import { importSchema } from '@/lib/import/import-schema';
import { readSemanticFixture } from './semantic-golden-helpers';

const findTable = (
    diagram: Diagram,
    name: string,
    schema?: string
): DBTable | undefined =>
    diagram.tables?.find(
        (table) =>
            table.name === name &&
            (schema === undefined ? true : table.schema === schema)
    );

const fieldNames = (table: DBTable | undefined): string[] =>
    table?.fields.map((field) => field.name) ?? [];

const primaryKeyFieldNames = (table: DBTable | undefined): string[] => {
    const primaryKeyIndex = table?.indexes.find(
        (index) => index.isPrimaryKey === true
    );
    if (!table || !primaryKeyIndex) {
        return [];
    }

    return primaryKeyIndex.fieldIds.map(
        (fieldId) =>
            table.fields.find((field) => field.id === fieldId)?.name ?? '?'
    );
};

const indexFieldNames = (
    table: DBTable | undefined,
    indexName: string
): string[] => {
    const index = table?.indexes.find((item) => item.name === indexName);
    if (!table || !index) {
        return [];
    }

    return index.fieldIds.map(
        (fieldId) =>
            table.fields.find((field) => field.id === fieldId)?.name ?? '?'
    );
};

const hasRelationship = (
    diagram: Diagram,
    leftTable: string,
    leftField: string,
    rightTable: string,
    rightField: string
): boolean => {
    const tables = diagram.tables ?? [];
    const tableById = new Map(tables.map((table) => [table.id, table]));

    return (diagram.relationships ?? []).some((relationship) => {
        const sourceTable = tableById.get(relationship.sourceTableId);
        const targetTable = tableById.get(relationship.targetTableId);
        const sourceField = sourceTable?.fields.find(
            (field) => field.id === relationship.sourceFieldId
        );
        const targetField = targetTable?.fields.find(
            (field) => field.id === relationship.targetFieldId
        );
        const forward =
            sourceTable?.name === leftTable &&
            sourceField?.name === leftField &&
            targetTable?.name === rightTable &&
            targetField?.name === rightField;
        const reverse =
            sourceTable?.name === rightTable &&
            sourceField?.name === rightField &&
            targetTable?.name === leftTable &&
            targetField?.name === leftField;
        return forward || reverse;
    });
};

const importSql = async (
    fileName: string,
    databaseType: DatabaseType
): Promise<Diagram> => {
    const result = await importSchema({
        content: readSemanticFixture(fileName),
        selectedDatabaseType: databaseType,
        resolvedSourceDialect: databaseType,
    });
    return result.diagram;
};

describe('parser import semantics', () => {
    it('preserves PostgreSQL field order, defaults, checks, and composite keys', async () => {
        const diagram = await importSql(
            'postgres-parser-semantics.sql',
            DatabaseType.POSTGRESQL
        );

        const salesUsers = findTable(diagram, 'users', 'sales');
        const hrUsers = findTable(diagram, 'users', 'hr');
        expect(salesUsers).toBeDefined();
        expect(hrUsers).toBeDefined();
        expect(fieldNames(salesUsers)).toEqual([
            'id',
            'order',
            'select',
            'email',
            'note',
            'qty',
            'flag',
            'code',
            'created_at',
            'price',
            'status',
        ]);
        expect(
            salesUsers?.fields.find((field) => field.name === 'select')?.default
        ).toBe('');
        expect(
            salesUsers?.fields.find((field) => field.name === 'email')?.default
        ).toBe("''");
        expect(
            salesUsers?.fields.find((field) => field.name === 'note')?.default
        ).toBe("'   '");
        expect(
            salesUsers?.fields.find((field) => field.name === 'qty')?.default
        ).toBe('0');
        expect(
            salesUsers?.fields.find((field) => field.name === 'flag')?.default
        ).toBe('FALSE');
        expect(
            salesUsers?.fields.find((field) => field.name === 'code')?.default
        ).toBe("'0'");
        expect(
            salesUsers?.checkConstraints?.map(
                (constraint) => constraint.expression
            )
        ).toEqual(['qty >= 0', 'price > 0 AND qty >= 0']);
        expect(
            indexFieldNames(salesUsers, 'idx_sales_users_status_code')
        ).toEqual(['status', 'code']);

        const orders = findTable(diagram, 'orders', 'sales');
        expect(primaryKeyFieldNames(orders)).toEqual(['tenant_id', 'order_id']);
        expect(
            hasRelationship(diagram, 'accounts', 'parent_id', 'accounts', 'id')
        ).toBe(true);
        expect(
            hasRelationship(diagram, 'accounts', 'owner_id', 'users', 'id')
        ).toBe(true);
        expect(
            hasRelationship(diagram, 'accounts', 'reviewer_id', 'users', 'id')
        ).toBe(true);

        const unicodeTable = findTable(diagram, '用户', 'public');
        expect(fieldNames(unicodeTable)).toEqual(['编号', '名称']);
        expect(
            unicodeTable?.fields.find((field) => field.name === '名称')?.default
        ).toBe("'café'");
    });

    it('preserves MySQL and MariaDB defaults, checks, and composite foreign keys', async () => {
        for (const databaseType of [
            DatabaseType.MYSQL,
            DatabaseType.MARIADB,
        ] as const) {
            const diagram = await importSql(
                'mysql-parser-semantics.sql',
                databaseType
            );
            const users = findTable(diagram, 'users');
            expect(fieldNames(users)).toEqual([
                'id',
                'order',
                'select',
                'email',
                'note',
                'qty',
                'flag',
                'code',
                'created_at',
                'price',
                'status',
            ]);
            expect(
                users?.fields.find((field) => field.name === 'email')?.default
            ).toBe("''");
            expect(
                users?.fields.find((field) => field.name === 'note')?.default
            ).toBe("'   '");
            expect(
                users?.fields.find((field) => field.name === 'qty')?.default
            ).toBe('0');
            expect(
                users?.fields.find((field) => field.name === 'code')?.default
            ).toBe("'0'");
            expect(
                users?.checkConstraints?.map(
                    (constraint) => constraint.expression
                )
            ).toEqual(['`qty` >= 0', '`price` > 0 AND `qty` >= 0']);
            expect(primaryKeyFieldNames(findTable(diagram, 'orders'))).toEqual([
                'tenant_id',
                'order_id',
            ]);
            expect(
                hasRelationship(
                    diagram,
                    'order_items',
                    'tenant_id',
                    'orders',
                    'tenant_id'
                )
            ).toBe(true);
            expect(
                hasRelationship(
                    diagram,
                    'order_items',
                    'order_id',
                    'orders',
                    'order_id'
                )
            ).toBe(true);
            expect(
                findTable(diagram, '用户')?.fields.find(
                    (field) => field.name === '名称'
                )?.default
            ).toBe("'café'");
        }
    });

    it('preserves SQLite field order, quoted defaults, and composite primary keys', async () => {
        const diagram = await importSql(
            'sqlite-parser-semantics.sql',
            DatabaseType.SQLITE
        );
        const users = findTable(diagram, 'users');
        expect(fieldNames(users)).toEqual([
            'id',
            'order',
            'email',
            'note',
            'qty',
            'flag',
            'code',
            'created_at',
            'price',
        ]);
        expect(
            users?.fields.find((field) => field.name === 'email')?.default
        ).toBe('');
        expect(
            users?.fields.find((field) => field.name === 'note')?.default
        ).toBe('   ');
        expect(
            users?.fields.find((field) => field.name === 'qty')?.default
        ).toBe('0');
        expect(
            users?.fields.find((field) => field.name === 'code')?.default
        ).toBe('0');
        expect(primaryKeyFieldNames(findTable(diagram, 'orders'))).toEqual([
            'tenant_id',
            'order_id',
        ]);
        expect(indexFieldNames(users, 'idx_users_code_note')).toEqual([
            'code',
            'note',
        ]);
        expect(
            hasRelationship(diagram, 'orders', 'user_id', 'users', 'id')
        ).toBe(true);
    });

    it('preserves SQL Server defaults, checks, and composite primary keys', async () => {
        const diagram = await importSql(
            'sqlserver-parser-semantics.sql',
            DatabaseType.SQL_SERVER
        );
        const users = findTable(diagram, 'users', 'dbo');
        expect(fieldNames(users)).toEqual([
            'id',
            'order',
            'select',
            'email',
            'note',
            'qty',
            'flag',
            'code',
            'created_at',
            'price',
        ]);
        expect(
            users?.fields.find((field) => field.name === 'email')?.default
        ).toBe("''");
        expect(
            users?.fields.find((field) => field.name === 'note')?.default
        ).toBe("'   '");
        expect(
            users?.checkConstraints?.map((constraint) => constraint.expression)
        ).toEqual(['qty >= 0', 'price > 0 AND qty >= 0']);
        expect(
            primaryKeyFieldNames(findTable(diagram, 'orders', 'dbo'))
        ).toEqual(['tenant_id', 'order_id']);
        expect(indexFieldNames(users, 'IX_users_code_note')).toEqual([
            'code',
            'note',
        ]);
    });

    it('preserves Oracle field order, numeric defaults, and composite primary keys', async () => {
        const diagram = await importSql(
            'oracle-parser-semantics.sql',
            DatabaseType.ORACLE
        );
        const users = findTable(diagram, 'users');
        expect(fieldNames(users)).toEqual([
            'id',
            'email',
            'qty',
            'code',
            'hire_date',
            'price',
        ]);
        expect(
            users?.fields.find((field) => field.name === 'email')?.default
        ).toBe("''");
        expect(
            users?.fields.find((field) => field.name === 'qty')?.default
        ).toBe('0');
        expect(
            users?.fields.find((field) => field.name === 'code')?.default
        ).toBe("'0'");
        expect(
            users?.fields.find((field) => field.name === 'hire_date')?.default
        ).toBe('SYSDATE');
        expect(primaryKeyFieldNames(findTable(diagram, 'orders'))).toEqual([
            'tenant_id',
            'order_id',
        ]);
        expect(
            hasRelationship(diagram, 'orders', 'user_id', 'users', 'id')
        ).toBe(true);
    });

    it('preserves PostgreSQL dump composite primary keys and empty-string defaults', async () => {
        const diagram = await importSql(
            'postgres-dump-parser-semantics.sql',
            DatabaseType.POSTGRESQL
        );
        const users = findTable(diagram, 'users', 'public');
        expect(fieldNames(users)).toEqual(['id', 'email', 'qty', 'price']);
        expect(
            users?.fields.find((field) => field.name === 'email')?.default
        ).toBe("''::character varying");
        expect(
            users?.fields.find((field) => field.name === 'qty')?.default
        ).toBe('0');
        expect(
            primaryKeyFieldNames(findTable(diagram, 'orders', 'public'))
        ).toEqual(['tenant_id', 'order_id']);
        expect(
            hasRelationship(diagram, 'orders', 'user_id', 'users', 'id')
        ).toBe(true);
    });

    it('preserves DBML field order, defaults, checks, and composite primary keys', async () => {
        const result = await importSchema({
            content: readSemanticFixture('dbml-parser-semantics.dbml'),
            selectedDatabaseType: DatabaseType.POSTGRESQL,
        });
        const diagram = result.diagram;
        const salesUsers = findTable(diagram, 'users', 'sales');
        expect(findTable(diagram, 'users', 'hr')).toBeDefined();
        expect(fieldNames(salesUsers)).toEqual([
            'id',
            'order',
            'note',
            'qty',
            'flag',
            'code',
            'price',
        ]);
        expect(
            salesUsers?.fields.find((field) => field.name === 'id')?.default
        ).toBeUndefined();
        expect(
            salesUsers?.fields.find((field) => field.name === 'note')?.default
        ).toBe('   ');
        expect(
            salesUsers?.fields.find((field) => field.name === 'qty')?.default
        ).toBe('0');
        expect(
            salesUsers?.fields.find((field) => field.name === 'flag')?.default
        ).toBe('false');
        expect(
            salesUsers?.fields.find((field) => field.name === 'code')?.default
        ).toBe('0');
        expect(
            salesUsers?.checkConstraints?.map(
                (constraint) => constraint.expression
            )
        ).toEqual(['price > 0 AND qty >= 0']);
        expect(
            primaryKeyFieldNames(findTable(diagram, 'orders', 'sales'))
        ).toEqual(['tenant_id', 'order_id']);
        expect(
            hasRelationship(diagram, 'accounts', 'owner_id', 'users', 'id')
        ).toBe(true);
    });

    it('round-trips imported PostgreSQL semantics through diagram JSON', async () => {
        const diagram = await importSql(
            'postgres-parser-semantics.sql',
            DatabaseType.POSTGRESQL
        );
        const restored = importDiagramFromJson(
            JSON.stringify(diagram),
            DatabaseType.POSTGRESQL
        );
        const originalUsers = findTable(diagram, 'users', 'sales');
        const restoredUsers = findTable(restored, 'users', 'sales');

        expect(fieldNames(restoredUsers)).toEqual(fieldNames(originalUsers));
        expect(
            restoredUsers?.fields.find((field) => field.name === 'email')
                ?.default
        ).toBe("''");
        expect(
            restoredUsers?.fields.find((field) => field.name === 'note')
                ?.default
        ).toBe("'   '");
        expect(
            restoredUsers?.checkConstraints?.map(
                (constraint) => constraint.expression
            )
        ).toEqual(['qty >= 0', 'price > 0 AND qty >= 0']);
        expect(
            primaryKeyFieldNames(findTable(restored, 'orders', 'sales'))
        ).toEqual(['tenant_id', 'order_id']);
    });
});
