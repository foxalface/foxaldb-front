import React from 'react';
import { CheckIcon } from '@radix-ui/react-icons';
import { cn } from '@/lib/utils';

export interface TagChipProps {
    label: string;
    checked: boolean;
    disabled?: boolean;
    onCheckedChange?: (checked: boolean) => void;
    className?: string;
}

const clipPolygon = (points: readonly string[]): string =>
    `polygon(${points.join(', ')})`;

/**
 * One price-tag silhouette, painted twice on the same 32px box.
 * The outer path is the outline; the inner path is the fill, inset by 1px
 * along the edge normals. Tip depth and the right-corner radius stay in px,
 * so label length only stretches the horizontal run between them.
 * Right corners approximate rounded-md (6px) with concentric 22.5° steps.
 */
const TAG_CHIP_OUTLINE_CLIP = clipPolygon([
    '0 50%',
    '9.6px 3.2px',
    '10.9px 1.8px',
    '12.4px 0.8px',
    '14.1px 0.2px',
    '16px 0',
    'calc(100% - 6px) 0',
    'calc(100% - 3.704px) 0.457px',
    'calc(100% - 1.757px) 1.757px',
    'calc(100% - 0.457px) 3.704px',
    '100% 6px',
    '100% calc(100% - 6px)',
    'calc(100% - 0.457px) calc(100% - 3.704px)',
    'calc(100% - 1.757px) calc(100% - 1.757px)',
    'calc(100% - 3.704px) calc(100% - 0.457px)',
    'calc(100% - 6px) 100%',
    '16px 100%',
    '14.1px calc(100% - 0.2px)',
    '12.4px calc(100% - 0.8px)',
    '10.9px calc(100% - 1.8px)',
    '9.6px calc(100% - 3.2px)',
]);

const TAG_CHIP_FILL_CLIP = clipPolygon([
    '1.25px 50%',
    '10.4px 3.8px',
    '11.55px 2.56px',
    '12.85px 1.69px',
    '14.32px 1.18px',
    '16px 1px',
    'calc(100% - 6px) 1px',
    'calc(100% - 4.087px) 1.381px',
    'calc(100% - 2.464px) 2.464px',
    'calc(100% - 1.381px) 4.087px',
    'calc(100% - 1px) 6px',
    'calc(100% - 1px) calc(100% - 6px)',
    'calc(100% - 1.381px) calc(100% - 4.087px)',
    'calc(100% - 2.464px) calc(100% - 2.464px)',
    'calc(100% - 4.087px) calc(100% - 1.381px)',
    'calc(100% - 6px) calc(100% - 1px)',
    '16px calc(100% - 1px)',
    '14.32px calc(100% - 1.18px)',
    '12.85px calc(100% - 1.69px)',
    '11.55px calc(100% - 2.56px)',
    '10.4px calc(100% - 3.8px)',
]);

export const TagChip: React.FC<TagChipProps> = ({
    label,
    checked,
    disabled = false,
    onCheckedChange,
    className,
}) => {
    const toggle = () => {
        if (disabled) {
            return;
        }

        onCheckedChange?.(!checked);
    };

    return (
        <button
            type="button"
            role="checkbox"
            aria-checked={checked}
            aria-label={label}
            title={label}
            disabled={disabled}
            className={cn(
                'relative inline-flex h-8 max-w-full shrink-0 cursor-pointer items-center rounded-md text-left text-sm font-normal',
                '[--tag-chip-surface:hsl(var(--background))] [--tag-chip-fg:hsl(var(--foreground))]',
                'hover:[--tag-chip-surface:hsl(var(--accent))] hover:[--tag-chip-fg:hsl(var(--accent-foreground))]',
                'aria-checked:[--tag-chip-surface:hsl(var(--secondary))] aria-checked:[--tag-chip-fg:hsl(var(--secondary-foreground))]',
                'aria-checked:hover:[--tag-chip-surface:hsl(var(--secondary)/0.8)] aria-checked:hover:[--tag-chip-fg:hsl(var(--secondary-foreground))]',
                'text-[var(--tag-chip-fg)]',
                'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-1',
                'disabled:cursor-not-allowed disabled:opacity-50',
                className
            )}
            onClick={(event) => {
                event.stopPropagation();
                toggle();
            }}
            onKeyDown={(event) => {
                event.stopPropagation();

                if (event.key === ' ') {
                    event.preventDefault();
                    toggle();
                }

                if (event.key === 'Enter') {
                    event.preventDefault();
                    toggle();
                }
            }}
        >
            <span
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-border"
                style={{ clipPath: TAG_CHIP_OUTLINE_CLIP }}
            />
            <span
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[var(--tag-chip-surface)]"
                style={{ clipPath: TAG_CHIP_FILL_CLIP }}
            />
            <span className="relative flex h-8 min-w-0 max-w-full items-center gap-1.5 px-2.5">
                <span
                    aria-hidden
                    className={cn(
                        'flex size-4 shrink-0 items-center justify-center rounded-full border border-primary',
                        checked && 'bg-primary text-primary-foreground'
                    )}
                >
                    {checked ? <CheckIcon className="size-4" /> : null}
                </span>
                <span className="min-w-0 truncate">{label}</span>
            </span>
        </button>
    );
};
