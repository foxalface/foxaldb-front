import type { Diagram } from '@/lib/domain/diagram';
import type { FilterGroup } from '@/lib/domain/filter-expression';
import { emptyFilterGroup } from '@/lib/domain/filter-expression';
import {
    areaHiddenByFilterVisibility,
    projectCanvasVisibility,
    relationshipHiddenByFilterVisibility,
    tableHiddenByFilterVisibility,
    dependencyHiddenByFilterVisibility,
} from '@/pages/editor-page/canvas/canvas-filter-visibility';
import {
    diagramToFlowElements,
    type DiagramFlowEdgeType,
    type DiagramFlowNodeType,
} from '@/pages/editor-page/canvas/diagram-flow-elements';

export interface VisualExportFlowOptions {
    readonly diagram: Diagram;
    readonly filterExpression: FilterGroup | null;
    readonly showViews: boolean;
    readonly showAreas: boolean;
    readonly showNotes: boolean;
    readonly rejectMissingReferences?: boolean;
}

export interface VisualExportFlowElements {
    readonly nodes: DiagramFlowNodeType[];
    readonly edges: DiagramFlowEdgeType[];
    readonly hasVisibleDiagramNode: boolean;
}

export const buildVisualExportFlowElements = (
    options: VisualExportFlowOptions
): VisualExportFlowElements => {
    const {
        diagram,
        filterExpression,
        showViews,
        showAreas,
        showNotes,
        rejectMissingReferences = false,
    } = options;

    const expression = filterExpression ?? emptyFilterGroup();
    const visibility = projectCanvasVisibility({
        diagram,
        expression,
        showViews,
        forceShownTableIds: new Set(),
        rejectMissingReferences,
    });

    const { nodes: baseNodes, edges: baseEdges } = diagramToFlowElements(
        diagram,
        {
            databaseType: diagram.databaseType,
            showDBViews: showViews,
            forceShowTables: false,
            includeAreas: showAreas,
            includeNotes: showNotes,
            includeDependencies: showViews,
        }
    );

    const tables = diagram.tables ?? [];
    const targetEdgeCounts: Record<string, number> = {};
    for (const relationship of diagram.relationships ?? []) {
        const key = relationship.targetFieldId;
        targetEdgeCounts[key] = (targetEdgeCounts[key] ?? 0) + 1;
    }

    const nodes: DiagramFlowNodeType[] = baseNodes.map((node) => {
        if (node.type === 'table') {
            const hidden = tableHiddenByFilterVisibility(
                Boolean(node.hidden),
                node.id,
                visibility
            );

            return {
                ...node,
                hidden,
                selected: false,
                dragging: false,
                data: {
                    ...node.data,
                    isOverlapping: false,
                    highlightOverlappingTables: false,
                    hasHighlightedCustomType: false,
                    isRelationshipCreatingTarget: false,
                    targetEdgeCounts,
                    visibleFieldIds: visibility?.visibleFieldIds ?? null,
                },
            };
        }

        if (node.type === 'area') {
            if (!showAreas) {
                return { ...node, hidden: true, selected: false };
            }

            const tableIdsInArea = tables
                .filter((table) => table.parentAreaId === node.id)
                .map((table) => table.id);
            const hidden = areaHiddenByFilterVisibility({
                areaAlreadyHidden: Boolean(node.hidden),
                tableIdsInArea,
                visibility,
            });

            return { ...node, hidden, selected: false };
        }

        const noteNode = node;

        return {
            ...noteNode,
            hidden: !showNotes,
            selected: false,
        };
    });

    const hiddenNodeIds = new Set(
        nodes.filter((node) => node.hidden).map((node) => node.id)
    );

    const edges = baseEdges.map((edge) => {
        const endpointHidden =
            hiddenNodeIds.has(edge.source) || hiddenNodeIds.has(edge.target);

        if (edge.type === 'relationship-edge') {
            const hidden =
                endpointHidden ||
                relationshipHiddenByFilterVisibility(edge.id, visibility);

            return {
                ...edge,
                hidden,
                selected: false,
                animated: false,
            };
        }

        const hidden =
            endpointHidden ||
            Boolean(edge.hidden) ||
            dependencyHiddenByFilterVisibility(edge.id, visibility);

        return {
            ...edge,
            hidden,
            selected: false,
            animated: false,
        };
    });

    const hasVisibleDiagramNode = nodes.some(
        (node) =>
            !node.hidden &&
            (node.type === 'table' ||
                node.type === 'area' ||
                node.type === 'note')
    );

    return { nodes, edges, hasVisibleDiagramNode };
};
