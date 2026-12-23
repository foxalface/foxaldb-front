import React, { useMemo } from 'react';
import { ChartDBProvider } from '@/context/chartdb-context/chartdb-provider';
import { DiffProvider } from '@/context/diff-context/diff-provider';
import { RedoUndoStackProvider } from '@/context/history-context/redo-undo-stack-provider';
import { StorageProvider } from '@/context/storage-context/storage-provider';
import {
    canvasContext,
    type CanvasContext,
} from '@/context/canvas-context/canvas-context';
import { createGraph } from '@/lib/graph';
import { EventEmitter } from 'ahooks/lib/useEventEmitter';
import { emptyFn } from '@/lib/utils';
import type { CanvasEvent } from '@/context/canvas-context/canvas-context';
import type { Diagram } from '@/lib/domain/diagram';
import { FlowMarkerIdPrefixProvider } from '@/pages/editor-page/canvas/flow-marker-id-scope';

export const VISUAL_EXPORT_FLOW_MARKER_PREFIX = 'visual-export-';

const visualExportCanvasContextValue: CanvasContext = {
    reorderTables: emptyFn,
    fitView: emptyFn,
    setOverlapGraph: emptyFn,
    overlapGraph: createGraph<string>(),
    editTableModeTable: null,
    setEditTableModeTable: emptyFn,
    openRelationshipPopover: emptyFn,
    closeRelationshipPopover: emptyFn,
    editRelationshipPopover: null,
    tempFloatingEdge: null,
    setTempFloatingEdge: emptyFn,
    startFloatingEdgeCreation: emptyFn,
    endFloatingEdgeCreation: emptyFn,
    hoveringTableId: null,
    setHoveringTableId: emptyFn,
    showCreateRelationshipNode: emptyFn,
    hideCreateRelationshipNode: emptyFn,
    events: new EventEmitter<CanvasEvent>(),
    visualExportCaptureActive: true,
    setVisualExportCaptureActive: emptyFn,
    activeCanvasTagSelector: null,
    setActiveCanvasTagSelector: emptyFn,
};

export const VisualExportPreviewProviders: React.FC<
    React.PropsWithChildren<{ readonly diagram: Diagram }>
> = ({ diagram, children }) => {
    const canvasValue = useMemo(() => visualExportCanvasContextValue, []);

    return (
        <StorageProvider>
            <RedoUndoStackProvider>
                <DiffProvider>
                    <ChartDBProvider diagram={diagram} readonly>
                        <canvasContext.Provider value={canvasValue}>
                            <FlowMarkerIdPrefixProvider
                                prefix={VISUAL_EXPORT_FLOW_MARKER_PREFIX}
                            >
                                {children}
                            </FlowMarkerIdPrefixProvider>
                        </canvasContext.Provider>
                    </ChartDBProvider>
                </DiffProvider>
            </RedoUndoStackProvider>
        </StorageProvider>
    );
};
