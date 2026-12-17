import React, { useMemo, useState } from 'react';
import { Bookmark, ListFilter } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/button/button';
import { FilterQueryBuilder } from '@/components/filter-query-builder/filter-query-builder';
import { SplitButton } from '@/components/split-button/split-button';
import {
    SidePanelSectionTabsList,
    SidePanelSectionTabsToolbar,
    SidePanelSectionTabsTrigger,
} from '@/components/side-panel-section-tabs/side-panel-section-tabs';
import { Tabs, TabsContent } from '@/components/tabs/tabs';
import { useEditorFilters } from '@/context/editor-filters-context/use-editor-filters';
import { useChartDB } from '@/hooks/use-chartdb';
import { listDiagramSchemaOptions } from '@/lib/domain/editor-filter-eligibility';
import {
    canonicalSavedFilterDefinition,
    duplicateSavedFilter,
    savedFilterDefinitionHash,
    type DiagramSavedFilter,
} from '@/lib/domain/diagram-saved-filter';
import {
    cloneFilterExpression,
    expressionHasViewCondition,
    filterExpressionsSemanticallyEqual,
    filterNormalizationScopeFromDiagram,
} from '@/lib/domain/filter-expression';
import { notifySavedFilterConflict } from '@/lib/diagram-autosave/diagram-autosave-controller';
import { generateId, sha256 } from '@/lib/utils';
import { SavedFilterList } from './saved-filter-list';
import { SavedFilterNameDialog } from './saved-filter-name-dialog';

type FiltersTab = 'editor' | 'saved';

type NameRequest =
    | { mode: 'create' | 'save_as' }
    | { mode: 'rename'; filter: DiagramSavedFilter };

