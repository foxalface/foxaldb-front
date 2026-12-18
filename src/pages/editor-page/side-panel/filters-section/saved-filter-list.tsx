import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    EllipsisVertical,
    Trash2,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Input } from '@/components/input/input';
import { ScrollArea } from '@/components/scroll-area/scroll-area';
import {
    SidePanelEmptyState,
    sidePanelEmptyStateIcon,
} from '@/components/side-panel-empty-state/side-panel-empty-state';
import { SidePanelFilterEmptyState } from '@/components/side-panel-empty-state/side-panel-filter-empty-state';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuSeparator,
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
import type { FilterNormalizationScope } from '@/lib/domain/filter-expression';
import { cn } from '@/lib/utils';
import { SavedFilterNameField } from './saved-filter-name-field';

const ACTIVE_INDICATOR_SLOT_CLASS = 'flex w-3.5 shrink-0 justify-center';

const filterIsValid = (
    filter: DiagramSavedFilter,
    scope: FilterNormalizationScope
): boolean =>
    isSavableFilterExpression(filter.expression) &&
    savedFilterReferenceValidity(filter.expression, scope).status === 'valid';

type NameEditor = { filterId: string; value: string } | null;

const SavedFilterRow: React.FC<{
    filter: DiagramSavedFilter;
    filters: readonly DiagramSavedFilter[];
    active: boolean;
    valid: boolean;
    readonly: boolean;
    editing: boolean;
    draftName: string;
    onDraftNameChange: (value: string) => void;
    onStartRename: () => void;
    onCommitRename: (name: string) => void | Promise<boolean>;
    onCancelRename: () => void;
    onToggleApply: (filter: DiagramSavedFilter) => void;
    onDuplicate: (filter: DiagramSavedFilter) => void;
    onRequestDelete: (filter: DiagramSavedFilter) => void;
}> = ({
    filter,
    filters,
    active,
    valid,
    readonly,
    editing,
    draftName,
    onDraftNameChange,
    onStartRename,
    onCommitRename,
    onCancelRename,
    onToggleApply,
    onDuplicate,
    onRequestDelete,
}) => {
    const { t } = useTranslation();
    const singleClickTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
        null
    );
    const suppressRowActionRef = useRef(false);

    useEffect(
        () => () => {
            if (singleClickTimerRef.current !== null) {
                clearTimeout(singleClickTimerRef.current);
            }
        },
        []
    );

    const clearSingleClickTimer = () => {
        if (singleClickTimerRef.current !== null) {
            clearTimeout(singleClickTimerRef.current);
            singleClickTimerRef.current = null;
        }
    };

    const scheduleToggleApply = () => {
        if (editing || suppressRowActionRef.current) {
            return;
        }

        clearSingleClickTimer();
        singleClickTimerRef.current = setTimeout(() => {
            singleClickTimerRef.current = null;

            if (suppressRowActionRef.current || !valid) {
                return;
            }

            onToggleApply(filter);
        }, 250);
    };

    const handleRowClick = () => {
        scheduleToggleApply();
    };

    const handleRowDoubleClick = (event: React.MouseEvent) => {
        event.preventDefault();
        clearSingleClickTimer();
        suppressRowActionRef.current = true;
        window.setTimeout(() => {
            suppressRowActionRef.current = false;
        }, 300);

        if (readonly || editing) {
            return;
        }

        onStartRename();
    };

    return (
        <li
            className="w-full rounded-md border border-border"
            data-testid={`saved-filter-${filter.id}`}
        >
            <div
                className={cn(
                    'group flex h-11 w-full items-center gap-0.5 overflow-hidden rounded-md px-1.5 py-0',
                    !editing && 'hover:bg-accent',
                    valid && !editing && 'cursor-pointer'
                )}
                role={valid && !editing ? 'button' : undefined}
                tabIndex={valid && !editing ? 0 : undefined}
                onClick={handleRowClick}
                onDoubleClick={handleRowDoubleClick}
                onKeyDown={(event) => {
                    if (editing || !valid) {
                        return;
                    }

                    if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        onToggleApply(filter);
                    }
                }}
            >
                <span
                    className={ACTIVE_INDICATOR_SLOT_CLASS}
                    aria-hidden={active ? undefined : true}
                >
                    {active ? (
                        <Check
                            className="size-3.5 shrink-0 text-foreground"
                            aria-label={t(
                                'side_panel.filters_section.saved.active'
                            )}
                        />
                    ) : null}
                </span>
                <div className="flex min-w-0 flex-1">
                    {editing ? (
                        <SavedFilterNameField
                            inputId={`saved-filter-rename-${filter.id}`}
                            value={draftName}
                            filters={filters}
                            excludeFilterId={filter.id}
                            onChange={onDraftNameChange}
                            onCommit={onCommitRename}
                            onCancel={onCancelRename}
                        />
                    ) : !readonly ? (
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <div className="text-editable truncate px-2 py-0.5">
                                    {filter.name}
                                </div>
                            </TooltipTrigger>
                            <TooltipContent>
                                {t('tool_tips.double_click_to_edit')}
                            </TooltipContent>
                        </Tooltip>
                    ) : (
                        <div className="truncate px-2 py-0.5">
                            {filter.name}
                        </div>
                    )}
                </div>
                {!editing && valid === false ? (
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
                ) : null}
                {!editing && !readonly ? (
                    <div
                        className="flex shrink-0 items-center"
                        onClick={(event) => event.stopPropagation()}
                        onDoubleClick={(event) => event.stopPropagation()}
                    >
                        <DropdownMenu>
                            <DropdownMenuTrigger
                                aria-label={t(
                                    'side_panel.filters_section.saved.actions',
                                    { name: filter.name }
                                )}
                                onClick={(event) => event.stopPropagation()}
                            >
                                <ListItemHeaderButton>
                                    <EllipsisVertical aria-hidden="true" />
                                </ListItemHeaderButton>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent
                                className="w-fit min-w-40"
                                onClick={(event) => event.stopPropagation()}
                            >
                                <DropdownMenuGroup>
                                    <DropdownMenuItem
                                        className={
                                            SIDE_PANEL_ACTION_MENU_ITEM_CLASS
                                        }
                                        onSelect={() => onDuplicate(filter)}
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
                                </DropdownMenuGroup>
                                <DropdownMenuSeparator />
                                <DropdownMenuGroup>
                                    <DropdownMenuItem
                                        className={`${SIDE_PANEL_ACTION_MENU_ITEM_CLASS} !text-red-700`}
                                        onSelect={() => onRequestDelete(filter)}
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
                                </DropdownMenuGroup>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                ) : null}
            </div>
        </li>
    );
};

