import React from 'react';
import { FiSlash } from 'react-icons/fi';
import { Button } from '@/components/button/button';
import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from '@/components/empty/empty';
import {
    sidePanelEmptyStateClassName,
    sidePanelEmptyStateIcon,
} from '@/components/side-panel-empty-state/side-panel-empty-state';
import { cn } from '@/lib/utils';

const emptyActionButtonClassName = 'h-8 w-full gap-1.5 font-normal';

export type FilterQueryEmptyStatePresentation = 'sidebar' | 'popover';

export const FilterQueryEmptyState: React.FC<{
    title: string;
    description: string;
    addConditionLabel: string;
    addGroupLabel: string;
    onAddCondition?: () => void;
    onAddGroup?: () => void;
    presentation?: FilterQueryEmptyStatePresentation;
}> = ({
    title,
    description,
    addConditionLabel,
    addGroupLabel,
    onAddCondition,
    onAddGroup,
    presentation = 'sidebar',
}) => {
    const showActions = onAddCondition ?? onAddGroup;
    const isPopover = presentation === 'popover';

    return (
        <div
            className={cn(
                'flex flex-col items-center justify-center',
                isPopover
                    ? 'min-h-0 flex-1 px-2 py-3'
                    : cn('flex-1 space-y-1', sidePanelEmptyStateClassName)
            )}
        >
            <Empty
                className={
                    isPopover
                        ? 'flex-none gap-4 border-0 p-0 md:p-0'
                        : undefined
                }
            >
                <EmptyHeader>
                    <EmptyMedia variant="default">
                        {isPopover ? (
                            <FiSlash
                                className="size-10"
                                strokeWidth={1.25}
                                aria-hidden="true"
                            />
                        ) : (
                            sidePanelEmptyStateIcon
                        )}
                    </EmptyMedia>
                    <EmptyTitle>{title}</EmptyTitle>
                    <EmptyDescription>{description}</EmptyDescription>
                </EmptyHeader>
                {showActions ? (
                    <EmptyContent className="w-full max-w-xs gap-2">
                        {onAddCondition ? (
                            <Button
                                type="button"
                                variant="outline"
                                className={emptyActionButtonClassName}
                                onClick={onAddCondition}
                            >
                                {addConditionLabel}
                            </Button>
                        ) : null}
                        {onAddGroup ? (
                            <Button
                                type="button"
                                variant="outline"
                                className={emptyActionButtonClassName}
                                onClick={onAddGroup}
                            >
                                {addGroupLabel}
                            </Button>
                        ) : null}
                    </EmptyContent>
                ) : (
                    <EmptyContent />
                )}
            </Empty>
        </div>
    );
};
