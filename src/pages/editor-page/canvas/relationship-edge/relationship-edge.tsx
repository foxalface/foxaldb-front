import React, { useCallback, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import type { Edge, EdgeProps } from '@xyflow/react';
import {
    getSmoothStepPath,
    Position,
    useReactFlow,
    useViewport,
} from '@xyflow/react';
import type { MergePreviewEdgeDecoration } from '../diagram-flow-elements';
import type { DBRelationship, Cardinality } from '@/lib/domain/db-relationship';
import { RIGHT_HANDLE_ID_PREFIX } from '../table-node/table-node-field';
import { useChartDB } from '@/hooks/use-chartdb';
import { cn } from '@/lib/utils';
import { getCardinalityMarkerId } from '../canvas-utils';
import {
    scopeFlowMarkerId,
    useFlowMarkerIdPrefix,
} from '../flow-marker-id-scope';
import { useDiff } from '@/context/diff-context/use-diff';
import { useLocalConfig } from '@/hooks/use-local-config';
import { useCanvas } from '@/hooks/use-canvas';
import { EditRelationshipPopover } from './edit-relationship-popover';
import { EllipsisIcon } from 'lucide-react';
import {
    getMergePreviewEdgeClasses,
    getMergePreviewRelationshipOverlayClasses,
    MERGE_PREVIEW_EDGE_DIM_CLASS,
} from '@/lib/schema-merge/preview/merge-preview-visual';
import { computeMergePreviewIndicatorPosition } from '@/lib/schema-merge/preview/merge-preview-relationship-indicator-lanes';
import type { MergePreviewEdgeHoverFlags } from '../diagram-flow-elements';
import { MergePreviewChangeIndicator } from '../merge-preview-change-indicator';
import { resolveRelationshipPreviewHover } from '@/dialogs/merge-wizard/merge-preview-decoration-maps';
import { useMergePreviewHighlight } from '@/dialogs/merge-wizard/use-merge-preview-highlight';

const MERGE_PREVIEW_INDICATOR_SIZE = 20;
/** Full hit-stroke width in screen pixels, kept stable when the preview is zoomed out. */
const MERGE_PREVIEW_RELATIONSHIP_HIT_PX = 16;

export type RelationshipEdgeType = Edge<
    {
        relationship: DBRelationship;
        highlighted?: boolean;
        /** Non-persisted merge preview metadata (M10.3 styling). */
        mergePreview?: MergePreviewEdgeDecoration;
        mergePreviewHover?: MergePreviewEdgeHoverFlags;
    },
    'relationship-edge'
>;

export const RelationshipEdge: React.FC<EdgeProps<RelationshipEdgeType>> =
    React.memo(
        ({
            id,
            sourceX,
            sourceY,
            targetX,
            targetY,
            source,
            target,
            selected,
            data,
        }) => {
            const { getInternalNode, getEdge } = useReactFlow();
            const { zoom } = useViewport();
            const { checkIfRelationshipRemoved, checkIfNewRelationship } =
                useDiff();
            const { showCardinality } = useLocalConfig();

            const {
                relationships,
                updateRelationship,
                removeRelationship,
                readonly,
            } = useChartDB();
            const {
                editRelationshipPopover,
                openRelationshipPopover,
                closeRelationshipPopover,
                visualExportCaptureActive,
            } = useCanvas();
            const flowMarkerIdPrefix = useFlowMarkerIdPrefix();

            // TODO(M17.4): Remote relationship selection rendering is deferred.
            // Edge foreignObject/ref composition caused React Flow ref churn and
            // Maximum update depth exceeded. Transport/reducer still track
            // relationship selections; reintroduce rendering in a dedicated pass.

            const relationship = data?.relationship;

            const isPopoverOpen = useMemo(
                () =>
                    !visualExportCaptureActive &&
                    editRelationshipPopover?.relationshipId === id,
                [editRelationshipPopover, id, visualExportCaptureActive]
            );

            const handleEdgeClick = useCallback(
                (e: React.MouseEvent) => {
                    if (readonly) {
                        return;
                    }

                    if (e.detail === 2) {
                        // Double click - open popover
                        openRelationshipPopover({
                            relationshipId: id,
                            position: { x: e.clientX, y: e.clientY },
                        });
                    }
                    // Single click just selects the edge, doesn't open popover
                },
                [openRelationshipPopover, id, readonly]
            );

            const handleContextMenu = useCallback(
                (e: React.MouseEvent) => {
                    if (readonly) {
                        return;
                    }

                    e.preventDefault();
                    e.stopPropagation();
                    openRelationshipPopover({
                        relationshipId: id,
                        position: { x: e.clientX, y: e.clientY },
                    });
                },
                [id, openRelationshipPopover, readonly]
            );

            const handleIndicatorClick = useCallback(
                (e: React.MouseEvent) => {
                    if (readonly) {
                        return;
                    }

                    e.stopPropagation();
                    openRelationshipPopover({
                        relationshipId: id,
                        position: { x: e.clientX, y: e.clientY },
                    });
                },
                [id, openRelationshipPopover, readonly]
            );

            const handleSwitchTables = useCallback(async () => {
                if (!relationship) return;

                const sameCardinality =
                    relationship.sourceCardinality ===
                    relationship.targetCardinality;

                if (sameCardinality) {
                    // Equal cardinalities: swap everything (tables, fields, schemas, cardinalities)
                    await updateRelationship(
                        id,
                        {
                            sourceSchema: relationship.targetSchema,
                            targetSchema: relationship.sourceSchema,
                            sourceTableId: relationship.targetTableId,
                            targetTableId: relationship.sourceTableId,
                            sourceFieldId: relationship.targetFieldId,
                            targetFieldId: relationship.sourceFieldId,
                            sourceCardinality: relationship.targetCardinality,
                            targetCardinality: relationship.sourceCardinality,
                        },
                        { updateHistory: true }
                    );
                } else if (relationship.sourceCardinality === 'many') {
                    // many:one → one:many (swap cardinalities so "many" moves to target)
                    await updateRelationship(
                        id,
                        {
                            sourceCardinality: 'one',
                            targetCardinality: 'many',
                        },
                        { updateHistory: true }
                    );
                } else {
                    // one:many → swap tables/fields/schemas (keeps one:many with different tables)
                    await updateRelationship(
                        id,
                        {
                            sourceSchema: relationship.targetSchema,
                            targetSchema: relationship.sourceSchema,
                            sourceTableId: relationship.targetTableId,
                            targetTableId: relationship.sourceTableId,
                            sourceFieldId: relationship.targetFieldId,
                            targetFieldId: relationship.sourceFieldId,
                        },
                        { updateHistory: true }
                    );
                }

                closeRelationshipPopover();
            }, [
                id,
                relationship,
                updateRelationship,
                closeRelationshipPopover,
            ]);

            const handleCardinalityChange = useCallback(
                async (
                    newSourceCardinality: Cardinality,
                    newTargetCardinality: Cardinality
                ) => {
                    if (!relationship) return;

                    // Ensure "many" is always on target side when cardinalities differ
                    // If trying to set many:one (N:1), swap tables and set one:many
                    if (
                        newSourceCardinality === 'many' &&
                        newTargetCardinality === 'one'
                    ) {
                        await updateRelationship(
                            id,
                            {
                                // Swap tables/fields/schemas
                                sourceSchema: relationship.targetSchema,
                                targetSchema: relationship.sourceSchema,
                                sourceTableId: relationship.targetTableId,
                                targetTableId: relationship.sourceTableId,
                                sourceFieldId: relationship.targetFieldId,
                                targetFieldId: relationship.sourceFieldId,
                                // Set one:many (many on target)
                                sourceCardinality: 'one',
                                targetCardinality: 'many',
                            },
                            { updateHistory: true }
                        );
                    } else {
                        await updateRelationship(
                            id,
                            {
                                sourceCardinality: newSourceCardinality,
                                targetCardinality: newTargetCardinality,
                            },
                            { updateHistory: true }
                        );
                    }
                    closeRelationshipPopover();
                },
                [id, relationship, updateRelationship, closeRelationshipPopover]
            );

            const handleDelete = useCallback(() => {
                removeRelationship(id, { updateHistory: true });
                closeRelationshipPopover();
            }, [id, removeRelationship, closeRelationshipPopover]);

            const edgeNumber = useMemo(() => {
                let index = 0;
                for (const rel of relationships) {
                    if (
                        (rel.targetTableId === target &&
                            rel.sourceTableId === source) ||
                        (rel.targetTableId === source &&
                            rel.sourceTableId === target)
                    ) {
                        if (rel.id === id) return index;
                        index++;
                    }
                }
                return -1;
            }, [relationships, id, source, target]);

            const sourceNode = useMemo(
                () => getInternalNode(source),
                [getInternalNode, source]
            );
            const targetNode = useMemo(
                () => getInternalNode(target),
                [getInternalNode, target]
            );
            const edge = useMemo(() => getEdge(id), [getEdge, id]);

            const sourceHandle: 'left' | 'right' = useMemo(
                () =>
                    edge?.sourceHandle?.startsWith?.(RIGHT_HANDLE_ID_PREFIX)
                        ? 'right'
                        : 'left',
                [edge?.sourceHandle]
            );

            const sourceWidth = sourceNode?.measured.width ?? 0;
            const sourceLeftX =
                sourceHandle === 'left'
                    ? sourceX + 3
                    : sourceX - sourceWidth - 10;
            const sourceRightX =
                sourceHandle === 'left' ? sourceX + sourceWidth + 9 : sourceX;

            const targetWidth = targetNode?.measured.width ?? 0;
            const targetLeftX = targetX - 1;
            const targetRightX = targetX + targetWidth + 10;

            const { sourceSide, targetSide } = useMemo(() => {
                const distances = {
                    leftToLeft: Math.abs(sourceLeftX - targetLeftX),
                    leftToRight: Math.abs(sourceLeftX - targetRightX),
                    rightToLeft: Math.abs(sourceRightX - targetLeftX),
                    rightToRight: Math.abs(sourceRightX - targetRightX),
                };

                const minDistance = Math.min(
                    distances.leftToLeft,
                    distances.leftToRight,
                    distances.rightToLeft,
                    distances.rightToRight
                );

                const minDistanceKey = Object.keys(distances).find(
                    (key) =>
                        distances[key as keyof typeof distances] === minDistance
                ) as keyof typeof distances;

                switch (minDistanceKey) {
                    case 'leftToRight':
                        return { sourceSide: 'left', targetSide: 'right' };
                    case 'rightToLeft':
                        return { sourceSide: 'right', targetSide: 'left' };
                    case 'rightToRight':
                        return { sourceSide: 'right', targetSide: 'right' };
                    default:
                        return { sourceSide: 'left', targetSide: 'left' };
                }
            }, [sourceLeftX, sourceRightX, targetLeftX, targetRightX]);

            const edgePath = useMemo(() => {
                // Round values to prevent tiny changes from triggering recalculation
                const roundedSourceX = Math.round(
                    sourceSide === 'left' ? sourceLeftX : sourceRightX
                );
                const roundedTargetX = Math.round(
                    targetSide === 'left' ? targetLeftX : targetRightX
                );
                const roundedSourceY = Math.round(sourceY);
                const roundedTargetY = Math.round(targetY);

                const [path] = getSmoothStepPath({
                    sourceX: roundedSourceX,
                    sourceY: roundedSourceY,
                    targetX: roundedTargetX,
                    targetY: roundedTargetY,
                    borderRadius: 14,
                    sourcePosition:
                        sourceSide === 'left' ? Position.Left : Position.Right,
                    targetPosition:
                        targetSide === 'left' ? Position.Left : Position.Right,
                    offset: (edgeNumber + 1 + (showCardinality ? 1.5 : 0)) * 14,
                });
                return path;
            }, [
                sourceLeftX,
                sourceRightX,
                targetLeftX,
                targetRightX,
                sourceY,
                targetY,
                sourceSide,
                targetSide,
                edgeNumber,
                showCardinality,
            ]);

            const mergePreviewChange = data?.mergePreview?.change;
            const previewHitStrokeWidth =
                MERGE_PREVIEW_RELATIONSHIP_HIT_PX /
                (Number.isFinite(zoom) && zoom > 0 ? zoom : 1);
            const mergePreviewOperationId = data?.mergePreview?.operationId;
            const mergePreviewIndicatorLane =
                data?.mergePreview?.indicatorLane ?? 0;
            const mergePreviewHighlight = useMergePreviewHighlight();
            const mergePreviewHover =
                data?.mergePreviewHover ??
                resolveRelationshipPreviewHover(
                    relationship?.id ?? '',
                    mergePreviewHighlight?.highlightTarget
                );

            useEffect(() => {
                if (!mergePreviewChange) {
                    return;
                }

                const path = document.getElementById(id);
                const edge = path?.closest('.react-flow__edge');
                if (!(edge instanceof HTMLElement)) {
                    return;
                }

                edge.style.zIndex = mergePreviewHover?.foreground ? '1' : '0';
            }, [id, mergePreviewChange, mergePreviewHover?.foreground]);

            const bindPreviewHighlight = useCallback(() => {
                if (readonly && mergePreviewOperationId) {
                    mergePreviewHighlight?.onHighlightOperation(
                        mergePreviewOperationId
                    );
                }
            }, [mergePreviewHighlight, mergePreviewOperationId, readonly]);

            const clearPreviewHighlight = useCallback(
                (event: React.MouseEvent) => {
                    const next = event.relatedTarget;
                    const edgeRoot =
                        event.currentTarget.closest('.react-flow__edge');
                    const stayedInside =
                        next instanceof Element &&
                        Boolean(edgeRoot?.contains(next));
                    if (stayedInside) {
                        return;
                    }

                    mergePreviewHighlight?.onClearHighlight(
                        mergePreviewOperationId
                    );
                },
                [mergePreviewHighlight, mergePreviewOperationId]
            );

            const mergePreviewPointer =
                mergePreviewChange === 'add' || mergePreviewChange === 'delete';

            const sourceMarker = useMemo(
                () =>
                    scopeFlowMarkerId(
                        flowMarkerIdPrefix,
                        getCardinalityMarkerId({
                            cardinality:
                                relationship?.sourceCardinality ?? 'one',
                            selected: mergePreviewChange
                                ? false
                                : (selected ?? false),
                            side: sourceSide as 'left' | 'right',
                            mergePreviewChange,
                        })
                    ),
                [
                    flowMarkerIdPrefix,
                    relationship?.sourceCardinality,
                    mergePreviewChange,
                    selected,
                    sourceSide,
                ]
            );
            const targetMarker = useMemo(
                () =>
                    scopeFlowMarkerId(
                        flowMarkerIdPrefix,
                        getCardinalityMarkerId({
                            cardinality:
                                relationship?.targetCardinality ?? 'one',
                            selected: mergePreviewChange
                                ? false
                                : (selected ?? false),
                            side: targetSide as 'left' | 'right',
                            mergePreviewChange,
                        })
                    ),
                [
                    flowMarkerIdPrefix,
                    relationship?.targetCardinality,
                    mergePreviewChange,
                    selected,
                    targetSide,
                ]
            );

            const mergePreviewOverlayClasses = useMemo(
                () =>
                    getMergePreviewRelationshipOverlayClasses(
                        mergePreviewChange,
                        mergePreviewHover?.foreground === true
                    ),
                [mergePreviewChange, mergePreviewHover?.foreground]
            );

            const isDiffNewRelationship = useMemo(
                () =>
                    relationship?.id
                        ? checkIfNewRelationship({
                              relationshipId: relationship.id,
                          })
                        : false,
                [checkIfNewRelationship, relationship?.id]
            );

            const isDiffRelationshipRemoved = useMemo(
                () =>
                    relationship?.id
                        ? checkIfRelationshipRemoved({
                              relationshipId: relationship.id,
                          })
                        : false,
                [checkIfRelationshipRemoved, relationship?.id]
            );

            const mergePreviewEdgeStyle = useMemo(
                () =>
                    getMergePreviewEdgeClasses(
                        mergePreviewChange,
                        selected ?? false
                    ),
                [mergePreviewChange, selected]
            );

            // Calculate the midpoint of the edge for the indicator
            const edgeMidpoint = useMemo(() => {
                const sourceXPos =
                    sourceSide === 'left' ? sourceLeftX : sourceRightX;
                const targetXPos =
                    targetSide === 'left' ? targetLeftX : targetRightX;
                return {
                    x: (sourceXPos + targetXPos) / 2,
                    y: (sourceY + targetY) / 2,
                };
            }, [
                sourceSide,
                targetSide,
                sourceLeftX,
                sourceRightX,
                targetLeftX,
                targetRightX,
                sourceY,
                targetY,
            ]);

            const indicatorPosition = useMemo(() => {
                const sourceXPos =
                    sourceSide === 'left' ? sourceLeftX : sourceRightX;
                const targetXPos =
                    targetSide === 'left' ? targetLeftX : targetRightX;

                return computeMergePreviewIndicatorPosition({
                    edgeMidpoint,
                    sourceAnchor: { x: sourceXPos, y: sourceY },
                    targetAnchor: { x: targetXPos, y: targetY },
                    sourceX,
                    sourceY,
                    targetX,
                    targetY,
                    indicatorLane: mergePreviewIndicatorLane,
                });
            }, [
                edgeMidpoint,
                mergePreviewIndicatorLane,
                sourceLeftX,
                sourceRightX,
                targetLeftX,
                targetRightX,
                sourceSide,
                targetSide,
                sourceX,
                sourceY,
                targetX,
                targetY,
            ]);

            return (
                <>
                    <path
                        id={id}
                        d={edgePath}
                        markerStart={`url(#${sourceMarker})`}
                        markerEnd={`url(#${targetMarker})`}
                        fill="none"
                        data-merge-change={mergePreviewChange ?? undefined}
                        data-merge-preview-operation-id={
                            mergePreviewOperationId ?? undefined
                        }
                        data-merge-preview-foreground={
                            mergePreviewHover?.foreground ? 'true' : undefined
                        }
                        data-merge-cardinality-source-marker={sourceMarker}
                        data-merge-cardinality-target-marker={targetMarker}
                        strokeDasharray={
                            mergePreviewEdgeStyle.dashed ? '8 6' : undefined
                        }
                        style={{
                            strokeOpacity: mergePreviewEdgeStyle.opacity,
                            pointerEvents: mergePreviewChange
                                ? 'stroke'
                                : undefined,
                        }}
                        className={cn([
                            'react-flow__edge-path',
                            mergePreviewPointer ? 'cursor-pointer' : '',
                            mergePreviewChange
                                ? mergePreviewEdgeStyle.stroke
                                : `!stroke-2 ${selected ? '!stroke-pink-600' : '!stroke-slate-400'}`,
                            mergePreviewHover?.dimmed
                                ? MERGE_PREVIEW_EDGE_DIM_CLASS
                                : '',
                            {
                                '!stroke-green-500 !stroke-[3px]':
                                    !mergePreviewChange &&
                                    isDiffNewRelationship,
                                '!stroke-red-500 !stroke-[3px]':
                                    !mergePreviewChange &&
                                    isDiffRelationshipRemoved,
                            },
                        ])}
                        onClick={handleEdgeClick}
                        onContextMenu={handleContextMenu}
                        onMouseEnter={bindPreviewHighlight}
                        onMouseLeave={clearPreviewHighlight}
                    />
                    <path
                        d={edgePath}
                        fill="none"
                        stroke="transparent"
                        strokeWidth={
                            mergePreviewChange ? previewHitStrokeWidth : 20
                        }
                        className={cn(
                            'react-flow__edge-interaction',
                            mergePreviewPointer ? 'cursor-pointer' : ''
                        )}
                        data-merge-preview-operation-id={
                            mergePreviewOperationId ?? undefined
                        }
                        style={{
                            pointerEvents: mergePreviewChange
                                ? 'stroke'
                                : undefined,
                        }}
                        onClick={handleEdgeClick}
                        onContextMenu={handleContextMenu}
                        onMouseEnter={bindPreviewHighlight}
                        onMouseLeave={clearPreviewHighlight}
                    />
                    {mergePreviewChange && !selected ? (
                        <foreignObject
                            width={MERGE_PREVIEW_INDICATOR_SIZE}
                            height={MERGE_PREVIEW_INDICATOR_SIZE}
                            x={indicatorPosition.x}
                            y={indicatorPosition.y}
                            className={cn(
                                'overflow-visible',
                                mergePreviewHover?.foreground
                                    ? 'merge-preview-rel-foreground'
                                    : '',
                                mergePreviewHover?.dimmed
                                    ? MERGE_PREVIEW_EDGE_DIM_CLASS
                                    : ''
                            )}
                            style={{
                                pointerEvents: readonly ? 'all' : 'none',
                            }}
                            data-merge-indicator-lane={
                                mergePreviewIndicatorLane
                            }
                            data-merge-preview-operation-id={
                                mergePreviewOperationId
                            }
                        >
                            <div
                                className={cn(
                                    'flex size-full items-center justify-center',
                                    mergePreviewPointer ? 'cursor-pointer' : ''
                                )}
                                onMouseEnter={bindPreviewHighlight}
                                onMouseLeave={clearPreviewHighlight}
                            >
                                <MergePreviewChangeIndicator
                                    change={mergePreviewChange}
                                    variant="bubble"
                                    showTooltip={false}
                                    className={
                                        mergePreviewOverlayClasses.indicatorClassName
                                    }
                                />
                            </div>
                        </foreignObject>
                    ) : null}
                    {selected && !readonly && (
                        <foreignObject
                            width={24}
                            height={24}
                            x={edgeMidpoint.x - 12}
                            y={edgeMidpoint.y - 12}
                            className="overflow-visible"
                            style={{ pointerEvents: 'all' }}
                        >
                            <button
                                onClick={handleIndicatorClick}
                                className="relative flex size-6 items-center justify-center rounded-full border-2 border-pink-600 bg-background shadow-lg transition-all hover:scale-110 hover:bg-pink-50"
                                title="Edit relationship"
                                style={{ zIndex: 10 }}
                            >
                                <EllipsisIcon className="size-4 text-pink-600" />
                            </button>
                        </foreignObject>
                    )}
                    {relationship &&
                        isPopoverOpen &&
                        editRelationshipPopover?.position &&
                        createPortal(
                            <EditRelationshipPopover
                                anchorPosition={
                                    editRelationshipPopover.position
                                }
                                relationshipId={id}
                                sourceCardinality={
                                    relationship.sourceCardinality ?? 'one'
                                }
                                targetCardinality={
                                    relationship.targetCardinality ?? 'one'
                                }
                                onCardinalityChange={handleCardinalityChange}
                                onSwitch={handleSwitchTables}
                                onDelete={handleDelete}
                            />,
                            document.body
                        )}
                </>
                // <BaseEdge
                //     id={id}
                //     path={edgePath}
                //     markerStart="url(#cardinality_one)"
                //     markerEnd="url(#cardinality_one)"
                //     className={`!stroke-2 ${selected ? '!stroke-slate-500' : '!stroke-slate-300'}`}
                // />
            );
        }
    );

RelationshipEdge.displayName = 'RelationshipEdge';
