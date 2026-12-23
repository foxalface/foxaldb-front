import { describe, expect, it } from 'vitest';
import {
    prepareVisualExportMarkerDefsHtml,
    readVisualExportMarkerDefsHtml,
} from '../visual-export-capture';
import { resolveVisualExportBackground } from '../visual-export-options';

describe('visual export capture preparation', () => {
    it('inlines computed marker fill and stroke before copying defs', () => {
        const root = document.createElement('div');
        root.innerHTML = `
            <svg data-visual-export-markers>
                <defs>
                    <marker id="visual-export-cardinality_not_selected_one_left">
                        <circle class="marker-circle" cx="8" cy="8" r="5"></circle>
                        <text class="marker-text">1</text>
                    </marker>
                </defs>
            </svg>
        `;

        const circle = root.querySelector('circle') as SVGCircleElement;
        const text = root.querySelector('text') as SVGTextElement;
        circle.style.fill = '';
        text.style.fill = '';

        const originalGetComputedStyle = window.getComputedStyle;
        window.getComputedStyle = ((element: Element) => {
            if (element === circle) {
                return {
                    fill: 'rgb(100, 116, 139)',
                    stroke: 'rgb(20, 20, 20)',
                } as CSSStyleDeclaration;
            }

            if (element === text) {
                return {
                    fill: 'rgb(241, 245, 249)',
                    stroke: '',
                } as CSSStyleDeclaration;
            }

            return originalGetComputedStyle(element);
        }) as typeof window.getComputedStyle;

        try {
            const prepared = prepareVisualExportMarkerDefsHtml(root);

            expect(prepared.html).toContain('fill: rgb(100, 116, 139)');
            expect(prepared.html).toContain('stroke: rgb(20, 20, 20)');
            expect(prepared.html).toContain('fill: rgb(241, 245, 249)');
            expect(prepared.html).toContain(
                'visual-export-cardinality_not_selected_one_left'
            );

            prepared.restore();
            expect(circle.style.fill).toBe('');
            expect(readVisualExportMarkerDefsHtml(root)).toContain(
                'visual-export-cardinality_not_selected_one_left'
            );
        } finally {
            window.getComputedStyle = originalGetComputedStyle;
        }
    });

    it('suppresses the background pattern when transparency is enabled', () => {
        expect(
            resolveVisualExportBackground({
                format: 'png',
                theme: 'dark',
                transparent: true,
                includePatternBG: true,
            })
        ).toEqual({
            transparent: true,
            includePattern: false,
            backgroundColor: 'transparent',
        });
    });

    it('keeps JPG opaque even if transparency is requested', () => {
        expect(
            resolveVisualExportBackground({
                format: 'jpg',
                theme: 'light',
                transparent: true,
                includePatternBG: true,
            })
        ).toEqual({
            transparent: false,
            includePattern: true,
            backgroundColor: '#ffffff',
        });
    });
});
