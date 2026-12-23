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
