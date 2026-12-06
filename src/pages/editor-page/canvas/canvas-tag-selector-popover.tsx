import React from 'react';
import { Tags } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/popover/popover';
import { TagSelector } from '@/components/tag-selector/tag-selector';
import type { TagTargetType } from '@/lib/domain/diagram-tag';
import { CanvasNodeIconButton } from '@/pages/editor-page/canvas/canvas-node-icon-button';
import { TableFieldToggle } from '@/pages/editor-page/canvas/table-node/table-edit-mode/table-field-toggle';
import { useCanvasTagSelectorTarget } from '@/pages/editor-page/canvas/canvas-tag-selector-state';
import { useChartDB } from '@/hooks/use-chartdb';
import { cn } from '@/lib/utils';

export type CanvasTagSelectorPopoverTargetType = Extract<
    TagTargetType,
    'table' | 'field'
>;

export interface CanvasTagSelectorPopoverProps {
    targetType: CanvasTagSelectorPopoverTargetType;
    targetId: string;
    variant?: 'header' | 'field-row';
    className?: string;
}

const stopFlow = (event: React.SyntheticEvent) => {
    event.stopPropagation();
};

export const CanvasTagSelectorPopover: React.FC<CanvasTagSelectorPopoverProps> =
    React.memo(({ targetType, targetId, variant = 'header', className }) => {
        const { t } = useTranslation();
        const { readonly } = useChartDB();
        const { open, setOpen } = useCanvasTagSelectorTarget(
            targetType,
            targetId
        );

        const headerTrigger = (
            <CanvasNodeIconButton
                type="button"
                aria-label={t('tags.assign')}
                aria-pressed={open}
                className={cn(
                    open &&
                        'bg-primary-foreground text-slate-700 dark:bg-slate-800 dark:text-slate-200',
                    className
                )}
                onMouseDown={stopFlow}
                onPointerDown={stopFlow}
            >
                <Tags className="size-3.5" />
            </CanvasNodeIconButton>
        );

        return (
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger
                    asChild
                    onClick={stopFlow}
                    onPointerDown={stopFlow}
                >
                    {variant === 'field-row' ? (
                        <TableFieldToggle
                            pressed={open}
                            onMouseDown={stopFlow}
                            onPointerDown={stopFlow}
                            aria-label={t('tags.assign')}
                        >
                            <Tags className="h-3.5" />
                        </TableFieldToggle>
                    ) : (
                        headerTrigger
                    )}
                </PopoverTrigger>
                <PopoverContent
                    side="right"
                    align="start"
                    collisionPadding={12}
                    // eslint-disable-next-line tailwindcss/no-custom-classname
                    className="nodrag nowheel nopan w-auto p-0"
                    onClick={stopFlow}
                    onPointerDown={stopFlow}
                    onMouseDown={stopFlow}
                    onWheel={(event) => event.stopPropagation()}
                    onOpenAutoFocus={(event) => event.preventDefault()}
                >
                    {open ? (
                        <TagSelector
                            targetType={targetType}
                            targetId={targetId}
                            disabled={readonly}
                            onDismiss={() => setOpen(false)}
                        />
                    ) : null}
                </PopoverContent>
            </Popover>
        );
    });

CanvasTagSelectorPopover.displayName = 'CanvasTagSelectorPopover';
