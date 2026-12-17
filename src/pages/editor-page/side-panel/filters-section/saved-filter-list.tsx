import React, { useMemo, useState } from 'react';
import {
    AlertTriangle,
    Bookmark,
    CheckCircle2,
    Copy,
    EllipsisVertical,
    Pencil,
    Play,
    TextCursorInput,
    Trash2,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Input } from '@/components/input/input';
import { ScrollArea } from '@/components/scroll-area/scroll-area';
import { SidePanelAddButton } from '@/components/side-panel/side-panel-add-button';
import {
    SidePanelEmptyState,
    sidePanelEmptyStateIcon,
} from '@/components/side-panel-empty-state/side-panel-empty-state';
import { SidePanelFilterEmptyState } from '@/components/side-panel-empty-state/side-panel-filter-empty-state';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/dropdown-menu/dropdown-menu';
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from '@/components/tooltip/tooltip';
import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/alert-dialog/alert-dialog';
import { Button } from '@/components/button/button';
import { ListItemHeaderButton } from '@/pages/editor-page/side-panel/list-item-header-button/list-item-header-button';
import {
    SIDE_PANEL_ACTION_MENU_DESTRUCTIVE_ICON_CLASS,
    SIDE_PANEL_ACTION_MENU_ICON_CLASS,
    SIDE_PANEL_ACTION_MENU_ITEM_CLASS,
} from '@/pages/editor-page/side-panel/side-panel-action-menu';
import type { DiagramSavedFilter } from '@/lib/domain/diagram-saved-filter';
import { savedFilterReferenceValidity } from '@/lib/domain/diagram-saved-filter';
import { isSavableFilterExpression } from '@/lib/domain/diagram-saved-filter';
import { countFilterConditions } from '@/lib/domain/filter-expression';
import type { FilterNormalizationScope } from '@/lib/domain/filter-expression';
import { cn } from '@/lib/utils';

const filterIsValid = (
    filter: DiagramSavedFilter,
    scope: FilterNormalizationScope
): boolean =>
    isSavableFilterExpression(filter.expression) &&
    savedFilterReferenceValidity(filter.expression, scope).status === 'valid';