export const SavedFilterList: React.FC<{
    filters: readonly DiagramSavedFilter[];
    scope: FilterNormalizationScope;
    activeFilterId: string | null;
    readonly: boolean;
    onToggleApply: (filter: DiagramSavedFilter) => void;
    onCommitRename: (
        filter: DiagramSavedFilter,
        name: string
    ) => void | Promise<boolean>;
    onDuplicate: (filter: DiagramSavedFilter) => void;
    onDelete: (filter: DiagramSavedFilter) => void;
}> = ({
    filters,
    scope,
    activeFilterId,
    readonly,
    onToggleApply,
    onCommitRename,
    onDuplicate,
    onDelete,
}) => {
    const { t } = useTranslation();
    const [search, setSearch] = useState('');
    const [pendingDelete, setPendingDelete] =
        useState<DiagramSavedFilter | null>(null);
    const [editor, setEditor] = useState<NameEditor>(null);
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
            <div className="py-1">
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
                            const editing = editor?.filterId === filter.id;

                            return (
                                <SavedFilterRow
                                    key={filter.id}
                                    filter={filter}
                                    filters={filters}
                                    active={active}
                                    valid={valid}
                                    readonly={readonly}
                                    editing={editing}
                                    draftName={
                                        editor?.filterId === filter.id
                                            ? editor.value
                                            : filter.name
                                    }
                                    onDraftNameChange={(value) =>
                                        setEditor({
                                            filterId: filter.id,
                                            value,
                                        })
                                    }
                                    onStartRename={() =>
                                        setEditor({
                                            filterId: filter.id,
                                            value: filter.name,
                                        })
                                    }
                                    onCommitRename={(name) => {
                                        const result = onCommitRename(
                                            filter,
                                            name
                                        );

                                        const clearEditorOnSuccess = () => {
                                            setEditor((current) =>
                                                current?.filterId === filter.id
                                                    ? null
                                                    : current
                                            );
                                        };

                                        if (result instanceof Promise) {
                                            void result.then((ok) => {
                                                if (ok !== false) {
                                                    clearEditorOnSuccess();
                                                }
                                            });
                                            return;
                                        }

                                        if (
                                            typeof result === 'boolean' &&
                                            result === false
                                        ) {
                                            return;
                                        }

                                        clearEditorOnSuccess();
                                    }}
                                    onCancelRename={() => setEditor(null)}
                                    onToggleApply={onToggleApply}
                                    onDuplicate={onDuplicate}
                                    onRequestDelete={setPendingDelete}
                                />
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
