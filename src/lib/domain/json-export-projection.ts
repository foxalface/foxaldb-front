import type { Diagram } from './diagram';
import type { DiagramTagAssignment } from './diagram-tag';
import { tagAssignmentKey } from './diagram-tag';
import { savedFilterCanBeApplied } from './diagram-saved-filter';
import { filterNormalizationScopeFromDiagram } from './filter-expression';

const deduplicateTagAssignments = (
    assignments: readonly DiagramTagAssignment[]
): DiagramTagAssignment[] => {
    const seen = new Set<string>();
    const kept: DiagramTagAssignment[] = [];

    for (const assignment of assignments) {
        const key = tagAssignmentKey(assignment);

        if (seen.has(key)) {
            continue;
        }

        seen.add(key);
        kept.push(assignment);
    }

    return kept;
};

export const jsonExportTableAndViewCount = (diagram: Diagram): number =>
    diagram.tables?.length ?? 0;

/**
 * Applies JSON-only metadata rules on top of a structural export projection.
 * The source diagram is not mutated.
 */
export const finalizeJsonExportDiagram = (
    sourceDiagram: Diagram,
    structuralDiagram: Diagram
): Diagram => {
    const tables = structuralDiagram.tables ?? [];
    const retainedAreaIds = new Set<string>();

    for (const table of tables) {
        if (table.parentAreaId) {
            retainedAreaIds.add(table.parentAreaId);
        }
    }

    const areasSource = sourceDiagram.areas ?? structuralDiagram.areas ?? [];
    const areas = areasSource.filter((area) => retainedAreaIds.has(area.id));

    const normalizedTables = tables.map((table) =>
        table.parentAreaId && !retainedAreaIds.has(table.parentAreaId)
            ? { ...table, parentAreaId: undefined }
            : table
    );

    const tagAssignments = deduplicateTagAssignments(
        structuralDiagram.tagAssignments ?? []
    );
    const referencedTagIds = new Set(
        tagAssignments.map((assignment) => assignment.tagId)
    );
    const tagsSource = structuralDiagram.tags ?? sourceDiagram.tags ?? [];
    const tags = tagsSource.filter((tag) => referencedTagIds.has(tag.id));

    const notes = sourceDiagram.notes ?? structuralDiagram.notes;

    const withoutSavedFilters: Diagram = {
        ...structuralDiagram,
        tables: tables.length > 0 ? normalizedTables : undefined,
        areas: areas.length > 0 ? areas : undefined,
        notes,
        tags: tags.length > 0 ? tags : undefined,
        tagAssignments: tagAssignments.length > 0 ? tagAssignments : undefined,
        savedFilters: undefined,
    };

    const scope = filterNormalizationScopeFromDiagram(withoutSavedFilters);
    const savedFilters = (sourceDiagram.savedFilters ?? []).filter((filter) =>
        savedFilterCanBeApplied(filter, scope)
    );

    return {
        ...withoutSavedFilters,
        savedFilters: savedFilters.length > 0 ? savedFilters : undefined,
    };
};

export const buildJsonExportDiagram = (
    sourceDiagram: Diagram,
    structuralDiagram: Diagram | null,
    filterActive: boolean
): Diagram => {
    if (!filterActive || structuralDiagram === null) {
        return sourceDiagram;
    }

    return finalizeJsonExportDiagram(sourceDiagram, structuralDiagram);
};
