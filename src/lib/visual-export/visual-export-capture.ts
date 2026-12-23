import { toJpeg, toPng, toSvg } from 'html-to-image';
import type { VisualExportFormat } from '@/lib/visual-export/visual-export-options';
import {
    VisualExportError,
    dataUrlToBlob,
    getVisualExportMimeType,
    resolveVisualExportBackground,
    toHtmlToImageType,
    waitForExportRender,
} from '@/lib/visual-export/visual-export-options';
import type { VisualExportCaptureLayout } from '@/lib/visual-export/visual-export-capture-layout';
import type { HtmlToImageType } from '@/lib/visual-export/visual-export-options';

const imageCreatorMap: Record<
    HtmlToImageType,
    typeof toJpeg | typeof toPng | typeof toSvg
> = {
    jpeg: toJpeg,
    png: toPng,
    svg: toSvg,
};

export const VISUAL_EXPORT_MARKERS_SELECTOR = '[data-visual-export-markers]';

export interface VisualExportCaptureParams {
    readonly rootElement: HTMLElement;
    readonly viewportElement: HTMLElement;
    readonly format: VisualExportFormat;
    readonly layout: VisualExportCaptureLayout;
    readonly scale: number;
    readonly includePatternBG: boolean;
    readonly transparent: boolean;
    readonly effectiveTheme: 'light' | 'dark';
    readonly patternZoom: number;
    readonly patternX: number;
    readonly patternY: number;
}

interface StyleRestore {
    readonly element: SVGElement;
    readonly fill: string;
    readonly stroke: string;
}

export const inlineVisualExportMarkerComputedStyles = (
    root: ParentNode
): (() => void) => {
    const restores: StyleRestore[] = [];
    const markerCircles = root.querySelectorAll(
        `${VISUAL_EXPORT_MARKERS_SELECTOR} marker circle`
    ) as NodeListOf<SVGCircleElement>;
    const markerTexts = root.querySelectorAll(
        `${VISUAL_EXPORT_MARKERS_SELECTOR} marker text`
    ) as NodeListOf<SVGTextElement>;

    markerCircles.forEach((circle) => {
        const computedStyle = window.getComputedStyle(circle);
        restores.push({
            element: circle,
            fill: circle.style.fill,
            stroke: circle.style.stroke,
        });
        circle.style.fill = computedStyle.fill;
        circle.style.stroke = computedStyle.stroke;
    });

    markerTexts.forEach((text) => {
        const computedStyle = window.getComputedStyle(text);
        restores.push({
            element: text,
            fill: text.style.fill,
            stroke: text.style.stroke,
        });
        text.style.fill = computedStyle.fill;
    });

    return () => {
        restores.forEach(({ element, fill, stroke }) => {
            element.style.fill = fill;
            element.style.stroke = stroke;
        });
    };
};

export const readVisualExportMarkerDefsHtml = (
    root: ParentNode
): string | null => {
    const markerDefs = root.querySelector(
        `${VISUAL_EXPORT_MARKERS_SELECTOR} defs`
    );

    return markerDefs?.innerHTML ?? null;
};

export const prepareVisualExportMarkerDefsHtml = (
    root: ParentNode
): { readonly html: string | null; readonly restore: () => void } => {
    const restore = inlineVisualExportMarkerComputedStyles(root);

    return {
        html: readVisualExportMarkerDefsHtml(root),
        restore,
    };
};

