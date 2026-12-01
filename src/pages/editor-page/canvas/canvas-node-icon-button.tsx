import React from 'react';
import type { ButtonProps } from '@/components/button/button';
import { Button } from '@/components/button/button';
import { cn } from '@/lib/utils';

/** Ghost icon control for contextual actions on diagram nodes (tables, fields, edit overlay). */
export const CANVAS_NODE_ICON_BUTTON_CLASS =
    'size-6 p-0 text-slate-500 hover:bg-primary-foreground hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200';

/** Base layout for hover/focus-only action clusters on diagram nodes. */
export const CANVAS_NODE_ACTION_CLUSTER_CLASS = 'hidden shrink-0 flex-row';

/** Reveal action cluster on row hover or keyboard focus within. */
export const CANVAS_NODE_ACTION_CLUSTER_REVEAL_CLASS =
    'group-focus-within:flex group-hover:flex';

export const CanvasNodeIconButton = React.forwardRef<
    HTMLButtonElement,
    ButtonProps
>(({ className, variant = 'ghost', ...props }, ref) => {
    return (
        <Button
            ref={ref}
            variant={variant}
            className={cn(CANVAS_NODE_ICON_BUTTON_CLASS, className)}
            {...props}
        />
    );
});

CanvasNodeIconButton.displayName = 'CanvasNodeIconButton';