export const SavedFilterList: React.FC<{
    filters: readonly DiagramSavedFilter[];
    scope: FilterNormalizationScope;
    activeFilterId: string | null;
    readonly: boolean;
    onCreate: () => void;
    onApply: (filter: DiagramSavedFilter) => void;
    onEdit: (filter: DiagramSavedFilter) => void;
    onRename: (filter: DiagramSavedFilter) => void;
    onDuplicate: (filter: DiagramSavedFilter) => void;
    onDelete: (filter: DiagramSavedFilter) => void;
}> = ({
    filters,
    scope,
    activeFilterId,
    readonly,
    onCreate,
    onApply,
    onEdit,
    onRename,
    onDuplicate,
    onDelete,
}) => {
    const { t } = useTranslation();
    const [search, setSearch] = useState('');
    const [pendingDelete, setPendingDelete] =
        useState<DiagramSavedFilter | null>(null);
    const normalizedSearch = search.trim().toLocaleLowerCase();
    const visible = useMemo(
        () =>
            [...filters]
                .filter((filter) =>
                    filter.name.toLocaleLowerCase().includes(normalizedSearch)
                )
                .sort((left, right) =>
                    left.name.localeCompare(right.name, undefined, {
                        sensitivity: 'base',
                    })
                ),
        [filters, normalizedSearch]
    );

    return (
        <div className="flex min-h-0 flex-1 flex-col gap-1 px-2">
            <div className="flex items-center gap-2 py-1">
                <div className="flex-1">
                    <Input
                        type="text"
                        placeholder={t(
                            'side_panel.filters_section.saved.search_placeholder'
                        )}
                        aria-label={t(
                            'side_panel.filters_section.saved.search_placeholder'
                        )}
                        className="h-8 w-full focus-visible:ring-0"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />
                </div>
                <SidePanelAddButton
                    label={t('side_panel.filters_section.saved.new_filter')}
                    onClick={onCreate}
                />
            </div>
            <ScrollArea className="min-h-0 flex-1">
                {filters.length === 0 ? (
                    <SidePanelEmptyState
                        icon={sidePanelEmptyStateIcon}
                        title={t(
                            'side_panel.filters_section.saved.empty_title'
                        )}
                        description={t(
                            'side_panel.filters_section.saved.empty_description'
                        )}
                    />
                ) : visible.length === 0 ? (
                    <SidePanelFilterEmptyState
                        title={t('side_panel.filters_section.saved.no_results')}
                        clearLabel={t(
                            'side_panel.filters_section.saved.clear_search'
                        )}
                        onClearFilter={() => setSearch('')}
                    />
                ) : (
                    <ul className="flex flex-col gap-1 pb-2">
                        {visible.map((filter) => {
                            const valid = filterIsValid(filter, scope);
                            const active = filter.id === activeFilterId;

                            return (
                                <li
                                    key={filter.id}
                                    className={cn(
                                        'flex items-center gap-1 rounded-md px-1 py-0.5',
                                        active && 'bg-secondary'
                                    )}
                                    data-testid={`saved-filter-${filter.id}`}
                                >
                                    <button
                                        type="button"
                                        className="flex min-w-0 flex-1 items-center gap-2 rounded-md p-1 text-left"
                                        disabled={!valid}
                                        onClick={() => onApply(filter)}
                                    >
                                        <Bookmark
                                            className="size-3.5 shrink-0 text-muted-foreground"
                                            aria-hidden="true"
                                        />
                                        <span className="min-w-0 flex-1 truncate text-sm">
                                            {filter.name}
                                        </span>
                                        <span className="shrink-0 text-xs text-muted-foreground">
                                            {countFilterConditions(
                                                filter.expression
                                            )}
                                        </span>
                                    </button>
                                    {active ? (
                                        <CheckCircle2
                                            className="size-3.5 shrink-0 text-emerald-600 dark:text-emerald-500"
                                            aria-label={t(
                                                'side_panel.filters_section.saved.active'
                                            )}
                                        />
                                    ) : null}
                                    {valid ? null : (
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <span
                                                    className="inline-flex shrink-0"
                                                    role="img"
                                                    aria-label={t(
                                                        'side_panel.filters_section.saved.invalid_tooltip'
                                                    )}
                                                >
                                                    <AlertTriangle
                                                        className="size-3.5 text-amber-600 dark:text-amber-500"
                                                        aria-hidden="true"
                                                    />
                                                </span>
                                            </TooltipTrigger>
                                            <TooltipContent side="top">
                                                {t(
                                                    'side_panel.filters_section.saved.invalid_tooltip'
                                                )}
                                            </TooltipContent>
                                        </Tooltip>
                                    )}
                                    <DropdownMenu>
                                        <DropdownMenuTrigger
                                            aria-label={t(
                                                'side_panel.filters_section.saved.actions',
                                                { name: filter.name }
                                            )}
                                        >
                                            <ListItemHeaderButton>
                                                <EllipsisVertical className="size-3.5" />
                                            </ListItemHeaderButton>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem
                                                className={
                                                    SIDE_PANEL_ACTION_MENU_ITEM_CLASS
                                                }
                                                disabled={!valid}
                                                onSelect={() => onApply(filter)}
                                            >
                                                <Play
                                                    className={
                                                        SIDE_PANEL_ACTION_MENU_ICON_CLASS
                                                    }
                                                />
                                                {t(
                                                    'side_panel.filters_section.saved.apply'
                                                )}
                                            </DropdownMenuItem>
                                            <DropdownMenuItem
                                                className={
                                                    SIDE_PANEL_ACTION_MENU_ITEM_CLASS
                                                }
                                                onSelect={() => onEdit(filter)}
                                            >
                                                <Pencil
                                                    className={
                                                        SIDE_PANEL_ACTION_MENU_ICON_CLASS
                                                    }
                                                />
                                                {t(
                                                    'side_panel.filters_section.saved.edit'
                                                )}
                                            </DropdownMenuItem>
                                            {readonly ? null : (
                                                <>
                                                    <DropdownMenuItem
                                                        className={
                                                            SIDE_PANEL_ACTION_MENU_ITEM_CLASS
                                                        }
                                                        onSelect={() =>
                                                            onRename(filter)
                                                        }
                                                    >
                                                        <TextCursorInput
                                                            className={
                                                                SIDE_PANEL_ACTION_MENU_ICON_CLASS
                                                            }
                                                        />
                                                        {t(
                                                            'side_panel.filters_section.saved.rename'
                                                        )}
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem
                                                        className={
                                                            SIDE_PANEL_ACTION_MENU_ITEM_CLASS
                                                        }
                                                        onSelect={() =>
                                                            onDuplicate(filter)
                                                        }
                                                    >
                                                        <Copy
                                                            className={
                                                                SIDE_PANEL_ACTION_MENU_ICON_CLASS
                                                            }
                                                        />
                                                        {t(
                                                            'side_panel.filters_section.saved.duplicate'
                                                        )}
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem
                                                        className={
                                                            SIDE_PANEL_ACTION_MENU_ITEM_CLASS
                                                        }
                                                        onSelect={() =>
                                                            setPendingDelete(
                                                                filter
                                                            )
                                                        }
                                                    >
                                                        <Trash2
                                                            className={
                                                                SIDE_PANEL_ACTION_MENU_DESTRUCTIVE_ICON_CLASS
                                                            }
                                                        />
                                                        {t(
                                                            'side_panel.filters_section.saved.delete'
                                                        )}
                                                    </DropdownMenuItem>
                                                </>
                                            )}
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </li>
                            );
                        })}
                    </ul>
                )}
            </ScrollArea>
            <AlertDialog
                open={pendingDelete !== null}
                onOpenChange={(open) => {
                    if (!open) {
                        setPendingDelete(null);
                    }
                }}
            >
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>
                            {t('side_panel.filters_section.saved.delete_title')}
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                            {t(
                                'side_panel.filters_section.saved.delete_description',
                                { name: pendingDelete?.name ?? '' }
                            )}
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>
                            {t('side_panel.filters_section.saved.cancel')}
                        </AlertDialogCancel>
                        <Button
                            variant="destructive"
                            onClick={() => {
                                if (pendingDelete) {
                                    onDelete(pendingDelete);
                                }

                                setPendingDelete(null);
                            }}
                        >
                            {t('side_panel.filters_section.saved.delete')}
                        </Button>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
};
