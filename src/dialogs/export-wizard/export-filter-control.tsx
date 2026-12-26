import React, {
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
} from 'react';
import { Check, ChevronLeft, ChevronRight, ListFilter } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/button/button';
import { dialogHeaderActionClassName } from '@/components/dialog/dialog';
import { FilterQueryBuilder } from '@/components/filter-query-builder/filter-query-builder';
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
import type { Area } from '@/lib/domain/area';
import type { EditorSchemaOption } from '@/lib/domain/editor-filter-eligibility';
import type { DiagramTag } from '@/lib/domain/diagram-tag';
import type { DiagramSavedFilter } from '@/lib/domain/diagram-saved-filter';
import {
    hasActiveFilter,
    type FilterGroup,
} from '@/lib/domain/filter-expression';
import type { FilterNormalizationScope } from '@/lib/domain/filter-expression';
import { cn } from '@/lib/utils';
import { ExportSavedFilterPicker } from './export-saved-filter-picker';
import type { ExportFilterSelection } from './export-filter-selection';
import {
    exportFilterPopoverContentClassName,
    exportFilterPopoverScrollAreaClassName,
    exportFilterPopoverSubpanelClassName,
    exportFilterPopoverViewportClassName,
    exportFilterPopoverCustomBuilderViewportContentClassName,
    exportFilterPopoverViewportContentClassName,
} from './export-filter-popover-layout';

type PopoverLevel = 'menu' | 'custom' | 'saved';

export type ExportFilterTriggerVariant = 'code_preview' | 'dialog_header';

export interface ExportFilterControlProps {
    readonly variant: ExportFilterTriggerVariant;
    readonly committed: ExportFilterSelection;
    readonly customDraft: FilterGroup;
    readonly tags: readonly DiagramTag[];
    readonly areas: readonly Area[];
    readonly schemas: readonly EditorSchemaOption[];
    readonly savedFilters: readonly DiagramSavedFilter[];
    readonly scope: FilterNormalizationScope;
    readonly filterActive: boolean;
    readonly currentDisabled: boolean;
    readonly savedDisabled: boolean;
    readonly canUseCustomDraft: boolean;
    readonly blockMessage?: string | null;
    readonly onEnsureCustomDraft: () => void;
    readonly onCustomDraftChange: (expression: FilterGroup) => void;
    readonly onApplySelection: (selection: ExportFilterSelection) => void;
    readonly onApplyCustomDraft: () => void;
    readonly onPopoverOpenChange?: (open: boolean) => void;
}

const MenuRow: React.FC<{
    readonly label: string;
    readonly selected: boolean;
    readonly disabled?: boolean;
    readonly showChevron?: boolean;
    readonly testId: string;
    readonly onSelect: () => void;
}> = ({ label, selected, disabled, showChevron, testId, onSelect }) => (
    <button
        type="button"
        disabled={disabled}
        className={cn(
            'flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-left text-sm outline-none',
            'hover:bg-accent focus:bg-accent disabled:pointer-events-none disabled:opacity-50'
        )}
        data-testid={testId}
        onClick={onSelect}
    >
        <span className="flex w-3.5 shrink-0 justify-center">
            {selected ? <Check className="size-3.5" aria-hidden /> : null}
        </span>
        <span className="min-w-0 flex-1">{label}</span>
        {showChevron ? (
            <ChevronRight className="size-4 shrink-0 opacity-60" aria-hidden />
        ) : (
            <span className="size-4 shrink-0" aria-hidden />
        )}
    </button>
);

const SubpanelHeader: React.FC<{
    readonly title: string;
    readonly onBack: () => void;
    readonly backLabel: string;
}> = ({ title, onBack, backLabel }) => (
    <div className="flex shrink-0 items-center gap-1">
        <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-8 shrink-0"
            aria-label={backLabel}
            data-testid="export-filter-back"
            onClick={onBack}
        >
            <ChevronLeft className="size-4" />
        </Button>
        <p className="text-sm font-medium">{title}</p>
    </div>
);

