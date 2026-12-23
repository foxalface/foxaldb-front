import React, {
    forwardRef,
    useCallback,
    useEffect,
    useImperativeHandle,
    useLayoutEffect,
    useMemo,
    useRef,
    useState,
} from 'react';
import {
    Background,
    BackgroundVariant,
    ReactFlow,
    ReactFlowProvider,
    useEdgesState,
    useNodesInitialized,
    useNodesState,
    useReactFlow,
    useUpdateNodeInternals,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import type { Diagram } from '@/lib/domain/diagram';
import { useTheme } from '@/hooks/use-theme';
import {
    diagramFlowEdgeTypes,
    diagramFlowNodeTypes,
    type DiagramFlowEdgeType,
    type DiagramFlowNodeType,
} from '@/pages/editor-page/canvas/diagram-flow-elements';
import { MarkerDefinitions } from '@/pages/editor-page/canvas/marker-definitions';
import { buildVisualExportFlowElements } from '@/lib/visual-export/build-visual-export-flow-elements';
import type { FilterGroup } from '@/lib/domain/filter-expression';
import type { VisualExportExtent } from '@/lib/visual-export/visual-export-options';
import { computeVisualExportLayout } from '@/lib/visual-export/compute-visual-export-layout';
import type {
    VisualExportBounds,
    VisualExportCaptureLayout,
} from '@/lib/visual-export/visual-export-capture-layout';
import { visualExportViewportFromCaptureTransform } from '@/lib/visual-export/visual-export-viewport-snapshot';
import type { VisualExportEditorViewportSnapshot } from '@/lib/visual-export/visual-export-viewport-snapshot';
import { cn } from '@/lib/utils';
import { VisualExportPreviewProviders } from './visual-export-preview-providers';
import {
    captureVisualExportToBlob,
    type VisualExportCaptureParams,
} from '@/lib/visual-export/visual-export-capture';
import type { VisualExportFormat } from '@/lib/visual-export/visual-export-options';
import {
    getVisualExportBackgroundColor,
    getVisualExportOutputDimensions,
    isUnsafeRasterDimension,
    resolveVisualExportBackground,
    VisualExportError,
} from '@/lib/visual-export/visual-export-options';
import { downloadBlob } from '@/lib/download-blob';
import { buildVisualExportFilename } from '@/lib/visual-export/build-visual-export-filename';
import {
    areVisualExportNodesMeasured,
    measureVisualExportEdgeBounds,
    visualExportBoundsEqual,
} from '@/lib/visual-export/visual-export-geometry';
import './visual-export-stage.css';

const STAGE_FLOW_PROPS = {
    nodesDraggable: false,
    nodesConnectable: false,
    elementsSelectable: false,
    nodesFocusable: false,
    edgesFocusable: false,
    deleteKeyCode: [] as string[],
    panOnDrag: false,
    panOnScroll: false,
    zoomOnScroll: false,
    zoomOnPinch: false,
    zoomOnDoubleClick: false,
    preventScrolling: true,
    fitView: false,
    proOptions: { hideAttribution: true },
} as const;

export interface VisualExportStageGeometry {
    readonly layout: VisualExportCaptureLayout | null;
    readonly outputWidth: number;
    readonly outputHeight: number;
    readonly hasVisibleContent: boolean;
    readonly presentationScale: number;
}

export interface VisualExportStageHandle {
    readonly captureAndDownload: (params: {
        format: VisualExportFormat;
        scale: number;
        includePatternBG: boolean;
        transparent: boolean;
        diagramName: string;
    }) => Promise<void>;
}

export interface VisualExportStageProps {
    readonly diagram: Diagram;
    readonly filterExpression: FilterGroup | null;
    readonly rejectMissingReferences: boolean;
    readonly showViews: boolean;
    readonly showAreas: boolean;
    readonly showNotes: boolean;
    readonly extent: VisualExportExtent;
    readonly viewportSnapshot: VisualExportEditorViewportSnapshot | null;
    readonly format: VisualExportFormat;
    readonly scale: number;
    readonly presentationBoxWidth: number;
    readonly presentationBoxHeight: number;
    readonly includePatternBG: boolean;
    readonly transparent: boolean;
    readonly onGeometryChange: (geometry: VisualExportStageGeometry) => void;
    readonly onReadyChange: (ready: boolean) => void;
}

const VisualExportStageFlow = forwardRef<
    VisualExportStageHandle,
    VisualExportStageProps
>(function VisualExportStageFlow(props, ref) {
    const { effectiveTheme } = useTheme();
    const updateNodeInternals = useUpdateNodeInternals();
    const nodesInitialized = useNodesInitialized();
    const { setViewport } = useReactFlow();
    const rootRef = useRef<HTMLDivElement>(null);
    const onReadyChangeRef = useRef(props.onReadyChange);
    const onGeometryChangeRef = useRef(props.onGeometryChange);
    onReadyChangeRef.current = props.onReadyChange;
    onGeometryChangeRef.current = props.onGeometryChange;

    const flowElements = useMemo(
        () =>
            buildVisualExportFlowElements({
                diagram: props.diagram,
                filterExpression: props.filterExpression,
                showViews: props.showViews,
                showAreas: props.showAreas,
                showNotes: props.showNotes,
                rejectMissingReferences: props.rejectMissingReferences,
            }),
        [
            props.diagram,
            props.filterExpression,
            props.showViews,
            props.showAreas,
            props.showNotes,
            props.rejectMissingReferences,
        ]
    );

    const [nodes, setNodes, onNodesChange] = useNodesState<DiagramFlowNodeType>(
        flowElements.nodes
    );
    const [edges, setEdges, onEdgesChange] = useEdgesState<DiagramFlowEdgeType>(
        flowElements.edges
    );
    const [edgeBounds, setEdgeBounds] = useState<VisualExportBounds | null>(
        null
    );
    const [edgeMeasureComplete, setEdgeMeasureComplete] = useState(false);

    useEffect(() => {
        setNodes(flowElements.nodes);
        setEdges(flowElements.edges);
        setEdgeBounds(null);
        setEdgeMeasureComplete(false);
    }, [flowElements.edges, flowElements.nodes, setEdges, setNodes]);

    useEffect(() => {
        const tableIds = flowElements.nodes
            .filter((node) => node.type === 'table' && !node.hidden)
            .map((node) => node.id);

        if (tableIds.length > 0) {
            updateNodeInternals(tableIds);
        }
    }, [flowElements.nodes, updateNodeInternals]);

    const background = useMemo(
        () =>
            resolveVisualExportBackground({
                format: props.format,
                theme: effectiveTheme,
                transparent: props.transparent,
                includePatternBG: props.includePatternBG,
            }),
        [
            effectiveTheme,
            props.format,
            props.includePatternBG,
            props.transparent,
        ]
    );

    const nodesMeasured =
        nodesInitialized && areVisualExportNodesMeasured(nodes);
    const visibleNodeIds = useMemo(
        () =>
            new Set(
                nodes.filter((node) => !node.hidden).map((node) => node.id)
            ),
        [nodes]
    );
    const visibleEdgeCount = edges.filter(
        (edge) =>
            !edge.hidden &&
            visibleNodeIds.has(edge.source) &&
            visibleNodeIds.has(edge.target)
    ).length;

    useLayoutEffect(() => {
        if (props.extent !== 'diagram') {
            setEdgeMeasureComplete(true);
            return;
        }

        if (!nodesMeasured) {
            setEdgeMeasureComplete(false);
            return;
        }

        const rootElement = rootRef.current;

        if (!rootElement) {
            setEdgeMeasureComplete(false);
            return;
        }

        if (visibleEdgeCount === 0) {
            setEdgeBounds((current) => (current === null ? current : null));
            setEdgeMeasureComplete(true);
            return;
        }

        const nextBounds = measureVisualExportEdgeBounds(rootElement);
        const pathCount = rootElement.querySelectorAll(
            '.react-flow__edge-path'
        ).length;

        if (pathCount === 0) {
            setEdgeMeasureComplete(false);
            return;
        }

        setEdgeBounds((current) =>
            visualExportBoundsEqual(current, nextBounds) ? current : nextBounds
        );
        setEdgeMeasureComplete(true);
    }, [nodes, edges, nodesMeasured, props.extent, visibleEdgeCount]);

    const layout = useMemo(
        () =>
            computeVisualExportLayout({
                extent: props.extent,
                captureNodes: nodes,
                viewportSnapshot: props.viewportSnapshot,
                edgeBounds,
                requireMeasuredNodes: props.extent === 'diagram',
            }),
        [edgeBounds, nodes, props.extent, props.viewportSnapshot]
    );

    useEffect(() => {
        if (!layout) {
            return;
        }

        const viewport = visualExportViewportFromCaptureTransform(layout);
        setViewport(viewport, { duration: 0 });
    }, [layout, setViewport]);

    const geometryReady =
        flowElements.hasVisibleDiagramNode &&
        layout !== null &&
        nodesInitialized &&
        (props.extent === 'viewport' || (nodesMeasured && edgeMeasureComplete));

    const presentationScale = useMemo(() => {
        if (!layout || props.presentationBoxWidth <= 0) {
            return 1;
        }

        const scale = Math.min(
            props.presentationBoxWidth / layout.width,
            props.presentationBoxHeight / layout.height,
            1
        );

        return Number.isFinite(scale) && scale > 0 ? scale : 1;
    }, [layout, props.presentationBoxHeight, props.presentationBoxWidth]);

    const outputDimensions = useMemo(() => {
        if (!layout) {
            return { width: 0, height: 0 };
        }

        return getVisualExportOutputDimensions(
            layout.width,
            layout.height,
            props.format,
            props.scale
        );
    }, [layout, props.format, props.scale]);

    useEffect(() => {
        onReadyChangeRef.current(geometryReady);
    }, [geometryReady]);

    useEffect(() => {
        onGeometryChangeRef.current({
            layout,
            outputWidth: outputDimensions.width,
            outputHeight: outputDimensions.height,
            hasVisibleContent: flowElements.hasVisibleDiagramNode,
            presentationScale,
        });
    }, [
        flowElements.hasVisibleDiagramNode,
        layout,
        outputDimensions.height,
        outputDimensions.width,
        presentationScale,
    ]);

    const buildCaptureParams = useCallback(
        (
            format: VisualExportFormat,
            scale: number,
            includePatternBG: boolean,
            transparent: boolean
        ): VisualExportCaptureParams => {
            const rootElement = rootRef.current;

            if (!rootElement || !layout) {
                throw new VisualExportError('canvas_unavailable');
            }

            const viewportElement = rootElement.querySelector(
                '.react-flow__viewport'
            ) as HTMLElement | null;

            if (!viewportElement) {
                throw new VisualExportError('canvas_unavailable');
            }

            const patternZoom =
                props.extent === 'diagram'
                    ? 1
                    : (props.viewportSnapshot?.zoom ?? 1);
            const patternX =
                props.extent === 'diagram'
                    ? 0
                    : (props.viewportSnapshot?.x ?? 0);
            const patternY =
                props.extent === 'diagram'
                    ? 0
                    : (props.viewportSnapshot?.y ?? 0);

            return {
                rootElement,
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
            };
        },
        [effectiveTheme, layout, props.extent, props.viewportSnapshot]
    );

    useImperativeHandle(
        ref,
        () => ({
            captureAndDownload: async ({
                format,
                scale,
                includePatternBG,
                transparent,
                diagramName,
            }) => {
                if (
                    !geometryReady ||
                    !layout ||
                    !flowElements.hasVisibleDiagramNode
                ) {
                    throw new VisualExportError('empty_diagram');
                }

                if (format !== 'svg') {
                    const raster = getVisualExportOutputDimensions(
                        layout.width,
                        layout.height,
                        format,
                        scale
                    );

                    if (isUnsafeRasterDimension(raster.width, raster.height)) {
                        throw new VisualExportError('raster_too_large');
                    }
                }

                await new Promise<void>((resolve) => {
                    requestAnimationFrame(() => {
                        requestAnimationFrame(() => {
                            resolve();
                        });
                    });
                });

                const captureParams = buildCaptureParams(
                    format,
                    scale,
                    includePatternBG,
                    transparent
                );
                const blob = await captureVisualExportToBlob(captureParams);
                downloadBlob(
                    blob,
                    buildVisualExportFilename(diagramName, format)
                );
            },
        }),
        [
            buildCaptureParams,
            flowElements.hasVisibleDiagramNode,
            geometryReady,
            layout,
        ]
    );

    const measuringWidth = Math.max(props.presentationBoxWidth, 1);
    const measuringHeight = Math.max(props.presentationBoxHeight, 1);
    const stageWidth = layout
        ? layout.width * presentationScale
        : measuringWidth;
    const stageHeight = layout
        ? layout.height * presentationScale
        : measuringHeight;
    const flowWidth = layout?.width ?? measuringWidth;
    const flowHeight = layout?.height ?? measuringHeight;
    const opaqueBackground =
        getVisualExportBackgroundColor(
            props.format === 'svg' ? 'png' : props.format,
            effectiveTheme,
            false
        ) ?? '#141414';

    if (!flowElements.hasVisibleDiagramNode && !layout) {
        return (
            <div
                ref={rootRef}
                className="size-full"
                data-testid="visual-export-stage-root"
            />
        );
    }

    return (
        <div
            ref={rootRef}
            className={cn(
                'visual-export-stage relative overflow-hidden',
                background.transparent
                    ? 'visual-export-stage--transparent visual-export-stage--checkerboard'
                    : 'visual-export-stage--opaque'
            )}
            style={{
                width: stageWidth,
                height: stageHeight,
                ['--visual-export-opaque-bg' as string]: opaqueBackground,
            }}
            data-testid="visual-export-stage-root"
            data-transparent={background.transparent ? 'true' : 'false'}
            data-pattern={background.includePattern ? 'true' : 'false'}
        >
            <div
                className="absolute left-0 top-0 origin-top-left"
                style={{
                    width: flowWidth,
                    height: flowHeight,
                    transform: `scale(${presentationScale})`,
                }}
            >
                <ReactFlow
                    {...STAGE_FLOW_PROPS}
                    id="visual-export-stage"
                    colorMode={effectiveTheme}
                    className="size-full bg-transparent"
                    style={{ width: flowWidth, height: flowHeight }}
                    minZoom={1}
                    maxZoom={1}
                    nodes={nodes}
                    edges={edges}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    nodeTypes={diagramFlowNodeTypes}
                    edgeTypes={diagramFlowEdgeTypes}
                    onlyRenderVisibleElements={false}
                    defaultEdgeOptions={{
                        animated: false,
                        type: 'relationship-edge',
                    }}
                    data-testid="visual-export-stage-canvas"
                >
                    {background.includePattern ? (
                        <Background
                            variant={BackgroundVariant.Dots}
                            gap={16}
                            size={1}
                        />
                    ) : null}
                    <MarkerDefinitions
                        className="absolute left-0 top-0 z-0 size-0"
                        visualExportMarkers
                    />
                </ReactFlow>
            </div>
        </div>
    );
});

export const VisualExportStage = forwardRef<
    VisualExportStageHandle,
    VisualExportStageProps
>(function VisualExportStage(props, ref) {
    return (
        <ReactFlowProvider>
            <VisualExportPreviewProviders diagram={props.diagram}>
                <VisualExportStageFlow ref={ref} {...props} />
            </VisualExportPreviewProviders>
        </ReactFlowProvider>
    );
});
