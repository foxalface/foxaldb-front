import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/button/button';
import { dialogHeaderActionClassName } from '@/components/dialog/dialog';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/popover/popover';
import { ScrollArea } from '@/components/scroll-area/scroll-area';
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from '@/components/tooltip/tooltip';
import type { ExportCheckOmissionPresentation } from '@/lib/domain/check-analysis/export-check-omission-presentation';
import { cn } from '@/lib/utils';
import type { ExportCheckAnalysisFallbackCause } from './export-check-analysis-session';
import {
    buildCheckOmissionTooltipLines,
    checkOmissionPopoverTitle,
    checkOmissionTriggerAriaLabel,
} from './export-check-omission-copy';
import { ExportCheckOmissionDetailsList } from './export-check-omission-details-list';
import {
    exportFilterPopoverContentClassName,
    exportFilterPopoverScrollAreaClassName,
    exportFilterPopoverSubpanelClassName,
    exportFilterPopoverViewportClassName,
    exportFilterPopoverViewportContentClassName,
} from './export-filter-popover-layout';

export interface ExportCheckOmissionWarningProps {
    readonly presentation: ExportCheckOmissionPresentation;
    readonly fallbackCause: ExportCheckAnalysisFallbackCause | null;
    readonly presentationKey: string;
}

const OMISSION_POPOVER_CLASS =
    'flex h-[min(25rem,calc(var(--radix-popover-content-available-height)-0.5rem))] w-[min(100vw-2rem,27.5rem)] max-h-[min(25rem,calc(var(--radix-popover-content-available-height)-0.5rem))] max-w-[calc(var(--radix-popover-content-available-width)-0.5rem)] flex-col overflow-hidden p-0';

type PointerAwareTriggerProps = React.ComponentPropsWithoutRef<'button'> & {
    readonly tooltipOpen: boolean;
    readonly popoverOpen: boolean;
    readonly pointerHandlers: {
        readonly onMouseEnter: () => void;
        readonly onMouseLeave: () => void;
        readonly onFocusCapture: (event: React.FocusEvent<HTMLElement>) => void;
        readonly onBlurCapture: () => void;
        readonly onPointerDownCapture: (event: React.PointerEvent) => void;
    };
};

const composeHandler = <E,>(
    ours: ((event: E) => void) | undefined,
    theirs: ((event: E) => void) | undefined
) => {
    if (!ours) {
        return theirs;
    }

    if (!theirs) {
        return ours;
    }

    return (event: E) => {
        ours(event);
        theirs(event);
    };
};

const ExportCheckOmissionTrigger = React.forwardRef<
    HTMLButtonElement,
    PointerAwareTriggerProps
>(({ tooltipOpen, popoverOpen, pointerHandlers, className, ...props }, ref) => {
    const merged = {
        ...props,
        'data-tooltip-open': tooltipOpen && !popoverOpen ? 'true' : 'false',
        onMouseEnter: composeHandler(
            pointerHandlers.onMouseEnter,
            props.onMouseEnter
        ),
        onMouseLeave: composeHandler(
            pointerHandlers.onMouseLeave,
            props.onMouseLeave
        ),
        onFocusCapture: composeHandler(
            pointerHandlers.onFocusCapture,
            props.onFocusCapture
        ),
        onBlurCapture: composeHandler(
            pointerHandlers.onBlurCapture,
            props.onBlurCapture
        ),
        onPointerDownCapture: composeHandler(
            pointerHandlers.onPointerDownCapture,
            props.onPointerDownCapture
        ),
    };

    return (
        <button
            ref={ref}
            type="button"
            className={cn(
                dialogHeaderActionClassName,
                'text-amber-600 hover:text-amber-700 dark:text-amber-500 dark:hover:text-amber-400',
                className
            )}
            data-testid="export-check-omission-trigger"
            {...merged}
        />
    );
});

ExportCheckOmissionTrigger.displayName = 'ExportCheckOmissionTrigger';

export const ExportCheckOmissionWarning: React.FC<
    ExportCheckOmissionWarningProps
