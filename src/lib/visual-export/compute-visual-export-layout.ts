import {
    VISUAL_EXPORT_DIAGRAM_PADDING_PX,
    type VisualExportExtent,
} from '@/lib/visual-export/visual-export-options';
import {
    getCompleteDiagramCaptureLayout,
    getViewportCaptureLayout,
    isVisualExportDiagramNode,
    type VisualExportBounds,
    type VisualExportCaptureLayout,
} from '@/lib/visual-export/visual-export-capture-layout';
import {
    areVisualExportNodesMeasured,
    computeVisualExportContentBounds,
    type VisualExportGeometryNode,
} from '@/lib/visual-export/visual-export-geometry';
import type { VisualExportEditorViewportSnapshot } from '@/lib/visual-export/visual-export-viewport-snapshot';

export interface ComputeVisualExportLayoutParams {
    readonly extent: VisualExportExtent;
    readonly captureNodes: readonly VisualExportGeometryNode[];
    readonly viewportSnapshot: VisualExportEditorViewportSnapshot | null;
    readonly edgeBounds?: VisualExportBounds | null;
    readonly requireMeasuredNodes?: boolean;
}

export const computeVisualExportLayout = (
    params: ComputeVisualExportLayoutParams
): VisualExportCaptureLayout | null => {
    const captureNodes = params.captureNodes.filter(isVisualExportDiagramNode);

    if (params.extent === 'diagram') {
        if (captureNodes.length === 0) {
            return null;
        }

        if (
            params.requireMeasuredNodes !== false &&
            !areVisualExportNodesMeasured(captureNodes)
        ) {
            return null;
        }

        const bounds = computeVisualExportContentBounds({
            nodes: captureNodes,
            edgeBounds: params.edgeBounds ?? null,
        });

        if (!bounds) {
            return null;
        }

        return getCompleteDiagramCaptureLayout(
            bounds,
            VISUAL_EXPORT_DIAGRAM_PADDING_PX
        );
    }

    const snapshot = params.viewportSnapshot;

    if (!snapshot) {
        return null;
    }

    return getViewportCaptureLayout(
        { x: snapshot.x, y: snapshot.y, zoom: snapshot.zoom },
        {
            width: snapshot.containerWidth,
            height: snapshot.containerHeight,
        }
    );
};

export interface VisualExportGeometryKeyInput {
    readonly diagramUpdatedAt: string | null;
    readonly diagramId: string;
    readonly filterGenerationKey: string;
    readonly showViews: boolean;
    readonly showAreas: boolean;
    readonly showNotes: boolean;
    readonly extent: VisualExportExtent;
    readonly viewportCapturedAt: number | null;
}

export const buildVisualExportGeometryKey = (
    input: VisualExportGeometryKeyInput
): string =>
    JSON.stringify({
        diagramUpdatedAt: input.diagramUpdatedAt,
        diagramId: input.diagramId,
        filterGenerationKey: input.filterGenerationKey,
        showViews: input.showViews,
        showAreas: input.showAreas,
        showNotes: input.showNotes,
        extent: input.extent,
        viewportCapturedAt: input.viewportCapturedAt,
    });
