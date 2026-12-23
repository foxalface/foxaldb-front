import type { VisualExportBounds } from '@/lib/visual-export/visual-export-capture-layout';
import { isVisualExportDiagramNode } from '@/lib/visual-export/visual-export-capture-layout';

export const VISUAL_EXPORT_EDGE_MARKER_EXTENT_PX = 16;
export const VISUAL_EXPORT_EDGE_STROKE_EXTENT_PX = 2;

export interface VisualExportGeometryNode {
    readonly id: string;
    readonly hidden?: boolean;
    readonly type?: string;
    readonly parentId?: string;
    readonly position: { readonly x: number; readonly y: number };
    readonly width?: number;
    readonly height?: number;
    readonly initialWidth?: number;
    readonly initialHeight?: number;
    readonly measured?: {
        readonly width?: number;
        readonly height?: number;
    };
}

export const unionVisualExportBounds = (
    left: VisualExportBounds | null,
    right: VisualExportBounds | null
): VisualExportBounds | null => {
    if (!left) {
        return right;
    }

    if (!right) {
        return left;
    }

    const x = Math.min(left.x, right.x);
    const y = Math.min(left.y, right.y);
    const x2 = Math.max(left.x + left.width, right.x + right.width);
    const y2 = Math.max(left.y + left.height, right.y + right.height);

    return {
        x,
        y,
        width: x2 - x,
        height: y2 - y,
    };
};

export const expandVisualExportBounds = (
    bounds: VisualExportBounds,
    amount: number
): VisualExportBounds => ({
    x: bounds.x - amount,
    y: bounds.y - amount,
    width: bounds.width + amount * 2,
    height: bounds.height + amount * 2,
});

export const visualExportBoundsEqual = (
    left: VisualExportBounds | null,
    right: VisualExportBounds | null
): boolean => {
    if (left === right) {
        return true;
    }

    if (!left || !right) {
        return false;
    }

    return (
        left.x === right.x &&
        left.y === right.y &&
        left.width === right.width &&
        left.height === right.height
    );
};

const readPositiveDimension = (
    measured: number | undefined,
    explicit: number | undefined,
    initial: number | undefined
): number | null => {
    const value = measured ?? explicit ?? initial;

    if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) {
        return null;
    }

    return value;
};

export const getVisualExportNodeSize = (
    node: VisualExportGeometryNode
): { width: number; height: number } | null => {
    const width = readPositiveDimension(
        node.measured?.width,
        node.width,
        node.initialWidth
    );
    const height = readPositiveDimension(
        node.measured?.height,
        node.height,
        node.initialHeight
    );

    if (width === null || height === null) {
        return null;
    }

    return { width, height };
};

export const areVisualExportNodesMeasured = (
    nodes: readonly VisualExportGeometryNode[]
): boolean =>
    nodes
        .filter(isVisualExportDiagramNode)
        .every((node) => getVisualExportNodeSize(node) !== null);

const getVisualExportAbsolutePosition = (
    node: VisualExportGeometryNode,
    nodesById: ReadonlyMap<string, VisualExportGeometryNode>,
    seen: Set<string>
): { x: number; y: number } => {
    if (!node.parentId || seen.has(node.id)) {
        return { x: node.position.x, y: node.position.y };
    }

    const parent = nodesById.get(node.parentId);

    if (!parent) {
        return { x: node.position.x, y: node.position.y };
    }

    seen.add(node.id);
    const parentPosition = getVisualExportAbsolutePosition(
        parent,
        nodesById,
        seen
    );

    return {
        x: parentPosition.x + node.position.x,
        y: parentPosition.y + node.position.y,
    };
};

export const getVisualExportVisibleNodeBounds = (
    nodes: readonly VisualExportGeometryNode[]
): VisualExportBounds | null => {
    const visibleNodes = nodes.filter(isVisualExportDiagramNode);

    if (visibleNodes.length === 0) {
        return null;
    }

    const nodesById = new Map(nodes.map((node) => [node.id, node]));
    let bounds: VisualExportBounds | null = null;

    for (const node of visibleNodes) {
        const size = getVisualExportNodeSize(node);

        if (!size) {
            return null;
        }

        const position = getVisualExportAbsolutePosition(
            node,
            nodesById,
            new Set()
        );

        bounds = unionVisualExportBounds(bounds, {
            x: position.x,
            y: position.y,
            width: size.width,
            height: size.height,
        });
    }

    return bounds;
};

const isHiddenExportEdge = (element: Element): boolean => {
    const edge = element.closest('.react-flow__edge');

    if (!edge) {
        return false;
    }

    return (
        edge.classList.contains('hidden') ||
        edge.getAttribute('hidden') !== null ||
        (edge instanceof HTMLElement && edge.style.display === 'none')
    );
};

export const measureVisualExportEdgeBounds = (
    root: ParentNode
): VisualExportBounds | null => {
    const paths = root.querySelectorAll('.react-flow__edge-path');
    let bounds: VisualExportBounds | null = null;
    const expandBy =
        VISUAL_EXPORT_EDGE_MARKER_EXTENT_PX +
        VISUAL_EXPORT_EDGE_STROKE_EXTENT_PX;

    paths.forEach((path) => {
        if (!(path instanceof SVGGraphicsElement) || isHiddenExportEdge(path)) {
            return;
        }

        if (typeof path.getBBox !== 'function') {
            return;
        }

        try {
            const box = path.getBBox();

            if (
                !Number.isFinite(box.x) ||
                !Number.isFinite(box.y) ||
                !Number.isFinite(box.width) ||
                !Number.isFinite(box.height)
            ) {
                return;
            }

            bounds = unionVisualExportBounds(
                bounds,
                expandVisualExportBounds(
                    {
                        x: box.x,
                        y: box.y,
                        width: box.width,
                        height: box.height,
                    },
                    expandBy
                )
            );
        } catch {
            // Unrendered SVG paths cannot report a bounding box yet.
        }
    });

    return bounds;
};

export const computeVisualExportContentBounds = (params: {
    readonly nodes: readonly VisualExportGeometryNode[];
    readonly edgeBounds: VisualExportBounds | null;
}): VisualExportBounds | null =>
    unionVisualExportBounds(
        getVisualExportVisibleNodeBounds(params.nodes),
        params.edgeBounds
    );