> = ({ presentation, fallbackCause, presentationKey }) => {
    const { t } = useTranslation();
    const [open, setOpen] = useState(false);
    const [tooltipOpen, setTooltipOpen] = useState(false);
    const [suppressTooltip, setSuppressTooltip] = useState(false);

    const tooltip = useMemo(
        () => buildCheckOmissionTooltipLines(t, presentation, fallbackCause),
        [fallbackCause, presentation, t]
    );

    useEffect(() => {
        setOpen(false);
        setTooltipOpen(false);
        setSuppressTooltip(false);
    }, [presentationKey]);

    useEffect(() => {
        if (!open) {
            setSuppressTooltip(true);
        }

        setTooltipOpen(false);
    }, [open]);

    const handleTooltipOpenChange = useCallback(
        (nextOpen: boolean) => {
            if (!nextOpen || open || suppressTooltip) {
                return;
            }

            setTooltipOpen(true);
        },
        [open, suppressTooltip]
    );

    const triggerPointerHandlers = {
        onMouseEnter: () => {
            if (!open && !suppressTooltip) {
                setTooltipOpen(true);
            }
        },
        onMouseLeave: () => {
            setTooltipOpen(false);
        },
        onFocusCapture: (event: React.FocusEvent<HTMLElement>) => {
            const focused = event.target;

            if (!(focused instanceof HTMLElement)) {
                return;
            }

            if (
                !open &&
                !suppressTooltip &&
                focused.matches(':focus-visible')
            ) {
                setTooltipOpen(true);
            }
        },
        onBlurCapture: () => {
            setTooltipOpen(false);
        },
        onPointerDownCapture: (event: React.PointerEvent) => {
            event.preventDefault();
            setSuppressTooltip(false);
        },
    };

    const ariaLabel = checkOmissionTriggerAriaLabel(t, presentation.totalCount);

    return (
        <TooltipProvider delayDuration={0}>
            <Popover open={open} onOpenChange={setOpen} modal={false}>
                <Tooltip
                    open={tooltipOpen}
                    onOpenChange={handleTooltipOpenChange}
                >
                    <PopoverTrigger asChild>
                        <TooltipTrigger asChild>
                            <ExportCheckOmissionTrigger
                                tooltipOpen={tooltipOpen}
                                popoverOpen={open}
                                pointerHandlers={triggerPointerHandlers}
                                aria-label={ariaLabel}
                            >
                                <AlertTriangle
                                    className="size-4 shrink-0"
                                    aria-hidden
                                />
                            </ExportCheckOmissionTrigger>
                        </TooltipTrigger>
                    </PopoverTrigger>
                    <TooltipContent
                        side="top"
                        sideOffset={8}
                        className="max-w-xs"
                        data-testid="export-check-omission-tooltip"
                    >
                        <div className="flex flex-col gap-1">
                            <p className="text-sm font-medium">
                                {tooltip.title}
                            </p>
                            {tooltip.lines.map((line) => (
                                <p
                                    key={line}
                                    className="text-xs text-muted-foreground"
                                >
                                    {line}
                                </p>
                            ))}
                            <p className="text-xs text-muted-foreground">
                                {t(
                                    'export_wizard.check_omission.tooltip.show_details'
                                )}
                            </p>
                        </div>
                    </TooltipContent>
                </Tooltip>
                <PopoverContent
                    align="end"
                    side="top"
                    sideOffset={8}
                    collisionPadding={12}
                    className={cn(
                        exportFilterPopoverContentClassName('sub'),
                        OMISSION_POPOVER_CLASS
                    )}
                    onOpenAutoFocus={(event) => event.preventDefault()}
                    onWheel={(event) => {
                        event.stopPropagation();
                    }}
                    onTouchMove={(event) => {
                        event.stopPropagation();
                    }}
                    data-testid="export-check-omission-popover"
                >
                    <div className={exportFilterPopoverSubpanelClassName}>
                        <div className="flex shrink-0 items-center justify-between gap-2 px-1">
                            <p className="text-sm font-medium">
                                {checkOmissionPopoverTitle(
                                    t,
                                    presentation.totalCount
                                )}
                            </p>
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="size-8 shrink-0"
                                aria-label={t(
                                    'export_wizard.check_omission.popover.close_aria'
                                )}
                                data-testid="export-check-omission-popover-close"
                                onClick={() => setOpen(false)}
                            >
                                <X className="size-4" />
                            </Button>
                        </div>
                        <ScrollArea
                            className={exportFilterPopoverScrollAreaClassName}
                            viewportClassName={`${exportFilterPopoverViewportClassName} ${exportFilterPopoverViewportContentClassName}`}
                        >
                            {open ? (
                                <ExportCheckOmissionDetailsList
                                    details={presentation.details}
                                />
                            ) : null}
                        </ScrollArea>
                    </div>
                </PopoverContent>
            </Popover>
        </TooltipProvider>
    );
};
