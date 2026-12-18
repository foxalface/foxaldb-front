import React from 'react';
import { useTranslation } from 'react-i18next';
import { DbmlRefFormatToggle } from '@/lib/dbml/dbml-ref-format-toggle';
import type { DbmlRefFormat } from '@/lib/dbml/dbml-ref-format';
import { ExportCodePreviewBlock } from '../export-code-preview-block';

interface ExportDbmlPreviewStepProps {
    dbml?: string;
    refFormat: DbmlRefFormat;
    onRefFormatChange: (format: DbmlRefFormat) => void;
    isLoading: boolean;
    isInitialLoad: boolean;
    isContentStale: boolean;
    hasError: boolean;
    filterAction?: React.ReactNode;
    filterPopoverOpen?: boolean;
    blockedMessage?: string | null;
}

export const ExportDbmlPreviewStep: React.FC<ExportDbmlPreviewStepProps> = ({
    dbml,
    refFormat,
    onRefFormatChange,
    isLoading,
    isInitialLoad,
    isContentStale,
    hasError,
    filterAction,
    filterPopoverOpen,
    blockedMessage,
}) => {
    const { t } = useTranslation();
    const generatingLabel = t('export_wizard.dbml.preview_step.generating');
    const isContentReady = !isLoading && dbml !== undefined && dbml.length > 0;

    const statusMessage =
        blockedMessage || (hasError && !dbml) ? (
            <p
                className="text-sm text-muted-foreground"
                role="alert"
                data-testid="export-dbml-status"
            >
                {blockedMessage ?? t('export_wizard.dbml.preview_step.error')}
            </p>
        ) : !isLoading && dbml !== undefined && dbml.length === 0 ? (
            <p className="text-sm text-muted-foreground" role="alert">
                {t('export_wizard.dbml.preview_step.empty')}
            </p>
        ) : null;

    return (
        <ExportCodePreviewBlock
            code={dbml}
            isLoading={isLoading || (!isContentReady && dbml === undefined)}
            isInitialLoad={isInitialLoad}
            isContentStale={isContentStale}
            language="dbml"
            loadingAriaLabel={generatingLabel}
            loadingTestId="export-dbml-generating"
            containerTestId="export-dbml-preview-container"
            filterAction={filterAction}
            filterPopoverOpen={filterPopoverOpen}
            statusMessage={statusMessage}
            header={
                <DbmlRefFormatToggle
                    value={refFormat}
                    onValueChange={onRefFormatChange}
                    disabled={
                        isContentStale ||
                        isLoading ||
                        exportFilterToggleDisabled(dbml)
                    }
                />
            }
        />
    );
};

const exportFilterToggleDisabled = (dbml?: string): boolean =>
    dbml === undefined || dbml.length === 0;
