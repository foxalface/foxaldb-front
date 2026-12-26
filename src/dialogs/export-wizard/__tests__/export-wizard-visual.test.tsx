import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ExportWizardDialog } from '../export-wizard-dialog';
import { DatabaseType } from '@/lib/domain/database-type';
import { VisualExportError } from '@/lib/visual-export/visual-export-options';

const dialogMocks = {
    closeExportWizardDialog: vi.fn(),
    openExportSQLDialog: vi.fn(),
    openExportDiagramDialog: vi.fn(),
};

const captureAndDownloadMock = vi.fn();

vi.mock('@/hooks/use-dialog', () => ({
    useDialog: () => dialogMocks,
}));

vi.mock('@/hooks/use-auth', () => ({
    useAuth: () => ({
        isAuthenticated: false,
    }),
}));

vi.mock('@/hooks/use-chartdb', () => ({
    useChartDB: () => ({
        databaseType: DatabaseType.POSTGRESQL,
        currentDiagram: {
            id: 'guest-diagram-1',
            name: 'My Diagram',
        },
    }),
}));

vi.mock('@/hooks/use-export-image', () => ({
    useExportImage: () => ({
        getEditorViewportSnapshot: () => ({
            x: 0,
            y: 0,
            zoom: 1,
            containerWidth: 800,
            containerHeight: 600,
            capturedAt: 1,
        }),
    }),
}));

vi.mock('../visual/visual-export-preview-panel', async () => {
    const ReactModule = await import('react');
    return {
        VisualExportPreviewPanel: ({
            stageRef,
            onReadyChange,
        }: {
            stageRef: React.MutableRefObject<{
                captureAndDownload: typeof captureAndDownloadMock;
            } | null>;
            onReadyChange: (ready: boolean) => void;
        }) => {
            ReactModule.useEffect(() => {
                onReadyChange(true);
                stageRef.current = {
                    captureAndDownload: captureAndDownloadMock,
                };
            }, [onReadyChange, stageRef]);

            return ReactModule.createElement('div', {
                'data-testid': 'visual-export-preview-panel',
            });
        },
    };
});

vi.mock('@/lib/dbml/dbml-export/dbml-export', () => ({
    generateDBMLFromDiagram: vi.fn().mockResolvedValue({
        standardDbml: 'Table users {}',
        inlineDbml: '',
        relationshipsDbml: '',
    }),
}));

vi.mock('react-i18next', () => ({
    useTranslation: () => ({
        t: (
            key: string,
            options?: { filename?: string; format?: string; scale?: string }
        ) => {
            if (options?.filename) {
                return `${key}:${options.filename}`;
            }
            if (options?.format) {
                return `${key}:${options.format}`;
            }
            if (options?.scale) {
                return `${key}:${options.scale}`;
            }
            return key;
        },
    }),
}));

const openVisualBranch = async (target: 'png' | 'jpg' | 'svg') => {
    render(<ExportWizardDialog dialog={{ open: true }} />);
    await userEvent.click(
        screen.getByRole('button', {
            name: `export_wizard.targets.${target}.title`,
        })
    );
};

