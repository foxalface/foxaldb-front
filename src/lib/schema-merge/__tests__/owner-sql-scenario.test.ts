import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { DatabaseType } from '@/lib/domain/database-type';
import type { Diagram } from '@/lib/domain/diagram';
import type { DBField } from '@/lib/domain/db-field';
import type { DBTable } from '@/lib/domain/db-table';
import { CONSERVATIVE_UPLOAD_SAFETY_CEILING } from '@/lib/upload-capabilities/safety-ceiling';
import { decodeSchemaMergeCompareResponse } from '../compare-response';
import type { DiffOperation } from '../diff-types';
import {
    buildOperationSelectionGraph,
    effectiveSelectionFromIntent,
    initialOperationSelection,
    selectOperations,
} from '../operation-selection';
import { prepareSchemaMergeSource } from '../prepare-schema-merge-source';
import { buildSchemaMergePreview } from '../preview/build-schema-merge-preview';
import {
    evaluateMergeSelectionStatus,
    projectedCompositePrimaryKeyReduction,
} from '../selection-status';

const fixturesDir = join(
    dirname(fileURLToPath(import.meta.url)),
    'fixtures/owner-sql'
);

const readFixture = (name: string): string =>
    readFileSync(join(fixturesDir, name), 'utf8');

const asDiagram = (value: unknown): Diagram => {
    const diagram = value as Diagram;
    return {
        ...diagram,
        createdAt: new Date(diagram.createdAt),
        updatedAt: new Date(diagram.updatedAt),
    };
};

const tableByName = (diagram: Diagram, name: string): DBTable => {
    const table = diagram.tables?.find((item) => item.name === name);
    if (!table) {
        throw new Error(`Missing table ${name}`);
    }
    return table;
};

const fieldByName = (table: DBTable, name: string): DBField => {
    const field = table.fields.find((item) => item.name === name);
    if (!field) {
        throw new Error(`Missing field ${name}`);
    }
    return field;
};

const decodeCompare = (name: string) => {
    const decoded = decodeSchemaMergeCompareResponse(
        JSON.parse(readFixture(name)) as unknown
    );
    if (!decoded) {
        throw new Error(`Could not decode ${name}`);
    }
    return decoded;
};

const findOperation = (
    operations: readonly DiffOperation[],
    predicate: (operation: DiffOperation) => boolean
): DiffOperation => {
    const operation = operations.find(predicate);
    if (!operation) {
        throw new Error('Missing operation');
    }
    return operation;
};

const effective = (
    intent: ReadonlySet<string>,
    operations: readonly DiffOperation[]
): Set<string> => {
    const graph = buildOperationSelectionGraph(operations);
    const result = effectiveSelectionFromIntent(intent, graph);
    if (result.status !== 'ok') {
        throw new Error('Selection graph failed');
    }
    return result.selected;
};

