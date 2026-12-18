import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import type { FilterGroup } from '@/lib/domain/filter-expression';
import type { Area } from '@/lib/domain/area';
import type { EditorSchemaOption } from '@/lib/domain/editor-filter-eligibility';
import type { DiagramTag } from '@/lib/domain/diagram-tag';
import type { DiagramSavedFilter } from '@/lib/domain/diagram-saved-filter';
import { hasActiveFilter } from '@/lib/domain/filter-expression';
import type { FilterNormalizationScope } from '@/lib/domain/filter-expression';
import { ExportFilterControl } from './export-filter-control';
import type { ExportFilterTriggerVariant } from './export-filter-control';
import {
    exportFilterBlockMessageKey,
    type ExportFilterSelection,
} from './export-filter-selection';
import type { UseExportFilterSessionResult } from './use-export-filter-session';

export interface ExportWizardStructuralFilterProps {
    readonly variant: ExportFilterTriggerVariant;
    readonly session: UseExportFilterSessionResult;
    readonly editorExpression: FilterGroup;
    readonly tags: readonly DiagramTag[];
    readonly areas: readonly Area[];
    readonly schemas: readonly EditorSchemaOption[];
    readonly savedFilters: readonly DiagramSavedFilter[];
    readonly scope: FilterNormalizationScope;
    readonly onPopoverOpenChange?: (open: boolean) => void;
    readonly onApplySelection: (selection: ExportFilterSelection) => void;
}

export const ExportWizardStructuralFilter: React.FC<
    ExportWizardStructuralFilterProps
> = ({
    variant,
    session,
    editorExpression,
    tags,
    areas,
    schemas,
    savedFilters,
    scope,
    onPopoverOpenChange,
    onApplySelection,
}) => {
    const { t } = useTranslation();

    const blockMessage = useMemo(() => {
        const reason = session.projectionResult.blockReason;

        if (!reason) {
            return null;
        }

        return t(exportFilterBlockMessageKey(reason));
    }, [session.projectionResult.blockReason, t]);

    return (
        <ExportFilterControl
            variant={variant}
            committed={session.committed}
            customDraft={session.customDraft}
            tags={tags}
            areas={areas}
            schemas={schemas}
            savedFilters={savedFilters}
            scope={scope}
            filterActive={session.projectionResult.filterActive}
            currentDisabled={!hasActiveFilter(editorExpression)}
            savedDisabled={savedFilters.length === 0}
            canUseCustomDraft={session.canUseCustomDraft}
            blockMessage={blockMessage}
            onEnsureCustomDraft={session.ensureCustomDraft}
            onCustomDraftChange={session.setCustomDraft}
            onApplySelection={onApplySelection}
            onApplyCustomDraft={session.applyCustomDraftExplicitly}
            onPopoverOpenChange={onPopoverOpenChange}
        />
    );
};
