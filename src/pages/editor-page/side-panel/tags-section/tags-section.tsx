import React, { useCallback, useMemo, useState } from 'react';
import { ListCollapse } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Accordion } from '@/components/accordion/accordion';
import { Input } from '@/components/input/input';
import { ScrollArea } from '@/components/scroll-area/scroll-area';
import { SidePanelAddButton } from '@/components/side-panel/side-panel-add-button';
import {
    SidePanelEmptyState,
    sidePanelEmptyStateIcon,
} from '@/components/side-panel-empty-state/side-panel-empty-state';
import { SidePanelFilterEmptyState } from '@/components/side-panel-empty-state/side-panel-filter-empty-state';
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from '@/components/tooltip/tooltip';
import { Button } from '@/components/button/button';
import { useToast } from '@/components/toast/use-toast';
import { useChartDB } from '@/hooks/use-chartdb';
import { useFocusOn } from '@/hooks/use-focus-on';
import { useCanvas } from '@/hooks/use-canvas';
import { useLayout } from '@/hooks/use-layout';
import { CreateTagDialog } from '@/dialogs/create-tag-dialog/create-tag-dialog';
import { indexTagAssignments } from '@/lib/domain/tag-assignment-index';
import type { TagAssignmentTarget } from '@/lib/domain/tag-assignment-index';
import { tagNameComparisonKey } from '@/lib/domain/tag-name';
import type { CanvasFilterVisibility } from '@/pages/editor-page/canvas/canvas-filter-visibility';
import { useCanvasFilterVisibility } from '@/pages/editor-page/canvas/use-canvas-filter-visibility';
import { TagListItem } from './tag-list-item';

type NameEditor = { mode: 'rename'; tagId: string; value: string } | null;

const targetIsHidden = (
    target: TagAssignmentTarget,
    visibility: CanvasFilterVisibility | null
): boolean => {
    if (!visibility) {
        return false;
    }

    if (target.kind === 'relationship') {
        return target.relationshipId
            ? !visibility.visibleRelationshipIds.has(target.relationshipId)
            : true;
    }

    if (!target.tableId || !visibility.visibleTableIds.has(target.tableId)) {
        return true;
    }

    if (
        target.kind === 'field' &&
        target.fieldId &&
        visibility.visibleFieldIds !== null &&
        !visibility.visibleFieldIds.has(target.fieldId)
    ) {
        return true;
    }

    return false;
};

