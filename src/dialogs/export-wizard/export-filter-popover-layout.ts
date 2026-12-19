import { cn } from '@/lib/utils';

/** Max height ~400px, constrained by Radix popover available height. */
export const exportFilterPopoverContentClassName = (level: 'menu' | 'sub') =>
    cn(
        'flex flex-col overflow-hidden p-0',
        level === 'menu'
            ? 'w-[min(100vw-2rem,16rem)] max-w-[calc(var(--radix-popover-content-available-width)-0.5rem)]'
            : 'h-[min(25rem,calc(var(--radix-popover-content-available-height)-0.5rem))] w-[min(100vw-2rem,25rem)] max-h-[min(25rem,calc(var(--radix-popover-content-available-height)-0.5rem))] max-w-[calc(var(--radix-popover-content-available-width)-0.5rem)]'
    );

export const exportFilterPopoverSubpanelClassName =
    'flex h-full min-h-0 flex-col gap-2 p-2';

/** `h-0` gives the flex item a definite size so the viewport can shrink below its content. */
export const exportFilterPopoverScrollAreaClassName = 'h-0 min-h-0 flex-1';

/** Overrides Radix inline `overflow-y: hidden` until the viewport is actually shorter than its content. */
export const exportFilterPopoverViewportClassName =
    '!overflow-y-auto overscroll-y-contain';

/** ScrollArea vertical bar uses w-2.5; reserve track width plus 4px separation from row borders. */
export const exportFilterPopoverViewportContentClassName =
    '[&>div]:pr-[calc(0.625rem+0.25rem)]';

/** Custom query builder: fill viewport height so the root empty state can center below the toolbar. */
export const exportFilterPopoverCustomBuilderViewportContentClassName =
    '[&>div]:flex [&>div]:min-h-full [&>div]:flex-col';
