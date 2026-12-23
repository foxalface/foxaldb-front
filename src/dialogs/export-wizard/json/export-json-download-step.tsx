import React from 'react';
import { useTranslation } from 'react-i18next';
import { ExportCodePreviewBlock } from '../export-code-preview-block';

interface ExportJsonDownloadStepProps {
    json?: string;
    isContentStale: boolean;
    filterAction?: React.ReactNode;
    filterPopoverOpen?: boolean;
    blockedMessage?: string | null;
}

export const ExportJsonDownloadStep: React.FC<ExportJsonDownloadStepProps> = ({
    json,
    isContentStale,
    filterAction,
    filterPopoverOpen,
    blockedMessage,
}) => {
    const { t } = useTranslation();
    const loadingLabel = t('export_wizard.json.download_step.loading');

    const emptyFilterResult =
        !blockedMessage &&
        json !== undefined &&
        json.length === 0 &&
        !isContentStale;

    const statusMessage =
        blockedMessage || emptyFilterResult ? (
            <p
                className="text-sm text-muted-foreground"
                role="alert"
                data-testid="export-json-status"
            >
                {blockedMessage ?? t('export_wizard.json.download_step.empty')}
            </p>
        ) : null;

    return (
        <div
            className="flex min-h-0 w-full flex-1 flex-col"
            data-testid="export-json-download-step"
        >
            <ExportCodePreviewBlock
                code={json}
                isLoading={false}
                isContentStale={isContentStale}
                allowCopy={!blockedMessage}
                language="json"
                loadingAriaLabel={loadingLabel}
                loadingTestId="export-json-generating"
                containerTestId="export-json-preview-container"
                filterAction={filterAction}
                filterPopoverOpen={filterPopoverOpen}
                statusMessage={statusMessage}
            />
        </div>
    );
};
