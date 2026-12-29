import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { dialogHeaderActionClassName } from '@/components/dialog/dialog';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/popover/popover';
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from '@/components/tooltip/tooltip';
import { cn } from '@/lib/utils';

const explanationClassName =
    'w-[min(20rem,calc(100vw-2rem))] max-w-[min(20rem,calc(100vw-2rem))]';

const LaravelLegacyWarningCopy: React.FC<{
    readonly title: string;
    readonly description: string;
}> = ({ title, description }) => (
    <div className="flex flex-col gap-1">
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
    </div>
);

export const LaravelLegacyWarning: React.FC = () => {
    const { t } = useTranslation();
    const title = t('export_wizard.laravel.options_step.legacy_warning_title');
    const description = t(
        'export_wizard.laravel.options_step.legacy_warning_description'
    );
    const [open, setOpen] = useState(false);
    const [tooltipOpen, setTooltipOpen] = useState(false);
    const [keyboardTooltipOpen, setKeyboardTooltipOpen] = useState(false);
    const [
        suppressTooltipUntilPointerLeave,
        setSuppressTooltipUntilPointerLeave,
    ] = useState(false);
    const popoverWasOpenRef = useRef(false);
    const pointerFocusRef = useRef(false);

    useEffect(() => {
        if (!open && popoverWasOpenRef.current) {
            setSuppressTooltipUntilPointerLeave(true);
        }

        popoverWasOpenRef.current = open;
        setTooltipOpen(false);
        setKeyboardTooltipOpen(false);
    }, [open]);

    const handleTooltipOpenChange = useCallback(
        (nextOpen: boolean) => {
            if (!nextOpen || open || suppressTooltipUntilPointerLeave) {
                setTooltipOpen(false);
                return;
            }

            setTooltipOpen(true);
        },
        [open, suppressTooltipUntilPointerLeave]
    );

    const tooltipVisible =
        !open &&
        (keyboardTooltipOpen ||
            (tooltipOpen && !suppressTooltipUntilPointerLeave));

    const dismissExplanation = useCallback(() => {
        setOpen(false);
        setTooltipOpen(false);
        setKeyboardTooltipOpen(false);
    }, []);

    return (
        <TooltipProvider delayDuration={0}>
            <Popover open={open} onOpenChange={setOpen} modal={false}>
                <Tooltip
                    open={tooltipVisible}
                    onOpenChange={handleTooltipOpenChange}
                >
                    <TooltipTrigger asChild>
                        <PopoverTrigger asChild>
                            <button
                                type="button"
                                className={cn(
                                    dialogHeaderActionClassName,
                                    'text-amber-600 opacity-100 hover:bg-amber-500/10 hover:text-amber-700 hover:opacity-100 dark:text-amber-400 dark:hover:text-amber-300'
                                )}
                                aria-label={`${title}. ${description}`}
                                data-testid="laravel-legacy-warning-trigger"
                                onPointerEnter={() => {
                                    if (
                                        !open &&
                                        !suppressTooltipUntilPointerLeave
                                    ) {
                                        setTooltipOpen(true);
                                    }
                                }}
                                onPointerLeave={() => {
                                    setSuppressTooltipUntilPointerLeave(false);
                                    setTooltipOpen(false);
                                }}
                                onPointerDown={(event) => {
                                    pointerFocusRef.current = true;
                                    event.stopPropagation();
                                }}
                                onMouseDown={(event) => {
                                    event.preventDefault();
                                }}
                                onFocus={(event) => {
                                    const fromPointer = pointerFocusRef.current;
                                    pointerFocusRef.current = false;
                                    if (
                                        !open &&
                                        !fromPointer &&
                                        event.currentTarget.matches(
                                            ':focus-visible'
                                        )
                                    ) {
                                        setKeyboardTooltipOpen(true);
                                    }
                                }}
                                onBlur={() => {
                                    setKeyboardTooltipOpen(false);
                                    setTooltipOpen(false);
                                }}
                                onClick={(event) => {
                                    event.stopPropagation();
                                }}
                                onKeyDown={(event) => {
                                    if (
                                        event.key === 'Escape' &&
                                        (open || tooltipVisible)
                                    ) {
                                        event.preventDefault();
                                        event.stopPropagation();
                                        dismissExplanation();
                                    }
                                }}
                            >
                                <AlertTriangle
                                    className="size-4 shrink-0"
                                    aria-hidden
                                />
                            </button>
                        </PopoverTrigger>
                    </TooltipTrigger>
                    <TooltipContent
                        side="top"
                        sideOffset={8}
                        collisionPadding={12}
                        className={explanationClassName}
                        data-testid="laravel-legacy-warning-tooltip"
                    >
                        <LaravelLegacyWarningCopy
                            title={title}
                            description={description}
                        />
                    </TooltipContent>
                </Tooltip>
                <PopoverContent
                    align="end"
                    side="top"
                    sideOffset={8}
                    collisionPadding={12}
                    className={cn('p-3', explanationClassName)}
                    onOpenAutoFocus={(event) => event.preventDefault()}
                    onEscapeKeyDown={(event) => {
                        event.stopPropagation();
                    }}
                    data-testid="laravel-legacy-warning-popover"
                >
                    <LaravelLegacyWarningCopy
                        title={title}
                        description={description}
                    />
                </PopoverContent>
            </Popover>
        </TooltipProvider>
    );
};