export const ExportFilterControl: React.FC<ExportFilterControlProps> = ({
    variant,
    committed,
    customDraft,
    tags,
    areas,
    schemas,
    savedFilters,
    scope,
    filterActive,
    currentDisabled,
    savedDisabled,
    canUseCustomDraft,
    blockMessage,
    onEnsureCustomDraft,
    onCustomDraftChange,
    onApplySelection,
    onApplyCustomDraft,
    onPopoverOpenChange,
}) => {
    const { t } = useTranslation();
    const [open, setOpen] = useState(false);
    const [level, setLevel] = useState<PopoverLevel>('menu');
    const [tooltipOpen, setTooltipOpen] = useState(false);
    const [
        suppressTooltipUntilPointerLeave,
        setSuppressTooltipUntilPointerLeave,
    ] = useState(false);
    const popoverWasOpenRef = useRef(false);
    const pointerFocusRef = useRef(false);
    const [keyboardTooltipOpen, setKeyboardTooltipOpen] = useState(false);

    useEffect(() => {
        if (!open) {
            setLevel('menu');
            if (popoverWasOpenRef.current) {
                setSuppressTooltipUntilPointerLeave(true);
            }
        }

        popoverWasOpenRef.current = open;
        setTooltipOpen(false);
        setKeyboardTooltipOpen(false);
        onPopoverOpenChange?.(open);
    }, [onPopoverOpenChange, open]);

    const handleTooltipOpenChange = useCallback(
        (nextOpen: boolean) => {
            if (!nextOpen || suppressTooltipUntilPointerLeave) {
                setTooltipOpen(false);
                return;
            }

            setTooltipOpen(true);
        },
        [suppressTooltipUntilPointerLeave]
    );

    const tooltipLabel = useMemo(() => {
        if (!filterActive) {
            return t('export_wizard.filter.trigger.none');
        }

        switch (committed.kind) {
            case 'current':
                return t('export_wizard.filter.trigger.current');
            case 'custom':
                return t('export_wizard.filter.trigger.custom');
            case 'saved': {
                const saved = savedFilters.find(
                    (filter) => filter.id === committed.savedFilterId
                );
                return saved
                    ? t('export_wizard.filter.trigger.saved', {
                          name: saved.name,
                      })
                    : t('export_wizard.filter.trigger.saved_missing');
            }
            default:
                return t('export_wizard.filter.trigger.none');
        }
    }, [committed, filterActive, savedFilters, t]);

    const handleOpenCustom = useCallback(() => {
        onEnsureCustomDraft();
        setLevel('custom');
    }, [onEnsureCustomDraft]);

    const handleOpenSaved = useCallback(() => {
        setLevel('saved');
    }, []);

    const selectedSavedId =
        committed.kind === 'saved' ? committed.savedFilterId : null;

    const popoverLevel = level === 'menu' ? 'menu' : 'sub';

    const triggerPointerHandlers = {
        onPointerEnter: () => {
            if (!open && !suppressTooltipUntilPointerLeave) {
                setTooltipOpen(true);
            }
        },
        onPointerLeave: () => {
            setSuppressTooltipUntilPointerLeave(false);
            setTooltipOpen(false);
        },
        onPointerDown: () => {
            pointerFocusRef.current = true;
        },
        onFocus: (event: React.FocusEvent<HTMLElement>) => {
            const fromPointer = pointerFocusRef.current;
            pointerFocusRef.current = false;
            if (
                !open &&
                !fromPointer &&
                event.currentTarget.matches(':focus-visible')
            ) {
                setKeyboardTooltipOpen(true);
            }
        },
        onBlur: () => {
            setKeyboardTooltipOpen(false);
            setTooltipOpen(false);
        },
        onMouseDown: (event: React.MouseEvent) => {
            event.preventDefault();
        },
    };

    const trigger =
        variant === 'dialog_header' ? (
            <button
                type="button"
                className={cn(
                    dialogHeaderActionClassName,
                    filterActive &&
                        'text-primary opacity-100 hover:text-primary hover:opacity-100'
                )}
                aria-label={tooltipLabel}
                data-testid="export-filter-trigger"
                {...triggerPointerHandlers}
            >
                <ListFilter
                    className={cn('size-4', filterActive && 'text-primary')}
                    aria-hidden
                />
            </button>
        ) : (
            <Button
                type="button"
                variant="outline"
                className={cn(
                    'h-fit p-1.5',
                    filterActive && 'text-primary hover:text-primary'
                )}
                aria-label={tooltipLabel}
                data-testid="export-filter-trigger"
                {...triggerPointerHandlers}
            >
                <ListFilter
                    size={16}
                    className={cn(filterActive && 'text-primary')}
                    aria-hidden
                />
            </Button>
        );

    return (
        <TooltipProvider>
            <Popover open={open} onOpenChange={setOpen} modal={false}>
                <Tooltip
                    open={
                        !open &&
                        (keyboardTooltipOpen ||
                            (tooltipOpen && !suppressTooltipUntilPointerLeave))
                    }
                    onOpenChange={handleTooltipOpenChange}
                >
                    <TooltipTrigger asChild>
                        <PopoverTrigger asChild>{trigger}</PopoverTrigger>
                    </TooltipTrigger>
                    <TooltipContent>{tooltipLabel}</TooltipContent>
                </Tooltip>
                <PopoverContent
                    align="end"
                    side="bottom"
                    sideOffset={4}
                    collisionPadding={12}
                    className={exportFilterPopoverContentClassName(
                        popoverLevel
                    )}
                    onOpenAutoFocus={(event) => event.preventDefault()}
                    onWheel={(event) => {
                        event.stopPropagation();
                    }}
                    onTouchMove={(event) => {
                        event.stopPropagation();
                    }}
                    data-testid="export-filter-popover"
                >
                    {level === 'menu' ? (
                        <div
                            className="flex flex-col gap-0.5 p-2"
                            data-testid="export-filter-level-menu"
                        >
                            <MenuRow
                                label={t('export_wizard.filter.mode.none')}
                                selected={committed.kind === 'all'}
                                testId="export-filter-mode-none"
                                onSelect={() => {
                                    onApplySelection({ kind: 'all' });
                                    setOpen(false);
                                }}
                            />
                            <MenuRow
                                label={t('export_wizard.filter.mode.current')}
                                selected={committed.kind === 'current'}
                                disabled={currentDisabled}
                                testId="export-filter-mode-current"
                                onSelect={() => {
                                    onApplySelection({ kind: 'current' });
                                    setOpen(false);
                                }}
                            />
                            <MenuRow
                                label={t('export_wizard.filter.mode.custom')}
                                selected={
                                    committed.kind === 'custom' &&
                                    hasActiveFilter(committed.expression)
                                }
                                showChevron
                                testId="export-filter-mode-custom"
                                onSelect={handleOpenCustom}
                            />
                            <MenuRow
                                label={t('export_wizard.filter.mode.saved')}
                                selected={committed.kind === 'saved'}
                                disabled={savedDisabled}
                                showChevron
                                testId="export-filter-mode-saved"
                                onSelect={handleOpenSaved}
                            />
                            {blockMessage ? (
                                <p
                                    className="px-2 pt-1 text-xs text-muted-foreground"
                                    role="status"
                                    data-testid="export-filter-block-message"
                                >
                                    {blockMessage}
                                </p>
                            ) : null}
                        </div>
                    ) : null}

                    {level === 'custom' ? (
                        <div
                            className={exportFilterPopoverSubpanelClassName}
                            data-testid="export-filter-level-custom"
                        >
                            <SubpanelHeader
                                title={t('export_wizard.filter.mode.custom')}
                                backLabel={t('export_wizard.filter.back')}
                                onBack={() => setLevel('menu')}
                            />
                            {canUseCustomDraft ? (
                                <Button
                                    type="button"
                                    variant="secondary"
                                    className="w-full shrink-0"
                                    data-testid="export-filter-use-custom-draft"
                                    onClick={() => {
                                        onApplyCustomDraft();
                                        setOpen(false);
                                    }}
                                >
                                    {t('export_wizard.filter.custom.use_draft')}
                                </Button>
                            ) : null}
                            <ScrollArea
                                className={
                                    exportFilterPopoverScrollAreaClassName
                                }
                                viewportClassName={`${exportFilterPopoverViewportClassName} ${exportFilterPopoverViewportContentClassName} ${exportFilterPopoverCustomBuilderViewportContentClassName}`}
                            >
                                <FilterQueryBuilder
                                    expression={customDraft}
                                    tags={tags}
                                    areas={areas}
                                    schemas={schemas}
                                    presentation="popover"
                                    onChange={onCustomDraftChange}
                                />
                            </ScrollArea>
                        </div>
                    ) : null}

                    {level === 'saved' ? (
                        <div
                            className={exportFilterPopoverSubpanelClassName}
                            data-testid="export-filter-level-saved"
                        >
                            <SubpanelHeader
                                title={t('export_wizard.filter.mode.saved')}
                                backLabel={t('export_wizard.filter.back')}
                                onBack={() => setLevel('menu')}
                            />
                            <ExportSavedFilterPicker
                                savedFilters={savedFilters}
                                selectedId={selectedSavedId}
                                scope={scope}
                                onSelect={(filter) => {
                                    onApplySelection({
                                        kind: 'saved',
                                        savedFilterId: filter.id,
                                    });
                                    setOpen(false);
                                }}
                            />
                        </div>
                    ) : null}
                </PopoverContent>
            </Popover>
        </TooltipProvider>
    );
};
