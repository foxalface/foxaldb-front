import React, { useCallback, useMemo } from 'react';
import { exportImageContext } from './export-image-context';
import { useReactFlow } from '@xyflow/react';
import type { VisualExportEditorViewportSnapshot } from '@/lib/visual-export/visual-export-viewport-snapshot';

export const ExportImageProvider: React.FC<React.PropsWithChildren> = ({
    children,
}) => {
    const { getViewport } = useReactFlow();

    const getEditorViewportSnapshot =
        useCallback((): VisualExportEditorViewportSnapshot | null => {
            const reactFlowBounds = document
                .querySelector('.react-flow')
                ?.getBoundingClientRect();

            if (!reactFlowBounds) {
                return null;
            }

            const viewport = getViewport();

            return {
                x: viewport.x,
                y: viewport.y,
                zoom: viewport.zoom,
                containerWidth: reactFlowBounds.width,
                containerHeight: reactFlowBounds.height,
                capturedAt: Date.now(),
            };
        }, [getViewport]);

    const contextValue = useMemo(
        () => ({ getEditorViewportSnapshot }),
        [getEditorViewportSnapshot]
    );

    return (
        <exportImageContext.Provider value={contextValue}>
            {children}
        </exportImageContext.Provider>
    );
};
