import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { AlertTriangle } from 'lucide-react';
import { badgeVariants } from '@/components/badge/badge-variants';
import { Label } from '@/components/label/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/select/select';
import { TooltipProvider } from '@/components/tooltip/tooltip';
import { ExportInlineLoadingSkeleton } from '../export-inline-loading-skeleton';
import {
    isLegacyLaravelVersion,
    LARAVEL_VERSIONS,
    laravelVersionBadge,
    type LaravelVersion,
    type LaravelVersionBadge,
} from '@/lib/api/diagram-laravel-export';
import type { LaravelExportErrorCode } from '@/lib/laravel-export/resolve-laravel-export-error-code';
import { ExportWizardCheckboxOption } from '../export-wizard-checkbox-option';
import { cn } from '@/lib/utils';

interface ExportLaravelOptionsStepProps {
    laravelVersion: LaravelVersion;
    includeIndexes: boolean;
    includeForeignKeys: boolean;
    isExporting: boolean;
    errorCode: LaravelExportErrorCode | null;
    onLaravelVersionChange: (version: LaravelVersion) => void;
    onIncludeIndexesChange: (includeIndexes: boolean) => void;
    onIncludeForeignKeysChange: (includeForeignKeys: boolean) => void;
}

const versionBadgeClassName = (badge: LaravelVersionBadge): string =>
    badge === 'recommended'
        ? 'border-emerald-600/30 bg-emerald-500/10 px-1.5 py-0 text-[10px] font-medium text-emerald-800 shadow-none hover:bg-emerald-500/10 dark:border-emerald-400/30 dark:text-emerald-300'
        : 'border-amber-600/30 bg-amber-500/10 px-1.5 py-0 text-[10px] font-medium text-amber-800 shadow-none hover:bg-amber-500/10 dark:border-amber-400/30 dark:text-amber-300';

const LaravelVersionBadgeLabel: React.FC<{
    badge: LaravelVersionBadge;
    label: string;
}> = ({ badge, label }) => (
    <span
        className={cn(
            badgeVariants({ variant: 'outline' }),
            versionBadgeClassName(badge)
        )}
        data-testid={`laravel-version-badge-${badge}`}
    >
        {label}
    </span>
);

export const ExportLaravelOptionsStep: React.FC<
    ExportLaravelOptionsStepProps
> = ({
    laravelVersion,
    includeIndexes,
    includeForeignKeys,
    isExporting,
    errorCode,
    onLaravelVersionChange,
    onIncludeIndexesChange,
    onIncludeForeignKeysChange,
}) => {
    const { t } = useTranslation();

    const errorMessage = useMemo(() => {
        if (!errorCode) {
            return null;
        }

        switch (errorCode) {
            case 'unauthenticated':
                return t(
                    'export_wizard.laravel.options_step.error_unauthenticated'
                );
            case 'forbidden':
                return t('export_wizard.laravel.options_step.error_forbidden');
            case 'not_found':
                return t('export_wizard.laravel.options_step.error_not_found');
            case 'empty':
                return t('export_wizard.laravel.options_step.error_empty');
            case 'invalid':
                return t('export_wizard.laravel.options_step.error_invalid');
            case 'network':
                return t('export_wizard.laravel.options_step.error_network');
            default:
                return t('export_wizard.laravel.options_step.error');
        }
    }, [errorCode, t]);

    const badgeLabel = (badge: LaravelVersionBadge): string =>
        badge === 'recommended'
            ? t('export_wizard.laravel.options_step.version_recommended')
            : t('export_wizard.laravel.options_step.version_legacy');

    const showLegacyWarning = isLegacyLaravelVersion(laravelVersion);

    return (
        <TooltipProvider>
            <div
                className="flex flex-col gap-4 py-1"
                data-testid="export-laravel-options-step"
            >
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                        <Label htmlFor="laravel-version" className="shrink-0">
                            {t(
                                'export_wizard.laravel.options_step.laravel_version'
                            )}
                        </Label>
                        <Select
                            value={laravelVersion}
                            onValueChange={(value) =>
                                onLaravelVersionChange(value as LaravelVersion)
                            }
                            disabled={isExporting}
                        >
                            <SelectTrigger
                                id="laravel-version"
                                className="h-9 w-auto min-w-[9.5rem] max-w-full [&>span]:line-clamp-none [&>span]:flex [&>span]:min-w-0 [&>span]:items-center [&>span]:gap-1.5 [&>span]:overflow-visible"
                                data-testid="laravel-version-select"
                            >
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {LARAVEL_VERSIONS.map((version) => {
                                    const badge = laravelVersionBadge(version);

                                    return (
                                        <SelectItem
                                            key={version}
                                            value={version}
                                            textValue={version}
                                            data-testid={`laravel-version-${version}`}
                                        >
                                            <span className="flex items-center gap-1.5">
                                                <span>{version}</span>
                                                {badge ? (
                                                    <LaravelVersionBadgeLabel
                                                        badge={badge}
                                                        label={badgeLabel(
                                                            badge
                                                        )}
                                                    />
                                                ) : null}
                                            </span>
                                        </SelectItem>
                                    );
                                })}
                            </SelectContent>
                        </Select>
                    </div>

                    {showLegacyWarning ? (
                        <div
                            role="status"
                            aria-live="polite"
                            className="flex items-start gap-3 rounded-lg border border-amber-500 bg-amber-500/10 px-4 py-3 text-sm dark:border-amber-500/70 dark:bg-amber-500/15"
                            data-testid="laravel-legacy-warning"
                        >
                            <AlertTriangle
                                className="mt-0.5 size-4 shrink-0 text-amber-600 dark:text-amber-500"
                                aria-hidden
                            />
                            <div className="min-w-0 flex-1">
                                <p className="font-medium">
                                    {t(
                                        'export_wizard.laravel.options_step.legacy_warning_title'
                                    )}
                                </p>
                                <p className="mt-1 text-muted-foreground">
                                    {t(
                                        'export_wizard.laravel.options_step.legacy_warning_description'
                                    )}
                                </p>
                            </div>
                        </div>
                    ) : null}
                </div>

                <ExportWizardCheckboxOption
                    id="laravel-include-indexes"
                    label={t(
                        'export_wizard.laravel.options_step.include_indexes'
                    )}
                    description={t(
                        'export_wizard.laravel.options_step.include_indexes_description'
                    )}
                    checked={includeIndexes}
                    disabled={isExporting}
                    onCheckedChange={onIncludeIndexesChange}
                />

                <ExportWizardCheckboxOption
                    id="laravel-include-foreign-keys"
                    label={t(
                        'export_wizard.laravel.options_step.include_foreign_keys'
                    )}
                    description={t(
                        'export_wizard.laravel.options_step.include_foreign_keys_description'
                    )}
                    checked={includeForeignKeys}
                    disabled={isExporting}
                    onCheckedChange={onIncludeForeignKeysChange}
                />

                {errorMessage ? (
                    <p
                        className="text-sm text-muted-foreground"
                        role="alert"
                        data-testid="export-laravel-error"
                    >
                        {errorMessage}
                    </p>
                ) : null}

                {isExporting ? (
                    <ExportInlineLoadingSkeleton
                        testId="export-laravel-generating"
                        ariaLabel={t(
                            'export_wizard.laravel.options_step.generating'
                        )}
                    />
                ) : null}
            </div>
        </TooltipProvider>
    );
};
