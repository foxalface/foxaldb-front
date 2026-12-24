import type { VisualExportCaptureLayout } from '@/lib/visual-export/visual-export-capture-layout';

export interface VisualExportEditorViewportSnapshot {
    readonly x: number;
    readonly y: number;
    readonly zoom: number;
    readonly containerWidth: number;
    readonly containerHeight: number;
    readonly capturedAt: number;
}

export const visualExportViewportFromCaptureTransform = (
    layout: VisualExportCaptureLayout
): { x: number; y: number; zoom: number } => {
    const match =
        /^translate\(([-\d.]+)px,\s*([-\d.]+)px\)\s*scale\(([-\d.]+)\)$/.exec(
            layout.transform.trim()
        );

    if (!match) {
        return { x: 0, y: 0, zoom: 1 };
    }

    return {
        x: Number.parseFloat(match[1]),
        y: Number.parseFloat(match[2]),
        zoom: Number.parseFloat(match[3]),
    };
};

/**
 * Fits the capture framing into the preview panel with React Flow's viewport
 * transform. Ancestor CSS scaling would contaminate handleBounds because
 * React Flow measures handles with getBoundingClientRect and divides only by
 * the viewport zoom.
 */
export const visualExportPresentationViewport = (
    layout: VisualExportCaptureLayout,
    presentationScale: number
): { x: number; y: number; zoom: number } => {
    const captureViewport = visualExportViewportFromCaptureTransform(layout);
    const scale =
        Number.isFinite(presentationScale) && presentationScale > 0
            ? presentationScale
            : 1;

    return {
        x: captureViewport.x * scale,
        y: captureViewport.y * scale,
        zoom: captureViewport.zoom * scale,
    };
};
