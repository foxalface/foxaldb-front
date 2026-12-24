import { describe, expect, it } from 'vitest';
import { getCompleteDiagramCaptureLayout } from '../visual-export-capture-layout';
import {
    visualExportPresentationViewport,
    visualExportViewportFromCaptureTransform,
} from '../visual-export-viewport-snapshot';

describe('visual export presentation viewport', () => {
    it('keeps capture framing unchanged when presentation scale is 1', () => {
        const layout = getCompleteDiagramCaptureLayout(
            { x: 100, y: 50, width: 400, height: 200 },
            32
        );

        expect(visualExportPresentationViewport(layout, 1)).toEqual(
            visualExportViewportFromCaptureTransform(layout)
        );
        expect(layout.transform).toBe('translate(-68px, -18px) scale(1)');
    });

    it('scales preview pan and zoom together without changing capture layout', () => {
        const layout = getCompleteDiagramCaptureLayout(
            { x: 40, y: 20, width: 800, height: 400 },
            32
        );
        const captureViewport =
            visualExportViewportFromCaptureTransform(layout);
        const previewViewport = visualExportPresentationViewport(layout, 0.25);

        expect(previewViewport).toEqual({
            x: captureViewport.x * 0.25,
            y: captureViewport.y * 0.25,
            zoom: 0.25,
        });
        expect(layout.width).toBe(864);
        expect(layout.height).toBe(464);
        expect(layout.transform).toBe('translate(-8px, 12px) scale(1)');
    });

    it('preserves current-viewport capture zoom while fitting the preview', () => {
        const layout = {
            width: 800,
            height: 600,
            transform: 'translate(40px, -12px) scale(1.5)',
        };

        expect(visualExportPresentationViewport(layout, 0.5)).toEqual({
            x: 20,
            y: -6,
            zoom: 0.75,
        });
        expect(layout.transform).toBe('translate(40px, -12px) scale(1.5)');
    });

    it('falls back to the capture viewport when presentation scale is invalid', () => {
        const layout = getCompleteDiagramCaptureLayout(
            { x: 0, y: 0, width: 200, height: 100 },
            32
        );

        expect(visualExportPresentationViewport(layout, 0)).toEqual(
            visualExportViewportFromCaptureTransform(layout)
        );
        expect(visualExportPresentationViewport(layout, Number.NaN)).toEqual(
            visualExportViewportFromCaptureTransform(layout)
        );
    });
});
