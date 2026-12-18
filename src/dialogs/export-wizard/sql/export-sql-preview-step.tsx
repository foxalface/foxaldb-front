import React from 'react';
import { useTranslation } from 'react-i18next';
import { databaseTypeToLabelMap } from '@/lib/databases';
import type { DatabaseType } from '@/lib/domain/database-type';
import { ExportCodePreviewBlock } from '../export-code-preview-block';

interface ExportSqlPreviewStepProps {
    targetDatabaseType: DatabaseType;
    script?: string;
    isLoading: boolean;
    isInitialLoad: boolean;
    isContentStale: boolean;
    hasError: boolean;
    filterAction?: React.ReactNode;
    filterPopoverOpen?: boolean;
    blockedMessage?: string | null;
}

export const ExportSqlPreviewStep: React.FC<ExportSqlPreviewStepProps> = ({
    targetDatabaseType,
    script,
    isLoading,
    isInitialLoad,
    isContentStale,
    hasError,
    filterAction,
    filterPopoverOpen,
    blockedMessage,
}) => {
    const { t } = useTranslation();
    const targetLabel = databaseTypeToLabelMap[targetDatabaseType];
    const generatingLabel = t('export_wizard.sql.preview_step.generating', {
        database: targetLabel,
    });
    const isContentReady =
        !isLoading && script !== undefined && script.length > 0;

    const statusMessage =
        blockedMessage || (hasError && !script) ? (
            <p
                className="text-sm text-muted-foreground"
                role="alert"
                data-testid="export-sql-status"
            >
                {blockedMessage ?? t('export_wizard.sql.preview_step.error')}
            </p>
        ) : !isLoading && script !== undefined && script.length === 0 ? (
            <p className="text-sm text-muted-foreground" role="alert">
                {t('export_wizard.sql.preview_step.empty')}
            </p>
        ) : null;

    return (
        <ExportCodePreviewBlock
            code={script}
            isLoading={isLoading || (!isContentReady && script === undefined)}
            isInitialLoad={isInitialLoad}
            isContentStale={isContentStale}
            language="sql"
            loadingAriaLabel={generatingLabel}
            loadingTestId="export-sql-generating"
            containerTestId="export-sql-preview-container"
            filterAction={filterAction}
            filterPopoverOpen={filterPopoverOpen}
            statusMessage={statusMessage}
        />
    );
};