describe('owner SQL merge scenario', () => {
    it('imports memberships PK uniqueness from the production PostgreSQL path', async () => {
        const initial = await prepareSchemaMergeSource(
            { type: 'text', content: readFixture('01-merge-initial.sql') },
            {
                currentDiagram: { databaseType: DatabaseType.POSTGRESQL },
                uploadCapabilities: CONSERVATIVE_UPLOAD_SAFETY_CEILING,
            }
        );
        const incoming = await prepareSchemaMergeSource(
            { type: 'text', content: readFixture('02-merge-entrant.sql') },
            {
                currentDiagram: { databaseType: DatabaseType.POSTGRESQL },
                uploadCapabilities: CONSERVATIVE_UPLOAD_SAFETY_CEILING,
            }
        );

        expect(initial.status).toBe('ready');
        expect(incoming.status).toBe('ready');
        if (initial.status !== 'ready' || incoming.status !== 'ready') {
            return;
        }

        const currentMemberships = tableByName(
            initial.incomingDiagram,
            'memberships'
        );
        const incomingMemberships = tableByName(
            incoming.incomingDiagram,
            'memberships'
        );

        expect(fieldByName(currentMemberships, 'tenant_id').primaryKey).toBe(
            true
        );
        expect(fieldByName(currentMemberships, 'tenant_id').unique).toBe(false);
        expect(fieldByName(currentMemberships, 'user_id').primaryKey).toBe(
            true
        );
        expect(fieldByName(currentMemberships, 'user_id').unique).toBe(false);
        expect(fieldByName(incomingMemberships, 'tenant_id').primaryKey).toBe(
            false
        );
        expect(fieldByName(incomingMemberships, 'user_id').primaryKey).toBe(
            true
        );
        expect(fieldByName(incomingMemberships, 'user_id').unique).toBe(true);
    });

    it('decodes the serialized Compare contract and matches default selection', () => {
        const keep = decodeCompare('compare-keep.json');
        const deletes = decodeCompare('compare-deletes.json');

        expect(
            keep.operations.some((operation) => operation.category === 'index')
        ).toBe(true);
        expect(
            keep.operations.some((operation) => operation.category === 'check')
        ).toBe(true);
        expect(
            keep.operations.some((operation) => operation.category === 'view')
        ).toBe(false);
        expect(
            keep.operations.some(
                (operation) =>
                    operation.category === 'table' &&
                    operation.type === 'add' &&
                    operation.identity.name === 'products'
            )
        ).toBe(true);
        expect(
            keep.operations.some(
                (operation) =>
                    operation.category === 'index' &&
                    operation.type === 'rename' &&
                    operation.identity.name === 'idx_old_code'
            )
        ).toBe(true);

        const keepSelected = initialOperationSelection(keep.operations);
        expect(keepSelected.size).toBe(12);
        expect(
            keep.operations.filter((operation) =>
                keepSelected.has(operation.id)
            ).length
        ).toBe(12);

        const tenant = findOperation(
            keep.operations,
            (operation) =>
                operation.category === 'field' &&
                operation.identity.table === 'memberships' &&
                operation.identity.name === 'tenant_id'
        );
        const user = findOperation(
            keep.operations,
            (operation) =>
                operation.category === 'field' &&
                operation.identity.table === 'memberships' &&
                operation.identity.name === 'user_id'
        );
        expect(tenant.changes).toEqual([
            { attribute: 'primaryKey', before: true, after: false },
        ]);
        expect(user.changes).toEqual([
            { attribute: 'unique', before: false, after: true },
        ]);
        expect(tenant.warnings).toContain('composite_primary_key_reduction');
        expect(user.warnings).not.toContain('composite_primary_key_reduction');

        const inventoryAdd = findOperation(
            keep.operations,
            (operation) =>
                operation.category === 'check' &&
                operation.identity.table === 'inventory'
        );
        expect(inventoryAdd.defaultSelected).toBe(false);
        expect(inventoryAdd.warnings).toContain('ambiguous_check_replacement');
        expect(keepSelected.has(inventoryAdd.id)).toBe(false);

        const deleteInventory = findOperation(
            deletes.operations,
            (operation) =>
                operation.category === 'check' &&
                operation.type === 'delete' &&
                operation.identity.table === 'inventory'
        );
        expect(deleteInventory.defaultSelected).toBe(true);
    });

    it('restores dependent operations from the production selection graph', () => {
        const compared = decodeCompare('compare-deletes.json');
        const operations = compared.operations;
        const graph = buildOperationSelectionGraph(operations);
        let intent = initialOperationSelection(operations);

        const products = findOperation(
            operations,
            (operation) =>
                operation.category === 'table' &&
                operation.identity.name === 'products'
        );
        const price = findOperation(
            operations,
            (operation) =>
                operation.category === 'field' &&
                operation.identity.table === 'products' &&
                operation.identity.name === 'price'
        );
        const warehouseId = findOperation(
            operations,
            (operation) =>
                operation.category === 'field' &&
                operation.identity.table === 'products' &&
                operation.identity.name === 'warehouse_id'
        );
        const indexAdd = findOperation(
            operations,
            (operation) =>
                operation.category === 'index' &&
                operation.identity.name === 'idx_products_price_discount'
        );
        const priceCheck = findOperation(
            operations,
            (operation) =>
                operation.category === 'check' &&
                operation.identity.expression === 'price > 0'
        );
        const coalesceCheck = findOperation(
            operations,
            (operation) =>
                operation.category === 'check' &&
                operation.identity.expression ===
                    'COALESCE(discount, 0) <= price'
        );
        const relationship = findOperation(
            operations,
            (operation) => operation.category === 'relationship'
        );

        intent = new Set(intent);
        intent.delete(products.id);
        let selected = effective(intent, operations);
        expect(selected.has(price.id)).toBe(false);
        expect(selected.has(indexAdd.id)).toBe(false);
        expect(selected.has(priceCheck.id)).toBe(false);
        expect(selected.has(relationship.id)).toBe(false);

        const restored = selectOperations(intent, [products.id], graph);
        expect(restored.status).toBe('ok');
        if (restored.status !== 'ok') {
            return;
        }
        intent = restored.selected;
        selected = effective(intent, operations);
        expect(selected.has(price.id)).toBe(true);
        expect(selected.has(indexAdd.id)).toBe(true);
        expect(selected.has(priceCheck.id)).toBe(true);
        expect(selected.has(relationship.id)).toBe(true);

        intent = new Set(intent);
        intent.delete(price.id);
        selected = effective(intent, operations);
        expect(selected.has(indexAdd.id)).toBe(false);
        expect(selected.has(priceCheck.id)).toBe(false);
        expect(selected.has(coalesceCheck.id)).toBe(false);

        const indexRestored = selectOperations(intent, [indexAdd.id], graph);
        expect(indexRestored.status).toBe('ok');
        if (indexRestored.status !== 'ok') {
            return;
        }
        intent = indexRestored.selected;
        selected = effective(intent, operations);
        expect(selected.has(price.id)).toBe(true);
        expect(selected.has(indexAdd.id)).toBe(true);

        intent = new Set(intent);
        intent.delete(indexAdd.id);
        intent.delete(products.id);
        const tableAgain = selectOperations(intent, [products.id], graph);
        expect(tableAgain.status).toBe('ok');
        if (tableAgain.status !== 'ok') {
            return;
        }
        intent = tableAgain.selected;
        selected = effective(intent, operations);
        expect(selected.has(products.id)).toBe(true);
        expect(selected.has(indexAdd.id)).toBe(false);

        intent = new Set(initialOperationSelection(operations));
        intent.delete(warehouseId.id);
        selected = effective(intent, operations);
        expect(selected.has(relationship.id)).toBe(false);

        const preview = buildSchemaMergePreview({
            baseDiagram: asDiagram(
                JSON.parse(readFixture('initial-diagram.json')) as unknown
            ),
            incomingDiagram: asDiagram(
                JSON.parse(readFixture('incoming-diagram.json')) as unknown
            ),
            operations,
            selectedOperationIds: selected,
            viewsCompared: compared.viewsCompared,
            defaultSchema: 'public',
        });
        expect(preview.diagram.relationships ?? []).toHaveLength(0);
    });

    it('detects the rates rename conflict until CHECK cleanup is selected', () => {
        const compared = decodeCompare('compare-deletes.json');
        const rename = findOperation(
            compared.operations,
            (operation) =>
                operation.category === 'field' && operation.type === 'rename'
        );
        const checkDelete = findOperation(
            compared.operations,
            (operation) =>
                operation.category === 'check' &&
                operation.type === 'delete' &&
                operation.identity.table === 'rates'
        );
        const selected = new Set(
            [...initialOperationSelection(compared.operations)].filter(
                (id) => id !== checkDelete.id
            )
        );

        const blocked = evaluateMergeSelectionStatus(
            compared.operations,
            selected
        );
        expect(blocked.blocking).toBe(true);
        expect(
            blocked.conflicts.some((conflict) =>
                conflict.operationIds.includes(rename.id)
            )
        ).toBe(true);

        selected.add(checkDelete.id);
        expect(
            evaluateMergeSelectionStatus(compared.operations, selected).blocking
        ).toBe(false);
    });

    it('projects products field order independently of Compare operation order', () => {
        const compared = decodeCompare('compare-deletes.json');
        const selected = initialOperationSelection(compared.operations);
        const preview = buildSchemaMergePreview({
            baseDiagram: asDiagram(
                JSON.parse(readFixture('initial-diagram.json')) as unknown
            ),
            incomingDiagram: asDiagram(
                JSON.parse(readFixture('incoming-diagram.json')) as unknown
            ),
            operations: compared.operations,
            selectedOperationIds: selected,
            viewsCompared: compared.viewsCompared,
            defaultSchema: 'public',
        });

        expect(
            tableByName(preview.diagram, 'products').fields.map(
                (field) => field.name
            )
        ).toEqual(['id', 'warehouse_id', 'price', 'discount']);

        const warehouseId = findOperation(
            compared.operations,
            (operation) =>
                operation.category === 'field' &&
                operation.identity.table === 'products' &&
                operation.identity.name === 'warehouse_id'
        );
        const partialIntent = new Set(selected);
        partialIntent.delete(warehouseId.id);
        const partial = effective(partialIntent, compared.operations);
        const partialPreview = buildSchemaMergePreview({
            baseDiagram: asDiagram(
                JSON.parse(readFixture('initial-diagram.json')) as unknown
            ),
            incomingDiagram: asDiagram(
                JSON.parse(readFixture('incoming-diagram.json')) as unknown
            ),
            operations: compared.operations,
            selectedOperationIds: partial,
            viewsCompared: compared.viewsCompared,
            defaultSchema: 'public',
        });

        expect(
            tableByName(partialPreview.diagram, 'products').fields.map(
                (field) => field.name
            )
        ).toEqual(['id', 'price', 'discount']);
    });

    it('confirms composite PK reduction from the projected membership', () => {
        const compared = decodeCompare('compare-keep.json');
        const baseDiagram = asDiagram(
            JSON.parse(readFixture('initial-diagram.json')) as unknown
        );
        const incomingDiagram = asDiagram(
            JSON.parse(readFixture('incoming-diagram.json')) as unknown
        );
        const tenant = findOperation(
            compared.operations,
            (operation) =>
                operation.category === 'field' &&
                operation.identity.table === 'memberships' &&
                operation.identity.name === 'tenant_id'
        );
        const user = findOperation(
            compared.operations,
            (operation) =>
                operation.category === 'field' &&
                operation.identity.table === 'memberships' &&
                operation.identity.name === 'user_id'
        );
        const previewFor = (selected: ReadonlySet<string>) =>
            buildSchemaMergePreview({
                baseDiagram,
                incomingDiagram,
                operations: compared.operations,
                selectedOperationIds: selected,
                viewsCompared: compared.viewsCompared,
                defaultSchema: 'public',
            });
        const reductionFor = (selected: ReadonlySet<string>) =>
            projectedCompositePrimaryKeyReduction(
                baseDiagram,
                previewFor(selected).diagram
            );

        const both = initialOperationSelection(compared.operations);
        expect(reductionFor(both)).toEqual({
            reduced: true,
            tables: ['memberships'],
        });
        expect(
            tableByName(previewFor(both).diagram, 'memberships')
                .fields.filter((field) => field.primaryKey)
                .map((field) => field.name)
        ).toEqual(['user_id']);

        const tenantOnly = new Set(both);
        tenantOnly.delete(user.id);
        expect(reductionFor(tenantOnly).reduced).toBe(true);

        const userOnly = new Set(both);
        userOnly.delete(tenant.id);
        expect(reductionFor(userOnly).reduced).toBe(false);
        expect(
            tableByName(previewFor(userOnly).diagram, 'memberships')
                .fields.filter((field) => field.primaryKey)
                .map((field) => field.name)
        ).toEqual(['tenant_id', 'user_id']);

        const neither = new Set(both);
        neither.delete(tenant.id);
        neither.delete(user.id);
        expect(reductionFor(neither).reduced).toBe(false);
    });
});
