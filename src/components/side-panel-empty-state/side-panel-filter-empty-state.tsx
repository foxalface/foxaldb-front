import React from 'react';
import {
    SidePanelEmptyState,
    sidePanelEmptyStateIcon,
    type SidePanelEmptyStateProps,
} from './side-panel-empty-state';
import {
    sidePanelFilterClearButtonClassName,
    sidePanelFilterClearButtonIcon,
} from './side-panel-filter-clear-action';

export interface SidePanelFilterEmptyStateProps extends Pick<
    SidePanelEmptyStateProps,
    | 'title'
    | 'description'
    | 'className'
    | 'titleClassName'
    | 'icon'
    | 'compact'
> {
    clearLabel: string;
    onClearFilter: () => void;
}

export const SidePanelFilterEmptyState: React.FC<
    SidePanelFilterEmptyStateProps
> = ({
    title,
    description,
    clearLabel,
    onClearFilter,
    className,
    titleClassName,
    icon = sidePanelEmptyStateIcon,
    compact = false,
}) => (
    <SidePanelEmptyState
        title={title}
        description={description}
        className={className}
        titleClassName={titleClassName}
        icon={icon}
        compact={compact}
        secondaryAction={{
            label: clearLabel,
            onClick: onClearFilter,
            icon: sidePanelFilterClearButtonIcon,
            variant: 'outline',
            className: sidePanelFilterClearButtonClassName,
        }}
    />
);
