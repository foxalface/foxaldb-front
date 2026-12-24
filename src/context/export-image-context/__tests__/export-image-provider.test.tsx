import React, { useEffect } from 'react';
import { render, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ExportImageProvider } from '../export-image-provider';
import { useExportImage } from '@/hooks/use-export-image';

const getViewport = vi.fn();

vi.mock('@xyflow/react', () => ({
    useReactFlow: () => ({
        getViewport,
    }),
}));

const SnapshotReader: React.FC<{
    onSnapshot: (
        value: ReturnType<
            ReturnType<typeof useExportImage>['getEditorViewportSnapshot']
        >
    ) => void;
}> = ({ onSnapshot }) => {
    const { getEditorViewportSnapshot } = useExportImage();

    useEffect(() => {
        onSnapshot(getEditorViewportSnapshot());
    }, [getEditorViewportSnapshot, onSnapshot]);

    return null;
};

describe('ExportImageProvider editor viewport snapshot', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        document.body.innerHTML = `<div class="react-flow"></div>`;
        const flow = document.querySelector('.react-flow') as HTMLElement;
        vi.spyOn(flow, 'getBoundingClientRect').mockReturnValue({
            width: 1024,
            height: 768,
            top: 0,
            left: 0,
            bottom: 768,
            right: 1024,
            x: 0,
            y: 0,
            toJSON: () => ({}),
        });
        getViewport.mockReturnValue({ x: 12, y: -8, zoom: 1.25 });
    });

    it('reads live React Flow viewport and container size', async () => {
        let snapshot: ReturnType<
            ReturnType<typeof useExportImage>['getEditorViewportSnapshot']
        > = null;

        render(
            <ExportImageProvider>
                <SnapshotReader
                    onSnapshot={(value) => {
                        snapshot = value;
                    }}
                />
            </ExportImageProvider>
        );

        await waitFor(() => {
            expect(snapshot).not.toBeNull();
        });

        expect(snapshot).toEqual({
            x: 12,
            y: -8,
            zoom: 1.25,
            containerWidth: 1024,
            containerHeight: 768,
            capturedAt: expect.any(Number),
        });
    });

    it('returns null when the editor canvas is unavailable', async () => {
        document.body.innerHTML = '';

        let snapshot: ReturnType<
            ReturnType<typeof useExportImage>['getEditorViewportSnapshot']
        > = {
            x: 0,
            y: 0,
            zoom: 1,
            containerWidth: 0,
            containerHeight: 0,
            capturedAt: 0,
        };

        render(
            <ExportImageProvider>
                <SnapshotReader
                    onSnapshot={(value) => {
                        snapshot = value;
                    }}
                />
            </ExportImageProvider>
        );

        await waitFor(() => {
            expect(snapshot).toBeNull();
        });
    });
});
