import React, {
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
} from 'react';
import { useTranslation } from 'react-i18next';
import type { Diagram } from '@/lib/domain/diagram';
import type { FilterGroup } from '@/lib/domain/filter-expression';
import {
    getVisualExportOutputDimensions,
    type VisualExportExtent,
    type VisualExportFormat,
} from '@/lib/visual-export/visual-export-options';
import type { VisualExportEditorViewportSnapshot } from '@/lib/visual-export/visual-export-viewport-snapshot';
import {
    VisualExportStage,
    type VisualExportStageGeometry,
    type VisualExportStageHandle,
} from './visual-export-stage';
import { Skeleton } from '@/components/skeleton/skeleton';

export interface VisualExportPreviewPanelProps {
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
    readonly transparentPreview: boolean;
    readonly includePatternBG: boolean;
    readonly transparent: boolean;
    readonly exportBlocked: boolean;
    readonly blockedMessage: string | null;
    readonly stageRef: React.Ref<VisualExportStageHandle>;
    readonly onReadyChange: (ready: boolean) => void;
}

export const VisualExportPreviewPanel: React.FC<
    VisualExportPreviewPanelProps
> = ({
    diagram,
    filterExpression,
    rejectMissingReferences,
    showViews,
    showAreas,
    showNotes,
    extent,
    viewportSnapshot,
    format,
    scale,
    transparentPreview,
    includePatternBG,
    transparent,
    exportBlocked,
    blockedMessage,
    stageRef,
    onReadyChange,
}) => {
    const { t } = useTranslation();
    const containerRef = useRef<HTMLDivElement>(null);
    const [boxSize, setBoxSize] = useState({ width: 320, height: 240 });
    const [geometry, setGeometry] = useState<VisualExportStageGeometry | null>(
        null
    );
    const [stageReady, setStageReady] = useState(false);

    useEffect(() => {
        const element = containerRef.current;

        if (!element) {
            return;
        }

        const observer = new ResizeObserver((entries) => {
            const entry = entries[0];

            if (!entry) {
                return;
            }

            setBoxSize({
                width: entry.contentRect.width,
                height: entry.contentRect.height,
            });
        });

        observer.observe(element);
        return () => {
            observer.disconnect();
        };
    }, []);

    const handleGeometryChange = useCallback(
        (next: VisualExportStageGeometry) => {
            setGeometry(next);
        },
        []
    );

    const handleStageReady = useCallback(
        (ready: boolean) => {
            setStageReady(ready);
            onReadyChange(ready);
        },
        [onReadyChange]
    );

    const dimensionsLabel = useMemo(() => {
        if (!geometry?.layout) {
            return null;
        }

        const output = getVisualExportOutputDimensions(
            geometry.layout.width,
            geometry.layout.height,
            format,
            scale
        );

        const translationKey =
            format === 'svg'
                ? 'export_wizard.visual.preview.dimensions_svg'
                : 'export_wizard.visual.preview.dimensions_raster';

        return t(translationKey, {
            width: output.width,
            height: output.height,
        });
    }, [format, geometry, scale, t]);

    const showEmpty =
        exportBlocked || (geometry !== null && !geometry.hasVisibleContent);

    return (
        <div
            className="flex min-h-0 min-w-0 flex-col gap-2"
            data-testid="visual-export-preview-panel"
        >
            <div className="flex items-center justify-between gap-2 text-sm">
                <span className="font-medium">
                    {t('export_wizard.visual.preview.title')}
                </span>
                {dimensionsLabel ? (
                    <span className="tabular-nums text-muted-foreground">
                        {dimensionsLabel}
                    </span>
                ) : null}
            </div>

            <div
                ref={containerRef}
                className="relative flex min-h-48 flex-1 items-center justify-center overflow-hidden rounded-md border bg-muted/30"
                data-transparent-preview={
                    transparentPreview && format === 'png' ? 'true' : 'false'
                }
            >
                {showEmpty ? (
                    <p className="max-w-sm px-4 text-center text-sm text-muted-foreground">
                        {blockedMessage ??
                            t('export_wizard.visual.preview.empty')}
                    </p>
                ) : (
                    <>
                        {!stageReady ? (
                            <Skeleton className="absolute inset-4 rounded-md" />
                        ) : null}
                        <VisualExportStage
                            ref={stageRef}
                            diagram={diagram}
                            filterExpression={filterExpression}
                            rejectMissingReferences={rejectMissingReferences}
                            showViews={showViews}
                            showAreas={showAreas}
                            showNotes={showNotes}
                            extent={extent}
                            viewportSnapshot={viewportSnapshot}
                            format={format}
                            scale={scale}
                            presentationBoxWidth={boxSize.width}
                            presentationBoxHeight={boxSize.height}
                            includePatternBG={includePatternBG}
                            transparent={transparent}
                            onGeometryChange={handleGeometryChange}
                            onReadyChange={handleStageReady}
                        />
                    </>
                )}
            </div>
        </div>
    );
};