export const captureVisualExportToDataUrl = async (
    params: VisualExportCaptureParams
): Promise<string> => {
    const {
        viewportElement,
        format,
        layout,
        scale,
        includePatternBG,
        transparent,
        effectiveTheme,
        patternZoom,
        patternX,
        patternY,
    } = params;

    await waitForExportRender();

    const background = resolveVisualExportBackground({
        format,
        theme: effectiveTheme,
        transparent,
        includePatternBG,
    });

    const originalEdgeStyles: {
        element: SVGPathElement;
        stroke: string;
        strokeWidth: string;
    }[] = [];

    let tempSvg: SVGSVGElement | null = null;
    let restoreMarkers: (() => void) | null = null;

    try {
        const preparedMarkers = prepareVisualExportMarkerDefsHtml(
            params.rootElement
        );
        restoreMarkers = preparedMarkers.restore;

        tempSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        tempSvg.style.position = 'absolute';
        tempSvg.style.top = '0';
        tempSvg.style.left = '0';
        tempSvg.style.width = '100%';
        tempSvg.style.height = '100%';
        tempSvg.style.overflow = 'visible';
        tempSvg.style.zIndex = '-50';
        tempSvg.setAttribute('viewBox', `0 0 ${layout.width} ${layout.height}`);
        tempSvg.setAttribute('data-visual-export-capture-defs', '');

        const defs = document.createElementNS(
            'http://www.w3.org/2000/svg',
            'defs'
        );

        if (preparedMarkers.html) {
            defs.innerHTML = preparedMarkers.html;
        }

        restoreMarkers();
        restoreMarkers = null;

        if (background.includePattern) {
            const pattern = document.createElementNS(
                'http://www.w3.org/2000/svg',
                'pattern'
            );
            pattern.setAttribute('id', 'visual-export-background-pattern');
            pattern.setAttribute('width', String(16 * patternZoom));
            pattern.setAttribute('height', String(16 * patternZoom));
            pattern.setAttribute('patternUnits', 'userSpaceOnUse');
            pattern.setAttribute(
                'patternTransform',
                `translate(${patternX % (16 * patternZoom)} ${patternY % (16 * patternZoom)})`
            );

            const dot = document.createElementNS(
                'http://www.w3.org/2000/svg',
                'circle'
            );
            const dotSize = patternZoom * 0.5;
            dot.setAttribute('cx', String(patternZoom));
            dot.setAttribute('cy', String(patternZoom));
            dot.setAttribute('r', String(dotSize));
            const dotColor = effectiveTheme === 'light' ? '#92939C' : '#777777';
            dot.setAttribute('fill', dotColor);

            pattern.appendChild(dot);
            defs.appendChild(pattern);
        }

        tempSvg.appendChild(defs);

        const backgroundRect = document.createElementNS(
            'http://www.w3.org/2000/svg',
            'rect'
        );
        const bgPadding = 2000;
        backgroundRect.setAttribute('x', String(-patternX - bgPadding));
        backgroundRect.setAttribute('y', String(-patternY - bgPadding));
        backgroundRect.setAttribute(
            'width',
            String(layout.width + 2 * bgPadding)
        );
        backgroundRect.setAttribute(
            'height',
            String(layout.height + 2 * bgPadding)
        );
        backgroundRect.setAttribute(
            'fill',
            background.includePattern
                ? 'url(#visual-export-background-pattern)'
                : 'none'
        );
        tempSvg.appendChild(backgroundRect);

        viewportElement.insertBefore(tempSvg, viewportElement.firstChild);

        const edgePaths = viewportElement.querySelectorAll(
            '.react-flow__edge-path'
        ) as NodeListOf<SVGPathElement>;

        edgePaths.forEach((path) => {
            const computedStyle = window.getComputedStyle(path);
            originalEdgeStyles.push({
                element: path,
                stroke: path.style.stroke,
                strokeWidth: path.style.strokeWidth,
            });
            path.style.stroke = computedStyle.stroke;
            path.style.strokeWidth = computedStyle.strokeWidth;
        });

        const htmlType = toHtmlToImageType(format);
        const imageCreateFn = imageCreatorMap[htmlType];

        return await imageCreateFn(viewportElement, {
            ...(background.backgroundColor !== undefined
                ? { backgroundColor: background.backgroundColor }
                : {}),
            width: layout.width,
            height: layout.height,
            style: {
                width: `${layout.width}px`,
                height: `${layout.height}px`,
                transform: layout.transform,
            },
            quality: 1,
            pixelRatio: format === 'svg' ? 1 : scale,
            skipFonts: true,
            filter: (node) =>
                !(
                    node instanceof HTMLElement &&
                    node.dataset.visualExportCheckerboard === 'true'
                ),
        });
    } catch (error) {
        console.error('Visual export generation failed', error);
        throw new VisualExportError('generation_failed');
    } finally {
        restoreMarkers?.();

        originalEdgeStyles.forEach(({ element, stroke, strokeWidth }) => {
            element.style.stroke = stroke;
            element.style.strokeWidth = strokeWidth;
        });

        if (tempSvg && viewportElement.contains(tempSvg)) {
            viewportElement.removeChild(tempSvg);
        }
    }
};

export const captureVisualExportToBlob = async (
    params: VisualExportCaptureParams
): Promise<Blob> => {
    const dataUrl = await captureVisualExportToDataUrl(params);
    return dataUrlToBlob(dataUrl, getVisualExportMimeType(params.format));
};
