import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { TooltipProvider } from '@/components/tooltip/tooltip';
import type { Area } from '@/lib/domain/area';
import type { EditorSchemaOption } from '@/lib/domain/editor-filter-eligibility';
import type { DiagramTag } from '@/lib/domain/diagram-tag';
import {
    listMissingFilterReferences,
    type FilterGroup,
} from '@/lib/domain/filter-expression';
import { isFilterExpressionSupported } from '@/lib/domain/filter-evaluation';
import { FilterQueryFoldoutProvider } from './filter-query-foldout-context';
import { FilterQueryGroup } from './filter-query-group';

import type { FilterQueryEmptyStatePresentation } from './filter-query-empty-state';

export interface FilterQueryBuilderProps {
    expression: FilterGroup;
    onChange: (expression: FilterGroup) => void;
    tags: readonly DiagramTag[];
    areas: readonly Area[];
    schemas: readonly EditorSchemaOption[];
    readOnly?: boolean;
    highlightMissingReferences?: boolean;
    presentation?: FilterQueryEmptyStatePresentation;
}

export const FilterQueryBuilder: React.FC<FilterQueryBuilderProps> = ({
    expression,
    onChange,
    tags,
    areas,
    schemas,
    readOnly = false,
    highlightMissingReferences = false,
    presentation = 'sidebar',
}) => {
    const { t } = useTranslation();
    const missingConditionIds = useMemo(() => {
        if (!highlightMissingReferences) {
            return undefined;
        }

        const references = listMissingFilterReferences(expression, {
            tagIds: new Set(tags.map((tag) => tag.id)),
            areaIds: new Set(areas.map((area) => area.id)),
            schemaIds: new Set(schemas.map((schema) => schema.id)),
        });

        return new Set(references.map((reference) => reference.conditionId));
    }, [areas, expression, highlightMissingReferences, schemas, tags]);
    const [changeRejected, setChangeRejected] = useState(false);
    const expressionTooComplex = !isFilterExpressionSupported(expression);
    const applyChange = (next: FilterGroup) => {
        if (!isFilterExpressionSupported(next)) {
            setChangeRejected(true);
            return;
        }

        if (changeRejected) {
            setChangeRejected(false);
        }

        onChange(next);
    };

    return (
        <TooltipProvider>
            <FilterQueryFoldoutProvider>
                <div
                    className={
                        presentation === 'popover'
                            ? 'flex min-h-full flex-col gap-2'
                            : 'flex flex-col gap-2 pt-2'
                    }
                >
                    {expressionTooComplex || changeRejected ? (
                        <p
                            className="text-xs text-muted-foreground"
                            data-testid="filter-query-too-complex"
                        >
                            {t('side_panel.filters_section.query.too_complex')}
                        </p>
                    ) : null}
                    <FilterQueryGroup
                        root={expression}
                        group={expression}
                        depth={0}
                        tags={tags}
                        areas={areas}
                        schemas={schemas}
                        readOnly={readOnly}
                        missingConditionIds={missingConditionIds}
                        presentation={presentation}
                        onChange={applyChange}
                    />
                </div>
            </FilterQueryFoldoutProvider>
        </TooltipProvider>
    );
};