describe('ExportWizardDialog visual branch', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        captureAndDownloadMock.mockResolvedValue(undefined);
    });

    it('routes PNG to visual options without the legacy image dialog', async () => {
        await openVisualBranch('png');

        const subtitle = screen.getByText(
            'export_wizard.visual.options_step.description:export_wizard.targets.png.title'
        );
        expect(subtitle).toHaveClass('sr-only');

        expect(dialogMocks.closeExportWizardDialog).not.toHaveBeenCalled();
        expect(
            screen.getByTestId('export-visual-options-step')
        ).toHaveAttribute('data-format', 'png');
        expect(
            screen.getByText('export_wizard.targets.png.title')
        ).toBeInTheDocument();
        expect(
            screen.queryByTestId('export-visual-branch-context')
        ).not.toBeInTheDocument();
        expect(screen.getByTestId('visual-extent-diagram')).toHaveAttribute(
            'data-state',
            'active'
        );
        expect(screen.getByTestId('visual-scale-2x')).toBeInTheDocument();
        expect(
            screen.getByLabelText('export_wizard.visual.options_step.pattern')
        ).toBeChecked();
        expect(
            screen.getByLabelText(
                'export_wizard.visual.options_step.transparent'
            )
        ).toBeInTheDocument();
        expect(captureAndDownloadMock).not.toHaveBeenCalled();
    });

    it('hides the transparent option for JPG', async () => {
        await openVisualBranch('jpg');

        expect(
            screen.getByTestId('export-visual-options-step')
        ).toHaveAttribute('data-format', 'jpg');
        expect(screen.getByTestId('visual-scale-2x')).toBeInTheDocument();
        expect(
            screen.queryByLabelText(
                'export_wizard.visual.options_step.transparent'
            )
        ).not.toBeInTheDocument();
        expect(
            screen.getByLabelText('export_wizard.visual.options_step.pattern')
        ).toBeChecked();
    });

    it('hides scale and transparency for SVG and does not auto-download', async () => {
        await openVisualBranch('svg');

        expect(dialogMocks.closeExportWizardDialog).not.toHaveBeenCalled();
        expect(captureAndDownloadMock).not.toHaveBeenCalled();
        expect(
            screen.getByTestId('visual-svg-limitation-info')
        ).toBeInTheDocument();
        expect(
            screen.queryByText(
                'export_wizard.visual.options_step.svg_limitation'
            )
        ).not.toBeInTheDocument();
        expect(screen.queryByTestId('visual-scale-2x')).not.toBeInTheDocument();
        expect(
            screen.queryByLabelText(
                'export_wizard.visual.options_step.transparent'
            )
        ).not.toBeInTheDocument();
        expect(
            screen.getByLabelText('export_wizard.visual.options_step.pattern')
        ).not.toBeChecked();
    });

    it('hides the pattern while transparency is enabled and restores the previous preference', async () => {
        await openVisualBranch('png');

        const patternLabel = 'export_wizard.visual.options_step.pattern';
        const transparent = screen.getByLabelText(
            'export_wizard.visual.options_step.transparent'
        );

        expect(screen.getByLabelText(patternLabel)).toBeChecked();

        await userEvent.click(transparent);

        expect(screen.queryByLabelText(patternLabel)).not.toBeInTheDocument();

        await userEvent.click(screen.getByTestId('export-visual-submit'));

        expect(captureAndDownloadMock).toHaveBeenCalledWith({
            format: 'png',
            scale: 2,
            includePatternBG: false,
            transparent: true,
            diagramName: 'My Diagram',
        });

        await userEvent.click(transparent);

        expect(screen.getByLabelText(patternLabel)).toBeChecked();
    });

    it('exports PNG with complete-diagram defaults after explicit confirmation', async () => {
        await openVisualBranch('png');

        await userEvent.click(screen.getByTestId('export-visual-submit'));

        expect(captureAndDownloadMock).toHaveBeenCalledWith({
            format: 'png',
            scale: 2,
            includePatternBG: true,
            transparent: false,
            diagramName: 'My Diagram',
        });
    });

    it('exports JPG as opaque jpeg options', async () => {
        await openVisualBranch('jpg');

        expect(
            screen.queryByTestId('export-visual-filename')
        ).not.toBeInTheDocument();

        await userEvent.click(screen.getByTestId('export-visual-submit'));

        expect(captureAndDownloadMock).toHaveBeenCalledWith({
            format: 'jpg',
            scale: 2,
            includePatternBG: true,
            transparent: false,
            diagramName: 'My Diagram',
        });
    });

    it('navigates back from visual options to the target picker', async () => {
        await openVisualBranch('png');

        await userEvent.click(screen.getByText('export_wizard.back'));

        expect(
            screen.getByText('export_wizard.sections.visual')
        ).toBeInTheDocument();
        expect(
            screen.queryByTestId('export-visual-options-step')
        ).not.toBeInTheDocument();
    });

    it('resets visual options when the wizard is reopened', async () => {
        const { rerender } = render(
            <ExportWizardDialog dialog={{ open: true }} />
        );

        await userEvent.click(
            screen.getByRole('button', {
                name: 'export_wizard.targets.png.title',
            })
        );
        await userEvent.click(screen.getByTestId('visual-extent-viewport'));
        await userEvent.click(screen.getByTestId('visual-scale-4x'));

        rerender(<ExportWizardDialog dialog={{ open: false }} />);
        rerender(<ExportWizardDialog dialog={{ open: true }} />);

        expect(
            screen.getByText('export_wizard.sections.visual')
        ).toBeInTheDocument();
        expect(
            screen.queryByTestId('export-visual-options-step')
        ).not.toBeInTheDocument();

        await userEvent.click(
            screen.getByRole('button', {
                name: 'export_wizard.targets.png.title',
            })
        );

        expect(screen.getByTestId('visual-extent-diagram')).toHaveAttribute(
            'data-state',
            'active'
        );
        expect(screen.getByTestId('visual-scale-2x')).toBeInTheDocument();
    });

    it('resets format-specific options when switching from PNG to JPG', async () => {
        render(<ExportWizardDialog dialog={{ open: true }} />);

        await userEvent.click(
            screen.getByRole('button', {
                name: 'export_wizard.targets.png.title',
            })
        );
        await userEvent.click(
            screen.getByLabelText(
                'export_wizard.visual.options_step.transparent'
            )
        );

        await userEvent.click(screen.getByText('export_wizard.back'));
        await userEvent.click(
            screen.getByRole('button', {
                name: 'export_wizard.targets.jpg.title',
            })
        );

        expect(
            screen.queryByLabelText(
                'export_wizard.visual.options_step.transparent'
            )
        ).not.toBeInTheDocument();
        expect(screen.getByTestId('visual-extent-diagram')).toHaveAttribute(
            'data-state',
            'active'
        );
    });

    it('keeps visual options and preview mounted while capture is pending', async () => {
        let resolveExport: (() => void) | undefined;
        captureAndDownloadMock.mockImplementation(
            () =>
                new Promise<void>((resolve) => {
                    resolveExport = resolve;
                })
        );

        await openVisualBranch('png');
        await userEvent.click(screen.getByTestId('export-visual-submit'));

        expect(screen.getByTestId('export-visual-submit')).toBeDisabled();
        expect(screen.getByTestId('export-visual-submit')).toHaveAttribute(
            'aria-busy',
            'true'
        );
        expect(
            screen.getByTestId('export-visual-options-step')
        ).toBeInTheDocument();
        expect(screen.getByTestId('visual-extent-diagram')).toBeInTheDocument();
        expect(
            screen.getByLabelText(
                'export_wizard.visual.options_step.show_views'
            )
        ).toBeDisabled();
        expect(
            screen.getByTestId('visual-export-preview-panel')
        ).toBeInTheDocument();
        expect(
            screen.queryByTestId('export-visual-generating')
        ).not.toBeInTheDocument();

        await userEvent.click(screen.getByTestId('export-visual-submit'));
        expect(captureAndDownloadMock).toHaveBeenCalledTimes(1);

        resolveExport?.();
        await waitFor(() => {
            expect(
                screen.getByTestId('export-visual-submit')
            ).not.toBeDisabled();
        });
        expect(screen.getByTestId('export-visual-submit')).not.toHaveAttribute(
            'aria-busy'
        );
    });

    it('clears the capture loading state after a failed export', async () => {
        let rejectExport: ((error: Error) => void) | undefined;
        captureAndDownloadMock.mockImplementation(
            () =>
                new Promise<void>((_resolve, reject) => {
                    rejectExport = reject;
                })
        );

        await openVisualBranch('png');
        await userEvent.click(screen.getByTestId('export-visual-submit'));

        expect(screen.getByTestId('export-visual-submit')).toBeDisabled();
        expect(
            screen.getByTestId('visual-export-preview-panel')
        ).toBeInTheDocument();

        rejectExport?.(new VisualExportError('generation_failed'));

        await waitFor(() => {
            expect(
                screen.getByTestId('export-visual-submit')
            ).not.toBeDisabled();
        });
        expect(screen.getByTestId('export-visual-error')).toHaveTextContent(
            'export_wizard.visual.options_step.error'
        );
        expect(
            screen.getByTestId('export-visual-options-step')
        ).toBeInTheDocument();
        expect(
            screen.queryByTestId('export-visual-generating')
        ).not.toBeInTheDocument();
    });

    it('shows a user-facing error and stays on the visual step', async () => {
        captureAndDownloadMock.mockRejectedValueOnce(
            new VisualExportError('raster_too_large')
        );

        await openVisualBranch('png');
        await userEvent.click(screen.getByTestId('export-visual-submit'));

        expect(screen.getByTestId('export-visual-error')).toHaveTextContent(
            'export_wizard.visual.options_step.error_too_large:2x'
        );
        expect(
            screen.getByTestId('export-visual-options-step')
        ).toBeInTheDocument();
        expect(screen.getByTestId('export-visual-submit')).not.toBeDisabled();
    });
});
