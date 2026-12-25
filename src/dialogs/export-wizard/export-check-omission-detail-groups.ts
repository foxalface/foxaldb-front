import type { ExportCheckOmissionDetail } from '@/lib/domain/check-analysis/export-check-omission-presentation';

export interface ExportCheckOmissionTableGroupMeta {
    readonly tableId: string;
    readonly qualifiedTableName: string;
    readonly totalCount: number;
}

/**
 * Linear pass: table order follows first omission occurrence in the flat list.
 */
export const buildExportCheckOmissionTableGroups = (
    details: readonly ExportCheckOmissionDetail[]
): readonly ExportCheckOmissionTableGroupMeta[] => {
    const groups: ExportCheckOmissionTableGroupMeta[] = [];
    const indexByTableId = new Map<string, number>();

    for (const detail of details) {
        const existingIndex = indexByTableId.get(detail.tableId);

        if (existingIndex === undefined) {
            indexByTableId.set(detail.tableId, groups.length);
            groups.push({
                tableId: detail.tableId,
                qualifiedTableName: detail.qualifiedTableName,
                totalCount: 1,
            });
            continue;
        }

        const group = groups[existingIndex];
        groups[existingIndex] = {
            ...group,
            totalCount: group.totalCount + 1,
        };
    }

    return groups;
};

export const exportCheckOmissionTableTotals = (
    groups: readonly ExportCheckOmissionTableGroupMeta[]
): ReadonlyMap<string, number> =>
    new Map(groups.map((group) => [group.tableId, group.totalCount]));
