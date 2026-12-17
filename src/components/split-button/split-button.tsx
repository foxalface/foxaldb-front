import React, { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Button, type ButtonProps } from '@/components/button/button';
import { buttonVariants } from '@/components/button/button-variants';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/dropdown-menu/dropdown-menu';
import { cn } from '@/lib/utils';

export interface SplitButtonMenuItem {
    label: string;
    onSelect: () => void;
    disabled?: boolean;
}

export interface SplitButtonProps {
    primaryLabel: string;
    onPrimaryClick: () => void;
    menuItems: SplitButtonMenuItem[];
    menuAriaLabel: string;
    disabled?: boolean;
    primaryDisabled?: boolean;
    variant?: ButtonProps['variant'];
    size?: ButtonProps['size'];
    className?: string;
    onMenuOpenChange?: (open: boolean) => void;
}

export const SplitButton: React.FC<SplitButtonProps> = ({
    primaryLabel,
    onPrimaryClick,
    menuItems,
    menuAriaLabel,
    disabled = false,
    primaryDisabled = false,
    variant = 'default',
    size = 'default',
    className,
    onMenuOpenChange,
}) => {
    const rootRef = useRef<HTMLDivElement>(null);
    const chevronColumnRef = useRef<HTMLDivElement>(null);
    const [menuOpen, setMenuOpen] = useState(false);
    const [menuSide, setMenuSide] = useState<'top' | 'bottom'>('bottom');
    const [menuWidth, setMenuWidth] = useState<number | undefined>();
    const [chevronColumnWidth, setChevronColumnWidth] = useState(0);

    const handleOpenChange = useCallback(
        (open: boolean) => {
            setMenuOpen(open);
            onMenuOpenChange?.(open);

            if (open && rootRef.current) {
                setMenuWidth(rootRef.current.offsetWidth);
            }
        },
        [onMenuOpenChange]
    );

    const contentRef = useCallback((node: HTMLDivElement | null) => {
        if (!node) {
            return;
        }

        const side = node.getAttribute('data-side');

        if (side === 'top' || side === 'bottom') {
            setMenuSide(side);
        }
    }, []);

    const measureWidths = useCallback(() => {
        if (rootRef.current) {
            setMenuWidth(rootRef.current.offsetWidth);
        }

        if (chevronColumnRef.current) {
            setChevronColumnWidth(chevronColumnRef.current.offsetWidth);
        }
    }, []);

    useLayoutEffect(() => {
        measureWidths();
    }, [measureWidths, primaryLabel, menuOpen, size]);

    const sharedButtonClass = cn(
        buttonVariants({ variant, size }),
        'rounded-none shadow-none focus-visible:z-10'
    );

    const connectBottom = menuOpen && menuSide === 'bottom';
    const connectTop = menuOpen && menuSide === 'top';

    const separatorClass =
        variant === 'default'
            ? 'bg-primary-foreground/25'
            : variant === 'secondary'
              ? 'bg-foreground/10'
              : 'bg-border';

    return (
        <DropdownMenu open={menuOpen} onOpenChange={handleOpenChange}>
            <div
                ref={rootRef}
                className={cn(
                    'inline-flex items-stretch overflow-hidden rounded-md shadow',
                    connectBottom && 'rounded-b-none',
                    connectTop && 'rounded-t-none',
                    disabled && 'pointer-events-none opacity-50',
                    className
                )}
            >
                <Button
                    type="button"
                    variant={variant}
                    size={size}
                    disabled={disabled || primaryDisabled}
                    className={cn(
                        sharedButtonClass,
                        'min-w-0 flex-1 rounded-l-md rounded-r-none',
                        connectBottom && 'rounded-bl-none',
                        connectTop && 'rounded-tl-none'
                    )}
                    onClick={onPrimaryClick}
                >
                    {primaryLabel}
                </Button>
                <div
                    ref={chevronColumnRef}
                    className="flex shrink-0 items-stretch"
                >
                    <div
                        className={cn('w-px self-stretch', separatorClass)}
                        aria-hidden
                    />
                    <DropdownMenuTrigger asChild>
                        <Button
                            type="button"
                            variant={variant}
                            size={size}
                            disabled={disabled}
                            className={cn(
                                sharedButtonClass,
                                'rounded-l-none rounded-r-md px-2',
                                connectBottom && 'rounded-br-none',
                                connectTop && 'rounded-tr-none'
                            )}
                            aria-label={menuAriaLabel}
                            aria-expanded={menuOpen}
                            aria-haspopup="menu"
                        >
                            <ChevronDown
                                className={cn(
                                    'size-4 transition-transform duration-200',
                                    menuOpen && 'rotate-180'
                                )}
                                aria-hidden
                            />
                        </Button>
                    </DropdownMenuTrigger>
                </div>
            </div>
            <DropdownMenuContent
                ref={contentRef}
                align="end"
                sideOffset={0}
                style={menuWidth ? { width: menuWidth } : undefined}
                className={cn(
                    'p-0',
                    connectBottom && 'rounded-t-none border-t-0 shadow-none',
                    connectTop && 'rounded-b-none border-b-0 shadow-none',
                    !menuOpen && 'shadow-md'
                )}
                onCloseAutoFocus={(event) => {
                    event.preventDefault();
                }}
            >
                {menuItems.map((item) => (
                    <DropdownMenuItem
                        key={item.label}
                        disabled={disabled || item.disabled === true}
                        className="justify-center rounded-none py-2 text-center"
                        style={
                            chevronColumnWidth > 0
                                ? { paddingRight: chevronColumnWidth }
                                : undefined
                        }
                        onSelect={(event) => {
                            event.preventDefault();
                            item.onSelect();
                            handleOpenChange(false);
                        }}
                    >
                        {item.label}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
};
