import { describe, expect, it } from 'vitest';
import type { ExportCheckOmissionDetail } from '@/lib/domain/check-analysis/export-check-omission-presentation';
import { buildExportCheckOmissionTableGroups } from '../export-check-omission-detail-groups';

const detail = (
    overrides: Partial<ExportCheckOmissionDetail> &
        Pick<ExportCheckOmissionDetail, 'detailId' | 'tableId'>
): ExportCheckOmissionDetail => ({
    occurrenceId: 'occ',
    scope: 'table',
    qualifiedTableName: 'public.products',
    heading: 'public.products',
    expression: 'x > 0',
    reason: 'referenced_field_excluded',
    missingFieldNames: ['x'],
    ...overrides,
});

describe('buildExportCheckOmissionTableGroups', () => {
    it('groups omissions by table id and preserves first-seen table order', () => {
        const groups = buildExportCheckOmissionTableGroups([
            detail({
                detailId: 'a1',
                tableId: 'products',
                qualifiedTableName: 'public.products',
            }),
            detail({
                detailId: 'a2',
                tableId: 'products',
                qualifiedTableName: 'public.products',
            }),
            detail({
                detailId: 'b1',
                tableId: 'staging-products',
                qualifiedTableName: 'staging.products',
            }),
        ]);

        expect(groups).toEqual([
            {
                tableId: 'products',
                qualifiedTableName: 'public.products',
                totalCount: 2,
            },
            {
                tableId: 'staging-products',
                qualifiedTableName: 'staging.products',
                totalCount: 1,
            },
        ]);
    });

    it('keeps same-named tables in different schemas separate', () => {
        const groups = buildExportCheckOmissionTableGroups([
            detail({
                detailId: 'p1',
                tableId: 'tenant-a-products',
                qualifiedTableName: 'tenant_a.products',
            }),
            detail({
                detailId: 'p2',
                tableId: 'tenant-b-products',
                qualifiedTableName: 'tenant_b.products',
            }),
        ]);

        expect(groups).toHaveLength(2);
        expect(groups[0]?.tableId).toBe('tenant-a-products');
        expect(groups[1]?.tableId).toBe('tenant-b-products');
    });
});