export const FiltersSection: React.FC = () => {
    const { t } = useTranslation();
    const {
        currentDiagram,
        readonly,
        addSavedFilters,
        updateSavedFilter,
        removeSavedFilters,
    } = useChartDB();
    const filters = useEditorFilters();
    const [tab, setTab] = useState<FiltersTab>('editor');
    const [nameRequest, setNameRequest] = useState<NameRequest | null>(null);
    const savedFilters = currentDiagram.savedFilters ?? [];
    const tags = currentDiagram.tags ?? [];
    const areas = currentDiagram.areas ?? [];
    const schemas = useMemo(
        () =>
            listDiagramSchemaOptions(
                currentDiagram.tables,
                currentDiagram.databaseType
            ),
        [currentDiagram.tables, currentDiagram.databaseType]
    );
    const scope = useMemo(
        () => filterNormalizationScopeFromDiagram(currentDiagram),
        [currentDiagram]
    );
    const activeFilter =
        savedFilters.find((filter) => filter.id === filters.savedFilterId) ??
        null;
    const viewsHidden =
        !filters.showViews && expressionHasViewCondition(filters.expression);
    const showSplitSave =
        !readonly &&
        activeFilter !== null &&
        !filters.detached &&
        filters.savable;
    const saveDisabled =
        !filters.dirty || filters.definitionStale || filters.invalid;

    const openEditor = async (action: () => Promise<boolean>) => {
        if (await action()) {
            setTab('editor');
        }
    };

    const submitName = async (name: string): Promise<boolean> => {
        if (!nameRequest) {
            return false;
        }

        if (nameRequest.mode === 'rename') {
            const current = nameRequest.filter;
            const next = { ...current, name };
            const result = await updateSavedFilter(
                next,
                canonicalSavedFilterDefinition(current),
                await savedFilterDefinitionHash(current)
            );

            if (
                result === 'ok' &&
                filters.savedFilterId === current.id &&
                filterExpressionsSemanticallyEqual(
                    filters.expression,
                    current.expression
                )
            ) {
                filters.acceptSavedBaseline(next);
            }

            return result === 'ok';
        }

        const created: DiagramSavedFilter = {
            id: generateId(),
            name,
            expression: cloneFilterExpression(filters.expression),
        };
        const saved = await addSavedFilters([created]);

        if (saved) {
            filters.acceptSavedBaseline(created);
        }

        return saved;
    };

    return (
        <section
            className="flex flex-1 flex-col overflow-hidden"
            data-vaul-no-drag
        >
            <Tabs
                value={tab}
                onValueChange={(value) => setTab(value as FiltersTab)}
                className="flex flex-1 flex-col overflow-hidden"
            >
                <SidePanelSectionTabsToolbar>
                    <SidePanelSectionTabsList>
                        <SidePanelSectionTabsTrigger value="editor">
                            <ListFilter
                                className="size-3.5"
                                aria-hidden="true"
                            />
                            {t('side_panel.filters_section.saved.tab_editor')}
                        </SidePanelSectionTabsTrigger>
                        <SidePanelSectionTabsTrigger value="saved">
                            <Bookmark className="size-3.5" aria-hidden="true" />
                            {t('side_panel.filters_section.saved.tab_saved')}
                        </SidePanelSectionTabsTrigger>
                    </SidePanelSectionTabsList>
                </SidePanelSectionTabsToolbar>
                <TabsContent
                    value="editor"
                    className="mt-0 flex flex-1 flex-col overflow-hidden data-[state=inactive]:hidden"
                >
                    <div className="flex items-center justify-between gap-2 px-2 pb-1 pt-2">
                        <div className="min-w-0">
                            <p className="truncate text-sm">
                                {activeFilter && !filters.detached
                                    ? activeFilter.name
                                    : t(
                                          'side_panel.filters_section.saved.custom_filter'
                                      )}
                            </p>
                            <p className="truncate text-xs text-muted-foreground">
                                {filters.invalid
                                    ? t(
                                          'side_panel.filters_section.saved.invalid'
                                      )
                                    : filters.definitionStale
                                      ? t(
                                            'side_panel.filters_section.saved.definition_changed'
                                        )
                                      : filters.detached
                                        ? t(
                                              'side_panel.filters_section.saved.detached'
                                          )
                                        : filters.dirty
                                          ? t(
                                                'side_panel.filters_section.saved.unsaved_changes'
                                            )
                                          : activeFilter
                                            ? t(
                                                  'side_panel.filters_section.saved.saved_state'
                                              )
                                            : null}
                            </p>
                        </div>
                        {readonly ? null : showSplitSave ? (
                            <div className="flex shrink-0 items-center gap-1">
                                {filters.definitionStale ? (
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="secondary"
                                        onClick={filters.reloadSavedDefinition}
                                    >
                                        {t(
                                            'side_panel.filters_section.saved.reload'
                                        )}
                                    </Button>
                                ) : null}
                                <SplitButton
                                    primaryLabel={t(
                                        'side_panel.filters_section.saved.save'
                                    )}
                                    menuAriaLabel={t(
                                        'side_panel.filters_section.saved.save_menu'
                                    )}
                                    primaryDisabled={saveDisabled}
                                    onPrimaryClick={() => {
                                        if (
                                            !activeFilter ||
                                            !filters.baselineCanonical
                                        ) {
                                            return;
                                        }

                                        const next: DiagramSavedFilter = {
                                            id: activeFilter.id,
                                            name: activeFilter.name,
                                            expression: cloneFilterExpression(
                                                filters.expression
                                            ),
                                        };

                                        void (async () => {
                                            const baseline =
                                                filters.baselineCanonical ?? '';
                                            const result =
                                                await updateSavedFilter(
                                                    next,
                                                    baseline,
                                                    await sha256(baseline)
                                                );

                                            if (result === 'ok') {
                                                filters.acceptSavedBaseline(
                                                    next
                                                );
                                            }
                                        })();
                                    }}
                                    menuItems={[
                                        {
                                            label: t(
                                                'side_panel.filters_section.saved.save_as'
                                            ),
                                            onSelect: () =>
                                                setNameRequest({
                                                    mode: 'save_as',
                                                }),
                                        },
                                    ]}
                                    size="sm"
                                />
                            </div>
                        ) : filters.detached && !readonly ? (
                            <Button
                                type="button"
                                size="sm"
                                disabled={!filters.savable || filters.invalid}
                                onClick={() =>
                                    setNameRequest({ mode: 'save_as' })
                                }
                            >
                                {t('side_panel.filters_section.saved.save_as')}
                            </Button>
                        ) : (
                            <Button
                                type="button"
                                size="sm"
                                disabled={!filters.savable || filters.invalid}
                                onClick={() =>
                                    setNameRequest({ mode: 'create' })
                                }
                            >
                                {t('side_panel.filters_section.saved.save')}
                            </Button>
                        )}
                    </div>
                    {viewsHidden ? (
                        <p
                            className="px-2 pb-2 pt-1 text-xs text-muted-foreground"
                            data-testid="filter-views-hidden-hint"
                        >
                            {t('side_panel.filters_section.query.views_hidden')}
                        </p>
                    ) : null}
                    <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-2">
                        <FilterQueryBuilder
                            expression={filters.expression}
                            tags={tags}
                            areas={areas}
                            schemas={schemas}
                            highlightMissingReferences={
                                filters.preserveReferences
                            }
                            onChange={filters.setExpression}
                        />
                    </div>
                </TabsContent>
                <TabsContent
                    value="saved"
                    className="mt-0 flex flex-1 flex-col overflow-hidden data-[state=inactive]:hidden"
                >
                    <SavedFilterList
                        filters={savedFilters}
                        scope={scope}
                        activeFilterId={
                            filters.detached ? null : filters.savedFilterId
                        }
                        readonly={readonly === true}
                        onCreate={() => void openEditor(filters.startNewFilter)}
                        onApply={(filter) =>
                            void filters.applySavedFilter(filter)
                        }
                        onEdit={(filter) =>
                            void openEditor(() =>
                                filters.editSavedFilter(filter)
                            )
                        }
                        onRename={(filter) =>
                            setNameRequest({ mode: 'rename', filter })
                        }
                        onDuplicate={(filter) => {
                            void addSavedFilters([
                                duplicateSavedFilter(filter, savedFilters),
                            ]);
                        }}
                        onDelete={(filter) => {
                            void removeSavedFilters([filter.id]).then(
                                (result) => {
                                    if (result === 'stale') {
                                        notifySavedFilterConflict(
                                            'stale_saved_filter'
                                        );
                                    }
                                }
                            );
                        }}
                    />
                </TabsContent>
            </Tabs>
            <SavedFilterNameDialog
                open={nameRequest !== null}
                title={t(
                    nameRequest?.mode === 'rename'
                        ? 'side_panel.filters_section.saved.rename_title'
                        : nameRequest?.mode === 'save_as'
                          ? 'side_panel.filters_section.saved.save_as_title'
                          : 'side_panel.filters_section.saved.create_title'
                )}
                description={t(
                    'side_panel.filters_section.saved.name_description'
                )}
                initialName={
                    nameRequest?.mode === 'rename'
                        ? nameRequest.filter.name
                        : ''
                }
                existing={savedFilters}
                excludeId={
                    nameRequest?.mode === 'rename'
                        ? nameRequest.filter.id
                        : undefined
                }
                onOpenChange={(open) => {
                    if (!open) {
                        setNameRequest(null);
                    }
                }}
                onSubmit={submitName}
            />
        </section>
    );
};
