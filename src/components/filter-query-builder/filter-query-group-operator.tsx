import React from 'react';
import { useTranslation } from 'react-i18next';
import { ToggleGroup, ToggleGroupItem } from '@/components/toggle/toggle-group';
import type { FilterGroupOperator } from '@/lib/domain/filter-expression';
import { cn } from '@/lib/utils';

const itemClassName =
    'h-8 rounded-none px-2 text-xs shadow-none hover:bg-muted hover:text-foreground data-[state=on]:bg-secondary data-[state=on]:text-secondary-foreground';

export const FilterQueryGroupOperator: React.FC<{
    groupId: string;
    value: FilterGroupOperator;
    disabled?: boolean;
    onChange: (value: FilterGroupOperator) => void;
}> = ({ groupId, value, disabled = false, onChange }) => {
    const { t } = useTranslation();

    return (
        <ToggleGroup
            type="single"
            value={value}
            disabled={disabled}
            onValueChange={(next) => {
                if (next === 'and' || next === 'or') {
                    onChange(next);
                }
            }}
            aria-label={t('side_panel.filters_section.query.group_operator')}
            data-testid={`filter-query-group-operator-${groupId}`}
            className="h-8 shrink-0 gap-0 overflow-hidden rounded-md border border-input bg-background"
        >
            <ToggleGroupItem
                value="and"
                className={cn(itemClassName, 'rounded-l-md')}
                data-testid={`filter-query-operator-${groupId}-and`}
            >
                {t('side_panel.filters_section.query.operator_group.and')}
            </ToggleGroupItem>
            <ToggleGroupItem
                value="or"
                className={cn(itemClassName, 'rounded-r-md')}
                data-testid={`filter-query-operator-${groupId}-or`}
            >
                {t('side_panel.filters_section.query.operator_group.or')}
            </ToggleGroupItem>
        </ToggleGroup>
    );
};
