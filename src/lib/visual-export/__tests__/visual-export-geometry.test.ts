import { describe, expect, it } from 'vitest';
import {
    areVisualExportNodesMeasured,
    computeVisualExportContentBounds,
    getVisualExportVisibleNodeBounds,
    measureVisualExportEdgeBounds,
    unionVisualExportBounds,
} from '../visual-export-geometry';
import { computeVisualExportLayout } from '../compute-visual-export-layout';
import { getExpectedRasterDimensions } from '../visual-export-options';

const tableNode = (
    id: string,
    x: number,
    y: number,
    width: number,
    height?: number,
    extras?: { hidden?: boolean; parentId?: string }
) => ({
    id,
    type: 'table',
    position: { x, y },
    width,
    ...(height !== undefined ? { measured: { width, height } } : {}),
    hidden: extras?.hidden,
    parentId: extras?.parentId,
});

describe('visual export geometry', () => {
    it('waits for measured table height before reporting complete bounds', () => {
        expect(
            areVisualExportNodesMeasured([tableNode('users', 0, 0, 224)])
        ).toBe(false);
        expect(
            getVisualExportVisibleNodeBounds([tableNode('users', 0, 0, 224)])
        ).toBeNull();
        expect(
            computeVisualExportLayout({
                extent: 'diagram',
                captureNodes: [tableNode('users', 0, 0, 224)],
                viewportSnapshot: null,
            })
        ).toBeNull();
    });

    it('includes a tall final table in complete-diagram bounds', () => {
        const bounds = getVisualExportVisibleNodeBounds([
            tableNode('users', 0, 0, 224, 120),
            tableNode('active_users', 0, 200, 224, 360),
        ]);

        expect(bounds).toEqual({
            x: 0,
            y: 0,
            width: 224,
            height: 560,
        });
    });

    it('includes a bottommost view in complete-diagram bounds', () => {
        const bounds = getVisualExportVisibleNodeBounds([
            tableNode('users', 40, 10, 200, 100),
            {
                ...tableNode('active_users', 40, 180, 200, 240),
                type: 'table',
            },
        ]);

        expect(bounds?.y).toBe(10);
        expect((bounds?.y ?? 0) + (bounds?.height ?? 0)).toBe(420);
    });

    it('supports negative and fractional coordinates', () => {
        const bounds = getVisualExportVisibleNodeBounds([
            tableNode('left', -40.5, -12.25, 100, 80),
            tableNode('right', 80.25, 20.5, 50, 30),
        ]);

        expect(bounds).toEqual({
            x: -40.5,
            y: -12.25,
            width: 170.75,
            height: 80,
        });
    });

    it('resolves parented node positions into absolute export space', () => {
        const bounds = getVisualExportVisibleNodeBounds([
            {
                id: 'area-1',
                type: 'area',
                position: { x: 100, y: 50 },
                width: 300,
                height: 200,
            },
            tableNode('orders', 20, 30, 180, 90, { parentId: 'area-1' }),
        ]);

        expect(bounds).toEqual({
            x: 100,
            y: 50,
            width: 300,
            height: 200,
        });
    });

    it('excludes hidden nodes from complete bounds', () => {
        const bounds = getVisualExportVisibleNodeBounds([
            tableNode('users', 0, 0, 200, 100),
            tableNode('hidden', 400, 400, 200, 300, { hidden: true }),
        ]);

        expect(bounds).toEqual({
            x: 0,
            y: 0,
            width: 200,
            height: 100,
        });
    });

    it('expands complete bounds with relationship geometry beyond nodes', () => {
        const bounds = computeVisualExportContentBounds({
            nodes: [tableNode('categories', 0, 0, 200, 100)],
            edgeBounds: { x: 180, y: 20, width: 80, height: 40 },
        });

        expect(bounds).toEqual({
            x: 0,
            y: 0,
            width: 260,
            height: 100,
        });
    });

    it('unions self-loop geometry that extends past the node box', () => {
        expect(
            unionVisualExportBounds(
                { x: 10, y: 10, width: 100, height: 80 },
                { x: 90, y: -20, width: 50, height: 40 }
            )
        ).toEqual({
            x: 10,
            y: -20,
            width: 130,
            height: 110,
        });
    });

    it('measures rendered edge paths in world space and includes marker extent', () => {
        // jsdom does not provide authentic React Flow handleBounds or CSS
        // transform layout. This assertion only covers SVG getBBox union math.
        const root = document.createElement('div');
        const svg = document.createElementNS(
            'http://www.w3.org/2000/svg',
            'svg'
        );
        const path = document.createElementNS(
            'http://www.w3.org/2000/svg',
            'path'
        );
        path.classList.add('react-flow__edge-path');
        Object.defineProperty(path, 'getBBox', {
            value: () => ({ x: 210, y: 30, width: 40, height: 20 }),
        });
        svg.appendChild(path);
        root.appendChild(svg);

        expect(measureVisualExportEdgeBounds(root)).toEqual({
            x: 192,
            y: 12,
            width: 76,
            height: 56,
        });
    });

    it('recomputes complete layout after visibility changes', () => {
        const visible = computeVisualExportLayout({
            extent: 'diagram',
            captureNodes: [
                tableNode('users', 0, 0, 200, 100),
                tableNode('orders', 300, 0, 200, 100),
            ],
            viewportSnapshot: null,
        });
        const filtered = computeVisualExportLayout({
            extent: 'diagram',
            captureNodes: [
                tableNode('users', 0, 0, 200, 100),
                tableNode('orders', 300, 0, 200, 100, { hidden: true }),
            ],
            viewportSnapshot: null,
        });

        expect(visible?.width).toBe(564);
        expect(filtered?.width).toBe(264);
    });

    it('keeps current-view framing independent from content bounds', () => {
        const snapshot = {
            x: 40,
            y: -12,
            zoom: 1.5,
            containerWidth: 800,
            containerHeight: 600,
            capturedAt: 1,
        };

        expect(
            computeVisualExportLayout({
                extent: 'viewport',
                captureNodes: [tableNode('users', 0, 0, 200, 400)],
                viewportSnapshot: snapshot,
                edgeBounds: { x: -100, y: -100, width: 2000, height: 2000 },
            })
        ).toEqual({
            width: 800,
            height: 600,
            transform: 'translate(40px, -12px) scale(1.5)',
        });
    });

    it('keeps the same composition at 1x, 2x and 4x', () => {
        const layout = computeVisualExportLayout({
            extent: 'diagram',
            captureNodes: [tableNode('users', 10, 20, 200, 160)],
            viewportSnapshot: null,
        });

        expect(layout).not.toBeNull();
        expect(
            getExpectedRasterDimensions(layout!.width, layout!.height, 1)
        ).toEqual({
            width: layout!.width,
            height: layout!.height,
        });
        expect(
            getExpectedRasterDimensions(layout!.width, layout!.height, 2)
        ).toEqual({
            width: layout!.width * 2,
            height: layout!.height * 2,
        });
        expect(
            getExpectedRasterDimensions(layout!.width, layout!.height, 4)
        ).toEqual({
            width: layout!.width * 4,
            height: layout!.height * 4,
        });
        expect(layout?.transform).toBe('translate(22px, 12px) scale(1)');
    });
});
