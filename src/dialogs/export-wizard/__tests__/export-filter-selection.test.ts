import { describe, expect, it } from 'vitest';
import type { Diagram } from '@/lib/domain/diagram';
import { structuralExportFixture } from './structural-export-wizard-fixture';
import {
    classifyCustomDraftChange,
    resolveExportFilterProjection,
} from '../export-filter-selection';
import {
    createFilterCondition,
    createFilterGroup,
    emptyFilterGroup,
    type FilterGroup,
    type NameFilterCondition,
} from '@/lib/domain/filter-expression';
import {
    buildProductsExportDiagram,
    FIELD_IDS,
    PRODUCTS_TABLE_ID,
} from '@/lib/domain/check-analysis/__tests__/products-export-fixture';

describe('export-filter-selection', () => {
    it('blocks custom selection without active conditions', () => {
        const diagram = structuralExportFixture() as Diagram;
        const result = resolveExportFilterProjection({
            selection: { kind: 'custom', expression: emptyFilterGroup() },
            diagram,
            editorExpression: emptyFilterGroup(),
            editorPreservesReferences: false,
            savedFilters: [],
        });

        expect(result.exportBlocked).toBe(true);
        expect(result.blockReason).toBe('custom_inactive');
        expect(result.structuralExportDiagram).toBeNull();
    });

    it.each(['table', 'view', 'field', 'relationship'] as const)(
        'classifies %s name typing as text debounce',
        (target) => {
            const condition = createFilterCondition(
                target,
                'name',
                'n1'
            ) as NameFilterCondition;
            const base = createFilterGroup('and', [condition], 'root');
            const typed = createFilterGroup(
                'and',
                [{ ...condition, value: 'abc' } satisfies NameFilterCondition],
                'root'
            );

            expect(classifyCustomDraftChange(base, typed)).toBe('text');
        }
    );

    it('classifies structural edits as discrete', () => {
        const root = emptyFilterGroup();
        const tagged: FilterGroup = createFilterGroup(
            'and',
            [createFilterCondition('table', 'tag', 'c2')],
            'g2'
        );

        expect(classifyCustomDraftChange(root, tagged)).toBe('discrete');
    });

    it('keeps generation key stable for equivalent committed inputs', () => {
        const diagram = structuralExportFixture() as Diagram;
        const expression: FilterGroup = createFilterGroup(
            'and',
            [createFilterCondition('table', 'tag', 'c1')],
            'root'
        );

        const a = resolveExportFilterProjection({
            selection: { kind: 'custom', expression },
            diagram,
            editorExpression: emptyFilterGroup(),
            editorPreservesReferences: false,
            savedFilters: [],
        });

        const b = resolveExportFilterProjection({
            selection: { kind: 'custom', expression },
            diagram,
            editorExpression: emptyFilterGroup(),
            editorPreservesReferences: false,
            savedFilters: [],
        });

        expect(a.generationKey).toBe(b.generationKey);
    });

    it('J. conservatively clears dangling field CHECKs on partial export without session analysis', () => {
        const diagram = buildProductsExportDiagram();
        const expression = createFilterGroup(
            'or',
            [
                {
                    kind: 'condition',
                    id: 'field-id',
                    target: 'field',
                    property: 'name',
                    operator: 'is',
                    value: 'id',
                },
                {
                    kind: 'condition',
                    id: 'field-discount',
                    target: 'field',
                    property: 'name',
                    operator: 'is',
                    value: 'discount',
                },
            ],
            'partial-products'
        );

        const result = resolveExportFilterProjection({
            selection: { kind: 'custom', expression },
            diagram,
            editorExpression: emptyFilterGroup(),
            editorPreservesReferences: false,
            savedFilters: [],
        });

        expect(result.exportBlocked).toBe(false);
        const products = result.structuralExportDiagram?.tables?.find(
            (table) => table.id === PRODUCTS_TABLE_ID
        );
        const discount = products?.fields.find(
            (field) => field.id === FIELD_IDS.productsDiscount
        );

        expect(discount?.check).toBeNull();
        expect(products?.checkConstraints).toBeUndefined();
    });
});
