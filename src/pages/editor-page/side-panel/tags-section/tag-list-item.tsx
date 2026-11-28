import React, { useState } from 'react';
import {
    CircleDotDashed,
    EllipsisVertical,
    Pencil,
    Trash2,
    Unlink,
    View,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/accordion/accordion';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/dropdown-menu/dropdown-menu';
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from '@/components/tooltip/tooltip';
import { getSidePanelEntityTypeIcon } from '@/components/side-panel/side-panel-entity-type-icons';
import { ListItemHeaderButton } from '@/pages/editor-page/side-panel/list-item-header-button/list-item-header-button';
import {
    SIDE_PANEL_ACTION_MENU_DESTRUCTIVE_ICON_CLASS,
    SIDE_PANEL_ACTION_MENU_ICON_CLASS,
    SIDE_PANEL_ACTION_MENU_ITEM_CLASS,
} from '@/pages/editor-page/side-panel/side-panel-action-menu';
import type { DiagramTag } from '@/lib/domain/diagram-tag';
import type {
    TagAssignmentGroup,
    TagAssignmentGroupKind,
    TagAssignmentTarget,
} from '@/lib/domain/tag-assignment-index';
import { TagDeleteDialog } from './tag-delete-dialog';
import { TagNameField } from './tag-name-field';

export interface TagListItemProps {
    tag: DiagramTag;
    tags: readonly DiagramTag[];
    groups: readonly TagAssignmentGroup[];
    count: number;
    readonly: boolean;
    editing: boolean;
    draftName: string;
    onDraftNameChange: (value: string) => void;
    onStartRename: () => void;
    onCommitRename: (name: string) => void | Promise<boolean>;
    onCancelRename: () => void;
    onDelete: () => void;
    onLocate: (target: TagAssignmentTarget) => void;
    onRemoveAssignment: (assignmentIds: string[]) => void;
}

const groupLabelKey = (
    kind: TagAssignmentGroupKind
):
    | 'side_panel.tags_section.groups.tables'
    | 'side_panel.tags_section.groups.views'
    | 'side_panel.tags_section.groups.fields'
    | 'side_panel.tags_section.groups.relationships' => {
    if (kind === 'table') {
        return 'side_panel.tags_section.groups.tables';
    }

    if (kind === 'view') {
        return 'side_panel.tags_section.groups.views';
    }

    if (kind === 'field') {
        return 'side_panel.tags_section.groups.fields';
    }

    return 'side_panel.tags_section.groups.relationships';
};

const TargetIcon: React.FC<{ kind: TagAssignmentGroupKind }> = ({ kind }) => {
    const Icon =
        kind === 'view'
            ? View
            : getSidePanelEntityTypeIcon(
                  kind === 'table'
                      ? 'table'
                      : kind === 'field'
                        ? 'field'
                        : 'relationship'
              );

    return (
        <Icon
            className="size-3.5 shrink-0 text-muted-foreground"
            aria-hidden="true"
        />
    );
};

export const TagListItem: React.FC<TagListItemProps> = ({
    tag,
    tags,
    groups,
    count,
    readonly,
    editing,
    draftName,
    onDraftNameChange,
    onStartRename,
    onCommitRename,
    onCancelRename,
    onDelete,
    onLocate,
    onRemoveAssignment,
}) => {
    const { t } = useTranslation();
    const [confirmOpen, setConfirmOpen] = useState(false);
    const countLabel =
        count === 0
            ? t('side_panel.tags_section.unused')
            : count === 1
              ? t('side_panel.tags_section.assignment_count_one')
              : t('side_panel.tags_section.assignment_count_other', { count });

    const requestDelete = () => {
        if (count > 0) {
            setConfirmOpen(true);
            return;
        }

        onDelete();
    };

    return (
        <AccordionItem value={tag.id} className="border-none">
            <div className="w-full rounded-md border border-border">
                <AccordionTrigger
                    className="w-full rounded-md px-2 py-0 hover:bg-accent hover:no-underline data-[state=open]:rounded-b-none"
                    asChild
                >
                    <div className="group flex h-11 flex-1 items-center justify-between gap-1 overflow-hidden">
                        {editing ? (
                            <TagNameField
                                inputId={`tag-rename-${tag.id}`}
                                value={draftName}
                                tags={tags}
                                excludeTagId={tag.id}
                                onChange={onDraftNameChange}
                                onCommit={onCommitRename}
                                onCancel={onCancelRename}
                            />
                        ) : (
                            <div className="min-w-0 flex-1 truncate px-1 text-sm">
                                {tag.name}
                            </div>
                        )}
                        {!editing ? (
                            <div className="flex shrink-0 items-center">
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <span
                                            className="px-1 text-xs tabular-nums text-muted-foreground"
                                            aria-label={countLabel}
                                        >
                                            {count}
                                        </span>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        {countLabel}
                                    </TooltipContent>
                                </Tooltip>
                                {!readonly ? (
                                    <DropdownMenu>
                                        <DropdownMenuTrigger
                                            aria-label={t(
                                                'side_panel.tags_section.actions'
                                            )}
                                            onClick={(event) =>
                                                event.stopPropagation()
                                            }
                                        >
                                            <ListItemHeaderButton>
                                                <EllipsisVertical />
                                            </ListItemHeaderButton>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent
                                            className="w-fit min-w-40"
                                            onClick={(event) =>
                                                event.stopPropagation()
                                            }
                                        >
                                            <DropdownMenuGroup>
                                                <DropdownMenuItem
                                                    className={
                                                        SIDE_PANEL_ACTION_MENU_ITEM_CLASS
                                                    }
                                                    onClick={(event) => {
                                                        event.stopPropagation();
                                                        onStartRename();
                                                    }}
                                                >
                                                    <Pencil
                                                        className={
                                                            SIDE_PANEL_ACTION_MENU_ICON_CLASS
                                                        }
                                                    />
                                                    {t(
                                                        'side_panel.tags_section.rename'
                                                    )}
                                                </DropdownMenuItem>
                                                <DropdownMenuItem
                                                    className={`${SIDE_PANEL_ACTION_MENU_ITEM_CLASS} !text-red-700`}
                                                    onClick={(event) => {
                                                        event.stopPropagation();
                                                        requestDelete();
                                                    }}
                                                >
                                                    <Trash2
                                                        className={
                                                            SIDE_PANEL_ACTION_MENU_DESTRUCTIVE_ICON_CLASS
                                                        }
                                                    />
                                                    {t(
                                                        'side_panel.tags_section.delete'
                                                    )}
                                                </DropdownMenuItem>
                                            </DropdownMenuGroup>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                ) : null}
                            </div>
                        ) : null}
                    </div>
                </AccordionTrigger>
                <AccordionContent className="px-2 pb-2">
                    {groups.length === 0 ? (
                        <p className="px-1 py-2 text-xs text-muted-foreground">
                            {t('side_panel.tags_section.no_assignments')}
                        </p>
                    ) : (
                        <div className="flex flex-col gap-2">
                            {groups.map((group) => (
                                <div
                                    key={group.kind}
                                    className="flex flex-col gap-0.5"
                                >
                                    <p className="px-1 text-xs font-medium text-muted-foreground">
                                        {t(groupLabelKey(group.kind))}
                                    </p>
                                    <ul className="flex flex-col">
                                        {group.targets.map((target) => (
                                            <li
                                                key={target.key}
                                                className="flex items-center gap-1 rounded-sm px-1 py-0.5 hover:bg-accent"
                                            >
                                                <TargetIcon
                                                    kind={target.kind}
                                                />
                                                <span className="min-w-0 flex-1 truncate text-xs">
                                                    {target.label}
                                                </span>
                                                <ListItemHeaderButton
                                                    asChild={false}
                                                    aria-label={t(
                                                        'side_panel.tags_section.locate',
                                                        { name: target.label }
                                                    )}
                                                    onClick={(event) => {
                                                        event.stopPropagation();
                                                        onLocate(target);
                                                    }}
                                                >
                                                    <CircleDotDashed />
                                                </ListItemHeaderButton>
                                                {!readonly ? (
                                                    <ListItemHeaderButton
                                                        asChild={false}
                                                        aria-label={t(
                                                            'side_panel.tags_section.remove_assignment',
                                                            {
                                                                name: target.label,
                                                            }
                                                        )}
                                                        className="!text-slate-500"
                                                        onClick={(event) => {
                                                            event.stopPropagation();
                                                            onRemoveAssignment(
                                                                target.assignmentIds
                                                            );
                                                        }}
                                                    >
                                                        <Unlink />
                                                    </ListItemHeaderButton>
                                                ) : null}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    )}
                </AccordionContent>
            </div>
            <TagDeleteDialog
                open={confirmOpen}
                name={tag.name}
                assignmentCount={count}
                onOpenChange={setConfirmOpen}
                onConfirm={onDelete}
            />
        </AccordionItem>
    );
};
