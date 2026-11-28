import React, { useMemo, useState } from 'react';
import { PanelLeftOpen } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/button/button';
import { SidePanelAddButton } from '@/components/side-panel/side-panel-add-button';
import { Input } from '@/components/input/input';
import { TagChip } from '@/components/tag-chip/tag-chip';
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from '@/components/tooltip/tooltip';
import { useChartDB } from '@/hooks/use-chartdb';
import { useLayout } from '@/hooks/use-layout';
import { useCreateTagDialogHost } from '@/dialogs/create-tag-dialog/create-tag-dialog-host-context';
import { tagNameComparisonKey } from '@/lib/domain/tag-name';
import type { TagTargetType } from '@/lib/domain/diagram-tag';
import { generateId } from '@/lib/utils';
import { TagSelectorEmptyState } from './tag-selector-empty-state';

export interface TagSelectorProps {
    targetType: TagTargetType;
    targetId: string;
    disabled?: boolean;
    onDismiss?: () => void;
}

const stopMenuEvent = (event: React.SyntheticEvent) => {
    event.stopPropagation();
};

export const TagSelector: React.FC<TagSelectorProps> = ({
    targetType,
    targetId,
    disabled = false,
    onDismiss,
}) => {
    const { t } = useTranslation();
    const { openTagsPanel } = useLayout();
    const { openCreateAndAssignTagDialog } = useCreateTagDialogHost();
    const {
        currentDiagram,
        tagAssignments,
        addTagAssignments,
        removeTagAssignments,
    } = useChartDB();
    const tags = useMemo(
        () => currentDiagram.tags ?? [],
        [currentDiagram.tags]
    );
    const [search, setSearch] = useState('');

    const visibleTags = useMemo(() => {
        const query = tagNameComparisonKey(search);
        const sorted = [...tags].sort((left, right) =>
            left.name.localeCompare(right.name)
        );

        if (query.length === 0) {
            return sorted;
        }

        return sorted.filter((tag) =>
            tagNameComparisonKey(tag.name).includes(query)
        );
    }, [search, tags]);

    const assignmentIdsByTagId = useMemo(() => {
        const idsByTagId = new Map<string, string[]>();

        for (const assignment of tagAssignments) {
            if (
                assignment.targetType !== targetType ||
                assignment.targetId !== targetId
            ) {
                continue;
            }

            const ids = idsByTagId.get(assignment.tagId) ?? [];
            ids.push(assignment.id);
            idsByTagId.set(assignment.tagId, ids);
        }

        return idsByTagId;
    }, [tagAssignments, targetId, targetType]);

    const toggleAssignment = (tagId: string) => {
        if (disabled) {
            return;
        }

        const existingIds = assignmentIdsByTagId.get(tagId) ?? [];

        if (existingIds.length > 0) {
            void removeTagAssignments(existingIds);
            return;
        }

        void addTagAssignments([
            {
                id: generateId(),
                tagId,
                targetType,
                targetId,
            },
        ]);
    };

    const openTagsSidePanel = () => {
        openTagsPanel();
        onDismiss?.();
    };

    const openCreateDialog = () => {
        openCreateAndAssignTagDialog({ targetType, targetId });
    };

    return (
        <div
            className="flex w-64 flex-col gap-2 p-2"
            onClick={stopMenuEvent}
            onPointerDown={stopMenuEvent}
        >
            <div className="flex items-center gap-2">
                <Tooltip>
                    <TooltipTrigger asChild>
                        <span>
                            <Button
                                type="button"
                                variant="ghost"
                                className="size-8 p-0"
                                aria-label={t('tags.open_tags_panel')}
                                onClick={openTagsSidePanel}
                            >
                                <PanelLeftOpen className="size-4" aria-hidden />
                            </Button>
                        </span>
                    </TooltipTrigger>
                    <TooltipContent>{t('tags.open_tags_panel')}</TooltipContent>
                </Tooltip>
                <div className="min-w-0 flex-1">
                    <Input
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        onKeyDown={stopMenuEvent}
                        placeholder={t('tags.search')}
                        aria-label={t('tags.search')}
                        className="h-8 w-full focus-visible:ring-0"
                    />
                </div>
                {!disabled ? (
                    <SidePanelAddButton
                        label={t('tags.create_tag')}
                        onClick={(event) => {
                            stopMenuEvent(event);
                            openCreateDialog();
                        }}
                    />
                ) : null}
            </div>
            {tags.length === 0 ? (
                <TagSelectorEmptyState
                    title={t('tags.empty_state.title')}
                    description={t('tags.empty_state.description')}
                />
            ) : visibleTags.length === 0 ? (
                <TagSelectorEmptyState
                    title={t('tags.no_results')}
                    description={t('tags.empty_state.search_description')}
                />
            ) : (
                <ul
                    className="flex max-h-48 list-none flex-wrap items-start gap-2 overflow-y-auto p-0.5"
                    role="presentation"
                >
                    {visibleTags.map((tag) => {
                        const assigned =
                            (assignmentIdsByTagId.get(tag.id) ?? []).length > 0;
                        return (
                            <li key={tag.id} className="max-w-full">
                                <TagChip
                                    label={tag.name}
                                    checked={assigned}
                                    disabled={disabled}
                                    onCheckedChange={() =>
                                        toggleAssignment(tag.id)
                                    }
                                />
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
};
