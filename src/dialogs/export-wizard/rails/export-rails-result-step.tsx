import React, { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type {
    ExportWizardFooterAction,
    RegisterExportWizardFooterAction,
} from '../export-wizard-footer-action';
import { useRegisterExportWizardFooterAction } from '../use-register-export-wizard-footer-action';
import { downloadBlob } from '@/lib/download-blob';
import { ExportFileListSkeleton } from '../export-file-list-skeleton';
import { ExportGeneratedFilesTree } from '../export-generated-files-tree';
import { ExportWizardNotesPanel } from '../export-wizard-notes-panel';
import { translateExportCode } from '../translate-export-code';
import type { RailsExportSuccess } from '@/lib/api/rails-export-types';
import { getRailsExportNotePresentation } from './get-rails-export-note-presentation';
import { RAILS_ZIP_MIME_TYPE } from '@/lib/export/rails-export-constants';
import {
    buildRailsExportZip,
    RailsExportZipError,
    resolveRailsExportFilename,
} from '@/lib/export/rails-export-zip';

export type RailsWizardRequestErrorKind =
    | 'semantic'
    | 'unauthenticated'
    | 'invalid_request'
    | 'rate_limited'
    | 'unexpected';

export interface RailsWizardRequestError {
    kind: RailsWizardRequestErrorKind;
    message?: string;
    code?: string;
    path?: string;
}

interface ExportRailsResultStepProps {
    isLoading: boolean;
    error: RailsWizardRequestError | null;
    success: RailsExportSuccess | null;
    onRetry: () => void;
    copyDisabled?: boolean;
    registerFooterAction?: RegisterExportWizardFooterAction;
}

export const ExportRailsResultStep: React.FC<ExportRailsResultStepProps> = ({
    isLoading,
    error,
    success,
    onRetry,
    copyDisabled = false,
    registerFooterAction,
}) => {
    const { t } = useTranslation();
    const [downloadErrorCode, setDownloadErrorCode] = useState<
        'unsafe_path' | 'empty_files' | 'duplicate_path' | null
    >(null);

    const resolvedFilename = useMemo(
        () => resolveRailsExportFilename(success?.filename),
        [success?.filename]
    );

    const errorMessage = useMemo(() => {
        if (!error) {
            return null;
        }

        switch (error.kind) {
            case 'semantic':
                return translateExportCode(
                    t,
                    'export_wizard.rails.result_step.errors',
                    'export_wizard.rails.result_step.error_semantic',
                    error
                );
            case 'unauthenticated':
                return t(
                    'export_wizard.rails.result_step.error_unauthenticated'
                );
            case 'invalid_request':
                return t(
                    'export_wizard.rails.result_step.error_invalid_request'
                );
            case 'rate_limited':
                return t('export_wizard.rails.result_step.error_rate_limited');
            default:
                return t('export_wizard.rails.result_step.error_unexpected');
        }
    }, [error, t]);

    const downloadErrorMessage = useMemo(() => {
        if (downloadErrorCode === 'unsafe_path') {
            return t('export_wizard.rails.result_step.error_unsafe_path');
        }

        if (downloadErrorCode === 'empty_files') {
            return t('export_wizard.rails.result_step.error_empty_files');
        }

        if (downloadErrorCode === 'duplicate_path') {
            return t('export_wizard.rails.result_step.error_invalid_package');
        }

        return null;
    }, [downloadErrorCode, t]);

    const handleDownload = useCallback(() => {
        if (!success) {
            return;
        }

        try {
            const zipBytes = buildRailsExportZip(success.files);
            downloadBlob(
                new Blob([new Uint8Array(zipBytes)], {
                    type: RAILS_ZIP_MIME_TYPE,
                }),
                resolvedFilename
            );
            setDownloadErrorCode(null);
        } catch (zipError) {
            if (zipError instanceof RailsExportZipError) {
                setDownloadErrorCode(zipError.code);
                return;
            }

            setDownloadErrorCode('empty_files');
        }
    }, [resolvedFilename, success]);

    const handleRetry = useCallback(() => {
        if (isLoading) {
            return;
        }

        setDownloadErrorCode(null);
        onRetry();
    }, [isLoading, onRetry]);

    const footerAction = useMemo((): ExportWizardFooterAction | null => {
        if (errorMessage) {
            return {
                type: 'retry',
                onClick: handleRetry,
                disabled: isLoading,
                testId: 'export-rails-retry',
                label: t('export_wizard.rails.result_step.retry'),
            };
        }

        if (success && !isLoading) {
            return {
                type: 'export',
                onClick: handleDownload,
                testId: 'export-rails-download-zip',
            };
        }

        return null;
    }, [errorMessage, handleDownload, handleRetry, isLoading, success, t]);

    useRegisterExportWizardFooterAction(registerFooterAction, footerAction);

    const showGenerating = isLoading && !errorMessage;

    return (
        <div
            className="flex flex-col gap-4 py-1"
            data-testid="export-rails-result-step"
        >
            {errorMessage ? (
                <p
                    className="break-words text-sm text-muted-foreground"
                    role="alert"
                    data-testid="export-rails-error"
                    data-error-kind={error?.kind}
                    data-error-code={error?.code}
                >
                    {errorMessage}
                    {error?.kind === 'semantic' && error.code ? (
                        <span className="mt-1 block text-xs">
                            {error.code}
                            {error.path ? ` · ${error.path}` : ''}
                        </span>
                    ) : null}
                </p>
            ) : null}

            {success && !errorMessage && !isLoading ? (
                <div>
                    <p className="text-sm font-medium">
                        {t('export_wizard.rails.result_step.generated_files', {
                            count: success.files.length,
                        })}
                    </p>
                    {success.files.length > 0 ? (
                        <ExportGeneratedFilesTree
                            files={success.files}
                            testId="export-rails-file-list"
                            previewTestId="export-rails-file-preview"
                            copyDisabled={copyDisabled}
                        />
                    ) : null}
                </div>
            ) : null}

            {showGenerating ? (
                <ExportFileListSkeleton
                    testId="export-rails-generating"
                    ariaLabel={t('export_wizard.rails.result_step.generating')}
                />
            ) : null}

            {success &&
            !errorMessage &&
            !isLoading &&
            success.notes.length > 0 ? (
                <ExportWizardNotesPanel
                    heading={t('export_wizard.rails.result_step.notes_heading')}
                    testId="export-rails-notes"
                    listTestId="export-rails-notes-list"
                >
                    {success.notes.map((note, index) => (
                        <li
                            key={`${note.code}-${note.path ?? index}`}
                            className="break-words"
                        >
                            <span>
                                {
                                    getRailsExportNotePresentation(note, t)
                                        .message
                                }
                            </span>
                            {note.path ? (
                                <span className="mt-0.5 block break-all text-xs opacity-80">
                                    {note.path}
                                </span>
                            ) : null}
                        </li>
                    ))}
                </ExportWizardNotesPanel>
            ) : null}

            {downloadErrorMessage ? (
                <p
                    className="break-words text-sm text-muted-foreground"
                    role="alert"
                    data-testid="export-rails-download-error"
                >
                    {downloadErrorMessage}
                </p>
            ) : null}
        </div>
    );
};
