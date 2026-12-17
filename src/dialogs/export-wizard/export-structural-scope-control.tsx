import React, { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { AlertTriangle } from 'lucide-react';
import { FilterQueryBuilder } from '@/components/filter-query-builder/filter-query-builder';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/select/select';
import { Tabs, TabsList, TabsTrigger } from '@/components/tabs/tabs';
import type { Area } from '@/lib/domain/area';
import type { EditorSchemaOption } from '@/lib/domain/editor-filter-eligibility';
import type { DiagramTag } from '@/lib/domain/diagram-tag';
import type { DiagramSavedFilter } from '@/lib/domain/diagram-saved-filter';
import { savedFilterCanBeApplied } from '@/lib/domain/diagram-saved-filter';
import {
    cloneFilterExpression,
    emptyFilterGroup,
    filterNormalizationScopeFromDiagram,
    type FilterGroup,
} from '@/lib/domain/filter-expression';
import type { Diagram } from '@/lib/domain/diagram';

export type ExportFilterSelection =
    | { readonly kind: 'all' }
    | { readonly kind: 'current' }
    | { readonly kind: 'custom'; readonly expression: FilterGroup }
    | { readonly kind: 'saved'; readonly savedFilterId: string };

interface ExportStructuralScopeControlProps {
    selection: ExportFilterSelection;
    editorExpression: FilterGroup;
    tags: readonly DiagramTag[];
    areas: readonly Area[];
    schemas: readonly EditorSchemaOption[];
    savedFilters: readonly DiagramSavedFilter[];
    diagram: Pick<Diagram, 'tags' | 'areas' | 'tables' | 'databaseType'>;
    onChange: (selection: ExportFilterSelection) => void;
}

export const ExportStructuralScopeControl: React.FC<
    ExportStructuralScopeControlProps
> = ({
    selection,
    editorExpression,
    tags,
    areas,
    schemas,
    savedFilters,
    diagram,
    onChange,
}) => {
    const { t } = useTranslation();

    const handleKindChange = useCallback(
        (value: string) => {
            if (value === 'all') {
                onChange({ kind: 'all' });
                return;
            }

            if (value === 'current') {
                onChange({ kind: 'current' });
                return;
            }

            if (value === 'saved') {
                if (selection.kind === 'saved') {
                    return;
                }

                onChange({
                    kind: 'saved',
                    savedFilterId: savedFilters[0]?.id ?? '',
                });
                return;
            }

            if (value !== 'custom' || selection.kind === 'custom') {
                return;
            }

            onChange({
                kind: 'custom',
                expression: cloneFilterExpression(
                    selection.kind === 'current'
                        ? editorExpression
                        : emptyFilterGroup()
                ),
            });
        },
        [editorExpression, onChange, savedFilters, selection.kind]
    );
    const scope = filterNormalizationScopeFromDiagram(diagram);
    const selectedSaved =
        selection.kind === 'saved'
            ? (savedFilters.find(
                  (filter) => filter.id === selection.savedFilterId
              ) ?? null)
            : null;
    const savedMissing = selection.kind === 'saved' && selectedSaved === null;
    const savedInvalid =
        selectedSaved !== null &&
        !savedFilterCanBeApplied(selectedSaved, scope);

    return (
        <div
            className="flex flex-col gap-3"
            data-testid="export-structural-scope"
        >
            <div className="flex flex-col gap-2">
                <p className="text-sm font-medium">
                    {t('export_wizard.scope.label')}
                </p>
                <Tabs value={selection.kind} onValueChange={handleKindChange}>
                    <TabsList aria-label={t('export_wizard.scope.label')}>
                        <TabsTrigger
                            value="all"
                            data-testid="export-structural-scope-all"
                        >
                            {t('export_wizard.scope.all')}
                        </TabsTrigger>
                        <TabsTrigger
                            value="current"
                            data-testid="export-structural-scope-current"
                        >
                            {t('export_wizard.scope.current')}
                        </TabsTrigger>
                        <TabsTrigger
                            value="custom"
                            data-testid="export-structural-scope-custom"
                        >
                            {t('export_wizard.scope.custom')}
                        </TabsTrigger>
                        <TabsTrigger
                            value="saved"
                            data-testid="export-structural-scope-saved"
                        >
                            {t('export_wizard.scope.saved')}
                        </TabsTrigger>
                    </TabsList>
                </Tabs>
                <p className="text-xs text-muted-foreground">
                    {selection.kind === 'current'
                        ? t('export_wizard.scope.current_hint')
                        : selection.kind === 'custom'
                          ? t('export_wizard.scope.custom_hint')
                          : selection.kind === 'saved'
                            ? savedMissing
                                ? t('export_wizard.scope.saved_missing')
                                : savedInvalid
                                  ? t('export_wizard.scope.saved_invalid')
                                  : t('export_wizard.scope.saved_hint')
                            : t('export_wizard.scope.all_hint')}
                </p>
            </div>
            {selection.kind === 'saved' ? (
                <div className="flex flex-col gap-2">
                    <Select
                        value={selectedSaved?.id ?? ''}
                        onValueChange={(savedFilterId) =>
                            onChange({ kind: 'saved', savedFilterId })
                        }
                    >
                        <SelectTrigger
                            className="h-8 text-xs"
                            aria-label={t('export_wizard.scope.saved')}
                            data-testid="export-structural-scope-saved-filter"
                        >
                            <SelectValue
                                placeholder={t(
                                    'export_wizard.scope.saved_placeholder'
                                )}
                            />
                        </SelectTrigger>
                        <SelectContent>
                            {savedFilters.map((filter) => (
                                <SelectItem key={filter.id} value={filter.id}>
                                    <span className="flex items-center gap-2">
                                        {filter.name}
                                        {savedFilterCanBeApplied(
                                            filter,
                                            scope
                                        ) ? null : (
                                            <AlertTriangle
                                                className="size-3.5 text-amber-600 dark:text-amber-500"
                                                aria-hidden="true"
                                            />
                                        )}
                                    </span>
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            ) : null}
            {selection.kind === 'current' ? (
                <FilterQueryBuilder
                    expression={editorExpression}
                    tags={tags}
                    areas={areas}
                    schemas={schemas}
                    readOnly
                    onChange={() => undefined}
                />
            ) : null}
            {selection.kind === 'custom' ? (
                <FilterQueryBuilder
                    expression={selection.expression}
                    tags={tags}
                    areas={areas}
                    schemas={schemas}
                    onChange={(expression) =>
                        onChange({ kind: 'custom', expression })
                    }
                />
            ) : null}
        </div>
    );
};
