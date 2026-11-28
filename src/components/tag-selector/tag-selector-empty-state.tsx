import React from 'react';
import { Tags } from 'lucide-react';
import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from '@/components/empty/empty';

export interface TagSelectorEmptyStateProps {
    title: string;
    description?: string;
}

export const TagSelectorEmptyState: React.FC<TagSelectorEmptyStateProps> = ({
    title,
    description,
}) => (
    <Empty className="border-0 p-2">
        <EmptyHeader className="gap-1">
            <EmptyMedia variant="default">
                <Tags className="size-8 text-muted-foreground" aria-hidden />
            </EmptyMedia>
            <EmptyTitle className="text-sm font-medium">{title}</EmptyTitle>
            {description?.trim() ? (
                <EmptyDescription className="text-center text-xs text-muted-foreground">
                    {description}
                </EmptyDescription>
            ) : null}
        </EmptyHeader>
        <EmptyContent />
    </Empty>
);
