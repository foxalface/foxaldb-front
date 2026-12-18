import React, { useMemo, useState } from 'react';
import { AlertTriangle, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Input } from '@/components/input/input';
import { ScrollArea } from '@/components/scroll-area/scroll-area';
import { SidePanelFilterEmptyState } from '@/components/side-panel-empty-state/side-panel-filter-empty-state';
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from '@/components/tooltip/tooltip';
import type { DiagramSavedFilter } from '@/lib/domain/diagram-saved-filter';
import { savedFilterCanBeApplied } from '@/lib/domain/diagram-saved-filter';
import type { FilterNormalizationScope } from '@/lib/domain/filter-expression';
import { cn } from '@/lib/utils';
import {
    exportFilterPopoverScrollAreaClassName,
    exportFilterPopoverViewportClassName,
    exportFilterPopoverViewportContentClassName,
} from './export-filter-popover-layout';

const ACTIVE_INDICATOR_SLOT_CLASS = 'flex w-3.5 shrink-0 justify-center';

export interface ExportSavedFilterPickerProps {
    readonly savedFilters: readonly DiagramSavedFilter[];
    readonly selectedId: string | null;
    readonly scope: FilterNormalizationScope;
    readonly onSelect: (filter: DiagramSavedFilter) => void;
}

export const ExportSavedFilterPicker: React.FC<
    ExportSavedFilterPickerProps
> = ({ savedFilters, selectedId, scope, onSelect }) => {
    const { t } = useTranslation();
    const [search, setSearch] = useState('');

    const sortedFilters = useMemo(
        () =>
            [...savedFilters].sort((left, right) =>
                left.name.localeCompare(right.name, undefined, {
                    sensitivity: 'base',
                })
            ),
        [savedFilters]
    );

    const filtered = useMemo(() => {
        const query = search.trim().toLowerCase();

        if (!query) {
            return sortedFilters;
        }

        return sortedFilters.filter((filter) =>
            filter.name.toLowerCase().includes(query)
        );
    }, [sortedFilters, search]);

    if (savedFilters.length === 0) {
        return (
            <p className="px-1 py-2 text-sm text-muted-foreground">
                {t('export_wizard.filter.saved.empty')}
            </p>
        );
    }

    return (
        <div className="flex min-h-0 flex-1 flex-col gap-2">
            <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={t('export_wizard.filter.saved.search_placeholder')}
                aria-label={t('export_wizard.filter.saved.search_aria')}
                data-testid="export-filter-saved-search"
                className="h-8 shrink-0"
            />

            {filtered.length === 0 ? (
                <SidePanelFilterEmptyState
                    compact
                    title={t('side_panel.filters_section.saved.no_results')}
                    onClearFilter={() => setSearch('')}
                    clearLabel={t(
                        'side_panel.filters_section.saved.clear_search'
                    )}
                    className="py-4"
                />
            ) : (
                <ScrollArea
                    className={exportFilterPopoverScrollAreaClassName}
                    viewportClassName={`${exportFilterPopoverViewportClassName} ${exportFilterPopoverViewportContentClassName}`}
                >
                    <ul className="flex flex-col gap-1">
                        {filtered.map((filter) => {
                            const valid = savedFilterCanBeApplied(
                                filter,
                                scope
                            );
                            const active = selectedId === filter.id;

                            return (
                                <li key={filter.id}>
                                    <div
                                        role={valid ? 'button' : undefined}
                                        tabIndex={valid ? 0 : undefined}
                                        className={cn(
                                            'flex h-9 w-full items-center gap-0.5 overflow-hidden rounded-md border border-border px-1.5',
                                            valid &&
                                                'cursor-pointer hover:bg-accent'
                                        )}
                                        data-testid={`export-filter-saved-${filter.id}`}
                                        onClick={() => {
                                            if (valid) {
                                                onSelect(filter);
                                            }
                                        }}
                                        onKeyDown={(event) => {
                                            if (
                                                !valid ||
                                                (event.key !== 'Enter' &&
                                                    event.key !== ' ')
                                            ) {
                                                return;
                                            }

                                            event.preventDefault();
                                            onSelect(filter);
                                        }}
                                    >
                                        <span
                                            className={
                                                ACTIVE_INDICATOR_SLOT_CLASS
                                            }
                                            aria-hidden={
                                                active ? undefined : true
                                            }
                                        >
                                            {active ? (
                                                <Check
                                                    className="size-3.5 shrink-0 text-foreground"
                                                    aria-hidden
                                                />
                                            ) : null}
                                        </span>
                                        <span className="min-w-0 flex-1 truncate px-2 text-sm">
                                            {filter.name}
                                        </span>
                                        {!valid ? (
                                            <Tooltip>
                                                <TooltipTrigger asChild>
                                                    <span className="flex shrink-0 p-1">
                                                        <AlertTriangle
                                                            className="size-3.5 text-amber-600 dark:text-amber-500"
                                                            aria-label={t(
                                                                'export_wizard.filter.saved.invalid'
                                                            )}
                                                        />
                                                    </span>
                                                </TooltipTrigger>
                                                <TooltipContent>
                                                    {t(
                                                        'export_wizard.filter.saved.invalid'
                                                    )}
                                                </TooltipContent>
                                            </Tooltip>
                                        ) : (
                                            <span
                                                className={
                                                    ACTIVE_INDICATOR_SLOT_CLASS
                                                }
                                                aria-hidden
                                            />
                                        )}
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </ScrollArea>
            )}
        </div>
    );
};