export const TagsSection: React.FC = () => {
    const { t } = useTranslation();
    const { toast } = useToast();
    const {
        currentDiagram,
        tables,
        relationships,
        tagAssignments,
        readonly,
        updateTag,
        removeTags,
        removeTagAssignments,
    } = useChartDB();
    const tags = useMemo(
        () => currentDiagram.tags ?? [],
        [currentDiagram.tags]
    );
    const { focusOnTable, focusOnRelationship } = useFocusOn();
    const { setEditTableModeTable } = useCanvas();
    const { closeAllTablesInSidebar } = useLayout();
    const visibility = useCanvasFilterVisibility();
    const [filterText, setFilterText] = useState('');
    const [openedTagId, setOpenedTagId] = useState('');
    const [editor, setEditor] = useState<NameEditor>(null);
    const [createDialogOpen, setCreateDialogOpen] = useState(false);

    const indexed = useMemo(
        () =>
            indexTagAssignments({
                tags,
                tagAssignments,
                tables,
                relationships,
            }),
        [relationships, tables, tagAssignments, tags]
    );

    const visibleTags = useMemo(() => {
        const query = tagNameComparisonKey(filterText);
        const sorted = [...tags].sort((left, right) =>
            left.name.localeCompare(right.name)
        );

        if (query.length === 0) {
            return sorted;
        }

        return sorted.filter((tag) =>
            tagNameComparisonKey(tag.name).includes(query)
        );
    }, [filterText, tags]);

    const openCreateDialog = useCallback(() => {
        setFilterText('');
        setCreateDialogOpen(true);
    }, []);

    const locate = useCallback(
        (target: TagAssignmentTarget) => {
            if (targetIsHidden(target, visibility)) {
                toast({
                    title: t('side_panel.tags_section.hidden', {
                        name: target.label,
                    }),
                    variant: 'default',
                });
                return;
            }

            if (target.kind === 'relationship') {
                if (
                    !target.relationshipId ||
                    !target.sourceTableId ||
                    !target.targetTableId
                ) {
                    return;
                }

                focusOnRelationship(
                    target.relationshipId,
                    target.sourceTableId,
                    target.targetTableId
                );
                return;
            }

            if (!target.tableId) {
                return;
            }

            focusOnTable(target.tableId);

            if (target.kind === 'field' && target.fieldId) {
                closeAllTablesInSidebar();
                setEditTableModeTable({
                    tableId: target.tableId,
                    fieldId: target.fieldId,
                });
            }
        },
        [
            closeAllTablesInSidebar,
            focusOnRelationship,
            focusOnTable,
            setEditTableModeTable,
            t,
            toast,
            visibility,
        ]
    );

    return (
        <section
            className="flex flex-1 flex-col overflow-hidden px-2"
            data-vaul-no-drag
        >
            <div className="flex items-center gap-2 py-1">
                <Tooltip>
                    <TooltipTrigger asChild>
                        <span>
                            <Button
                                variant="ghost"
                                className="size-8 p-0"
                                onClick={() => setOpenedTagId('')}
                                aria-label={t(
                                    'side_panel.tags_section.collapse'
                                )}
                            >
                                <ListCollapse className="size-4" />
                            </Button>
                        </span>
                    </TooltipTrigger>
                    <TooltipContent>
                        {t('side_panel.tags_section.collapse')}
                    </TooltipContent>
                </Tooltip>
                <div className="flex-1">
                    <Input
                        type="text"
                        placeholder={t('side_panel.tags_section.search')}
                        aria-label={t('side_panel.tags_section.search')}
                        className="h-8 w-full focus-visible:ring-0"
                        value={filterText}
                        onChange={(event) => setFilterText(event.target.value)}
                    />
                </div>
                {!readonly ? (
                    <SidePanelAddButton
                        label={t('side_panel.tags_section.add_tag')}
                        onClick={openCreateDialog}
                    />
                ) : null}
            </div>
            <div className="flex flex-1 flex-col overflow-hidden">
                <ScrollArea className="h-full">
                    {tags.length === 0 ? (
                        <SidePanelEmptyState
                            icon={sidePanelEmptyStateIcon}
                            title={t(
                                'side_panel.tags_section.empty_state.title'
                            )}
                            description={t(
                                'side_panel.tags_section.empty_state.description'
                            )}
                            secondaryAction={
                                !readonly
                                    ? {
                                          label: t(
                                              'side_panel.tags_section.add_tag'
                                          ),
                                          onClick: openCreateDialog,
                                      }
                                    : undefined
                            }
                        />
                    ) : filterText && visibleTags.length === 0 ? (
                        <SidePanelFilterEmptyState
                            title={t('side_panel.tags_section.no_results')}
                            clearLabel={t('side_panel.tags_section.clear')}
                            onClearFilter={() => setFilterText('')}
                        />
                    ) : visibleTags.length > 0 ? (
                        <Accordion
                            type="single"
                            collapsible
                            className="flex w-full flex-col gap-1"
                            value={openedTagId}
                            onValueChange={setOpenedTagId}
                        >
                            {visibleTags.map((tag) => (
                                <TagListItem
                                    key={tag.id}
                                    tag={tag}
                                    tags={tags}
                                    groups={
                                        indexed.groupsByTagId.get(tag.id) ?? []
                                    }
                                    count={
                                        indexed.countByTagId.get(tag.id) ?? 0
                                    }
                                    readonly={readonly ?? false}
                                    editing={
                                        editor?.mode === 'rename' &&
                                        editor.tagId === tag.id
                                    }
                                    draftName={
                                        editor?.mode === 'rename' &&
                                        editor.tagId === tag.id
                                            ? editor.value
                                            : tag.name
                                    }
                                    onDraftNameChange={(value) =>
                                        setEditor({
                                            mode: 'rename',
                                            tagId: tag.id,
                                            value,
                                        })
                                    }
                                    onStartRename={() =>
                                        setEditor({
                                            mode: 'rename',
                                            tagId: tag.id,
                                            value: tag.name,
                                        })
                                    }
                                    onCommitRename={(name) =>
                                        updateTag(tag.id, { name }).then(
                                            (renamed) => {
                                                if (renamed) {
                                                    setEditor(null);
                                                }

                                                return renamed;
                                            }
                                        )
                                    }
                                    onCancelRename={() => setEditor(null)}
                                    onDelete={() => {
                                        void removeTags([tag.id]);
                                        setEditor((current) =>
                                            current?.mode === 'rename' &&
                                            current.tagId === tag.id
                                                ? null
                                                : current
                                        );
                                    }}
                                    onLocate={locate}
                                    onRemoveAssignment={(assignmentIds) => {
                                        void removeTagAssignments(
                                            assignmentIds
                                        );
                                    }}
                                />
                            ))}
                        </Accordion>
                    ) : null}
                </ScrollArea>
            </div>
            <CreateTagDialog
                open={createDialogOpen}
                onOpenChange={setCreateDialogOpen}
                submitMode="add"
            />
        </section>
    );
};
