import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ExportWizardDialog } from '../export-wizard-dialog';
import { DatabaseType } from '@/lib/domain/database-type';
import {
    deviceDiagramLocation,
    onlineDiagramLocation,
    readOnlineDiagramId,
    type DiagramLocation,
} from '@/lib/diagram/diagram-location';
import { ApiError } from '@/lib/api/client';
import { downloadBlob } from '@/lib/download-blob';
import { exportLaravelMigrations } from '@/lib/api/diagram-laravel-export';
import { flushDiagramAutosave } from '@/lib/diagram-autosave/diagram-autosave-controller';
import type { Diagram } from '@/lib/domain/diagram';
import {
    chooseByTags,
    exportedTableNames,
    structuralExportFixture,
} from './structural-export-wizard-fixture';

const dialogMocks = {
    closeExportWizardDialog: vi.fn(),
    openExportSQLDialog: vi.fn(),
    openExportDiagramDialog: vi.fn(),
};

const authState = {
    isAuthenticated: true,
};

const createdAt = new Date('2024-01-01T00:00:00.000Z');

const currentDiagram: Diagram = {
    id: '42',
    name: 'Remote diagram',
    databaseType: DatabaseType.POSTGRESQL,
    tables: [
        {
            id: 'users-table',
            name: 'users',
            x: 0,
            y: 0,
            fields: [],
            indexes: [],
            color: '#ffffff',
            isView: false,
            createdAt: 1,
            width: 200,
        },
    ],
    relationships: [],
    createdAt,
    updatedAt: createdAt,
};

const chartDbState = {
    databaseType: DatabaseType.POSTGRESQL,
    currentDiagram,
};

const locationState = {
    location: onlineDiagramLocation('42') as DiagramLocation,
};

vi.mock('@/hooks/use-dialog', () => ({
    useDialog: () => dialogMocks,
}));

vi.mock('@/hooks/use-auth', () => ({
    useAuth: () => authState,
}));

vi.mock('@/hooks/use-chartdb', () => ({
    useChartDB: () => chartDbState,
}));

vi.mock('@/hooks/use-diagram-location', () => ({
    useOnlineDiagramId: () =>
        readOnlineDiagramId(
            locationState.location,
            chartDbState.currentDiagram?.id
        ),
}));

vi.mock('@/hooks/use-export-image', () => ({
    useExportImage: () => ({
        getEditorViewportSnapshot: () => null,
    }),
}));

vi.mock('@/lib/dbml/dbml-export/dbml-export', () => ({
    generateDBMLFromDiagram: vi.fn().mockResolvedValue({
        standardDbml: 'Table users {}',
        inlineDbml: '',
        relationshipsDbml: '',
    }),
}));

vi.mock('@/lib/download-blob', () => ({
    downloadBlob: vi.fn(),
}));

vi.mock('@/lib/api/diagram-laravel-export', () => ({
    LARAVEL_VERSIONS: ['10', '11', '12', '13'],
    DEFAULT_LARAVEL_VERSION: '13',
    laravelVersionBadge: (version: string) =>
        version === '13'
            ? 'recommended'
            : version === '10' || version === '11'
              ? 'legacy'
              : null,
    isLegacyLaravelVersion: (version: string) =>
        version === '10' || version === '11',
    exportLaravelMigrations: vi.fn(),
}));

vi.mock('@/lib/diagram-autosave/diagram-autosave-controller', () => ({
    flushDiagramAutosave: vi.fn(),
}));

vi.mock('react-i18next', () => ({
    useTranslation: () => ({
        t: (key: string, options?: { filename?: string }) =>
            options?.filename ? `${key}:${options.filename}` : key,
    }),
}));

const mockedDownloadBlob = vi.mocked(downloadBlob);
const mockedExportLaravelMigrations = vi.mocked(exportLaravelMigrations);

const openLaravelBranch = async () => {
    render(<ExportWizardDialog dialog={{ open: true }} />);
    await userEvent.click(
        screen.getByRole('button', {
            name: 'export_wizard.targets.laravel.title',
        })
    );
};

describe('ExportWizardDialog Laravel branch', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        authState.isAuthenticated = true;
        chartDbState.currentDiagram = currentDiagram;
        locationState.location = onlineDiagramLocation('42');
        mockedExportLaravelMigrations.mockResolvedValue(
            new Blob(['zip'], { type: 'application/zip' })
        );
    });

    it('routes Laravel to options without a legacy child dialog', async () => {
        await openLaravelBranch();

        expect(dialogMocks.closeExportWizardDialog).not.toHaveBeenCalled();
        expect(
            screen.getByTestId('export-laravel-options-step')
        ).toBeInTheDocument();
        expect(
            screen.getByText('export_wizard.targets.laravel.title')
        ).toBeInTheDocument();
        expect(
            screen.queryByTestId('export-laravel-branch-context')
        ).not.toBeInTheDocument();
        expect(mockedExportLaravelMigrations).not.toHaveBeenCalled();
    });

    it('hides Laravel for guests', () => {
        authState.isAuthenticated = false;
        chartDbState.currentDiagram = {
            ...currentDiagram,
            id: 'guest-diagram-1',
        };

        render(<ExportWizardDialog dialog={{ open: true }} />);

        expect(
            screen.queryByText('export_wizard.targets.laravel.title')
        ).not.toBeInTheDocument();
    });

    it('hides Laravel for local non-backend ids', () => {
        chartDbState.currentDiagram = {
            ...currentDiagram,
            id: 'local-diagram',
        };
        locationState.location = deviceDiagramLocation('local-diagram');

        render(<ExportWizardDialog dialog={{ open: true }} />);

        expect(
            screen.queryByText('export_wizard.targets.laravel.title')
        ).not.toBeInTheDocument();
    });

    it('hides Laravel for numeric-looking device diagrams', () => {
        chartDbState.currentDiagram = {
            ...currentDiagram,
            id: '42',
        };
        locationState.location = deviceDiagramLocation('42');

        render(<ExportWizardDialog dialog={{ open: true }} />);

        expect(
            screen.queryByText('export_wizard.targets.laravel.title')
        ).not.toBeInTheDocument();
    });

    it('uses Laravel 13 with indexes and foreign keys enabled by default', async () => {
        await openLaravelBranch();

        expect(screen.getByTestId('laravel-version-select')).toHaveTextContent(
            '13'
        );
        expect(screen.getByTestId('laravel-version-select')).toHaveTextContent(
            'export_wizard.laravel.options_step.version_recommended'
        );
        expect(
            screen.queryByTestId('laravel-legacy-warning-trigger')
        ).not.toBeInTheDocument();
        expect(
            screen.queryByTestId('laravel-legacy-warning')
        ).not.toBeInTheDocument();
        expect(
            screen.getByLabelText(
                'export_wizard.laravel.options_step.include_indexes'
            )
        ).toBeChecked();
        expect(
            screen.getByLabelText(
                'export_wizard.laravel.options_step.include_foreign_keys'
            )
        ).toBeChecked();
    });

    it('navigates back from Laravel options to the target picker', async () => {
        await openLaravelBranch();

        await userEvent.click(screen.getByText('export_wizard.back'));

        expect(
            screen.getByText('export_wizard.sections.framework')
        ).toBeInTheDocument();
        expect(
            screen.queryByTestId('export-laravel-options-step')
        ).not.toBeInTheDocument();
    });

    it('resets Laravel options when the wizard is reopened', async () => {
        const { rerender } = render(
            <ExportWizardDialog dialog={{ open: true }} />
        );

        await userEvent.click(
            screen.getByRole('button', {
                name: 'export_wizard.targets.laravel.title',
            })
        );

        await userEvent.click(
            screen.getByLabelText(
                'export_wizard.laravel.options_step.include_indexes'
            )
        );

        rerender(<ExportWizardDialog dialog={{ open: false }} />);
        rerender(<ExportWizardDialog dialog={{ open: true }} />);

        await userEvent.click(
            screen.getByRole('button', {
                name: 'export_wizard.targets.laravel.title',
            })
        );

        expect(
            screen.getByLabelText(
                'export_wizard.laravel.options_step.include_indexes'
            )
        ).toBeChecked();
        expect(
            screen.queryByTestId('export-laravel-error')
        ).not.toBeInTheDocument();
    });

    it('sends the current diagram and selected options without schema filtering', async () => {
        await openLaravelBranch();

        await userEvent.click(
            screen.getByLabelText(
                'export_wizard.laravel.options_step.include_indexes'
            )
        );
        await userEvent.click(screen.getByTestId('export-laravel-submit'));

        expect(mockedExportLaravelMigrations).toHaveBeenCalledTimes(1);
        expect(mockedExportLaravelMigrations).toHaveBeenCalledWith('42', {
            laravelVersion: '13',
            includeIndexes: false,
            includeForeignKeys: true,
            content: currentDiagram,
        });
    });

    it('sends unsaved editor content and does not flush autosave', async () => {
        const unsaved = {
            ...currentDiagram,
            name: 'Unsaved catalog',
        };
        chartDbState.currentDiagram = unsaved;
        const locationBefore = locationState.location;

        await openLaravelBranch();
        await userEvent.click(screen.getByTestId('export-laravel-submit'));

        expect(mockedExportLaravelMigrations).toHaveBeenCalledWith('42', {
            laravelVersion: '13',
            includeIndexes: true,
            includeForeignKeys: true,
            content: unsaved,
        });
        expect(flushDiagramAutosave).not.toHaveBeenCalled();
        expect(locationState.location).toBe(locationBefore);
        expect(chartDbState.currentDiagram).toBe(unsaved);
    });

    it('downloads the zip with a deterministic filename and stays open', async () => {
        await openLaravelBranch();

        await userEvent.click(screen.getByTestId('export-laravel-submit'));

        await waitFor(() => {
            expect(mockedDownloadBlob).toHaveBeenCalledTimes(1);
        });

        const [blob, filename] = mockedDownloadBlob.mock.calls[0];
        expect(filename).toBe('remote-diagram-laravel-migrations.zip');
        expect(blob).toBeInstanceOf(Blob);
        expect(dialogMocks.closeExportWizardDialog).not.toHaveBeenCalled();
        expect(
            screen.getByTestId('export-laravel-options-step')
        ).toBeInTheDocument();
    });

    it('disables export and back while generating and ignores a second click', async () => {
        let resolveExport: ((blob: Blob) => void) | undefined;
        mockedExportLaravelMigrations.mockImplementation(
            () =>
                new Promise((resolve) => {
                    resolveExport = resolve;
                })
        );

        await openLaravelBranch();

        await userEvent.click(screen.getByTestId('export-laravel-submit'));
        await userEvent.click(screen.getByTestId('export-laravel-submit'));

        expect(mockedExportLaravelMigrations).toHaveBeenCalledTimes(1);
        expect(screen.getByTestId('export-laravel-submit')).toBeDisabled();
        expect(screen.getByText('export_wizard.back')).toBeDisabled();
        expect(
            screen.getByTestId('export-laravel-generating')
        ).toBeInTheDocument();

        resolveExport?.(new Blob(['zip'], { type: 'application/zip' }));

        await waitFor(() => {
            expect(
                screen.getByTestId('export-laravel-submit')
            ).not.toBeDisabled();
        });
    });

    it('shows mapped errors and allows retry', async () => {
        mockedExportLaravelMigrations.mockRejectedValueOnce(
            new ApiError('unauthenticated', 401, {})
        );

        await openLaravelBranch();
        await userEvent.click(screen.getByTestId('export-laravel-submit'));

        expect(
            await screen.findByTestId('export-laravel-error')
        ).toHaveTextContent(
            'export_wizard.laravel.options_step.error_unauthenticated'
        );

        mockedExportLaravelMigrations.mockRejectedValueOnce(
            new ApiError('forbidden', 403, {})
        );
        await userEvent.click(screen.getByTestId('export-laravel-submit'));
        expect(
            await screen.findByTestId('export-laravel-error')
        ).toHaveTextContent(
            'export_wizard.laravel.options_step.error_forbidden'
        );

        mockedExportLaravelMigrations.mockRejectedValueOnce(
            new ApiError('missing', 404, {})
        );
        await userEvent.click(screen.getByTestId('export-laravel-submit'));
        expect(
            await screen.findByTestId('export-laravel-error')
        ).toHaveTextContent(
            'export_wizard.laravel.options_step.error_not_found'
        );

        mockedExportLaravelMigrations.mockRejectedValueOnce(
            new ApiError('empty', 422, { errors: { diagram: ['empty'] } })
        );
        await userEvent.click(screen.getByTestId('export-laravel-submit'));
        expect(
            await screen.findByTestId('export-laravel-error')
        ).toHaveTextContent('export_wizard.laravel.options_step.error_empty');

        mockedExportLaravelMigrations.mockRejectedValueOnce(
            new ApiError('too large', 422, {
                errors: {
                    diagram: ['Diagram payload exceeds maximum size.'],
                },
            })
        );
        await userEvent.click(screen.getByTestId('export-laravel-submit'));
        expect(
            await screen.findByTestId('export-laravel-error')
        ).toHaveTextContent('export_wizard.laravel.options_step.error_invalid');

        mockedExportLaravelMigrations.mockRejectedValueOnce(
            new ApiError('Too Many Attempts.', 429, {})
        );
        await userEvent.click(screen.getByTestId('export-laravel-submit'));
        expect(
            await screen.findByTestId('export-laravel-error')
        ).toHaveTextContent('export_wizard.laravel.options_step.error');

        mockedExportLaravelMigrations.mockRejectedValueOnce(
            new ApiError('invalid', 422, { errors: { content: ['bad'] } })
        );
        await userEvent.click(screen.getByTestId('export-laravel-submit'));
        expect(
            await screen.findByTestId('export-laravel-error')
        ).toHaveTextContent('export_wizard.laravel.options_step.error_invalid');

        mockedExportLaravelMigrations.mockRejectedValueOnce(
            new Error('offline')
        );
        await userEvent.click(screen.getByTestId('export-laravel-submit'));
        expect(
            await screen.findByTestId('export-laravel-error')
        ).toHaveTextContent('export_wizard.laravel.options_step.error_network');

        mockedExportLaravelMigrations.mockRejectedValueOnce(
            new ApiError('boom', 500, {})
        );
        await userEvent.click(screen.getByTestId('export-laravel-submit'));
        expect(
            await screen.findByTestId('export-laravel-error')
        ).toHaveTextContent('export_wizard.laravel.options_step.error');

        mockedExportLaravelMigrations.mockResolvedValueOnce(
            new Blob(['zip'], { type: 'application/zip' })
        );
        await userEvent.click(screen.getByTestId('export-laravel-submit'));

        await waitFor(() => {
            expect(mockedDownloadBlob).toHaveBeenCalledTimes(1);
        });
        expect(
            screen.queryByTestId('export-laravel-error')
        ).not.toBeInTheDocument();
    });

    it('sends the By tags projection and ignores the legacy schema filter', async () => {
        chartDbState.currentDiagram = structuralExportFixture();

        await openLaravelBranch();
        await chooseByTags(['Red']);
        await userEvent.click(screen.getByTestId('export-laravel-submit'));

        const content = mockedExportLaravelMigrations.mock.calls[0]?.[1]
            .content as Diagram;
        expect(exportedTableNames(content)).toEqual(['users']);
        expect(content.relationships).toEqual([]);
        expect(content.tables?.[0]?.fields.map((field) => field.name)).toEqual([
            'id',
            'email',
        ]);
    });

    it('shows Recommended on Laravel 13, no badge on 12, and Legacy on 10 and 11', async () => {
        await openLaravelBranch();

        await userEvent.click(screen.getByTestId('laravel-version-select'));

        expect(screen.getByTestId('laravel-version-13')).toHaveTextContent(
            'export_wizard.laravel.options_step.version_recommended'
        );
        expect(screen.getByTestId('laravel-version-12')).not.toHaveTextContent(
            'export_wizard.laravel.options_step.version_recommended'
        );
        expect(screen.getByTestId('laravel-version-12')).not.toHaveTextContent(
            'export_wizard.laravel.options_step.version_legacy'
        );
        expect(screen.getByTestId('laravel-version-11')).toHaveTextContent(
            'export_wizard.laravel.options_step.version_legacy'
        );
        expect(screen.getByTestId('laravel-version-10')).toHaveTextContent(
            'export_wizard.laravel.options_step.version_legacy'
        );
        expect(screen.getByTestId('laravel-version-select')).toHaveTextContent(
            'export_wizard.laravel.options_step.version_recommended'
        );
        expect(screen.getByTestId('laravel-version-13')).toHaveTextContent(
            'export_wizard.laravel.options_step.version_recommended'
        );
        expect(
            screen.getAllByTestId('laravel-version-badge-legacy')
        ).toHaveLength(2);
    });

    it('shows the Legacy warning only for Laravel 10 and 11 and keeps export available', async () => {
        await openLaravelBranch();

        const selectVersion = async (version: string) => {
            await userEvent.click(screen.getByTestId('laravel-version-select'));
            await userEvent.click(
                screen.getByTestId(`laravel-version-${version}`)
            );
        };

        expect(
            screen.queryByTestId('laravel-legacy-warning-trigger')
        ).not.toBeInTheDocument();
        expect(
            screen.queryByTestId('laravel-legacy-warning')
        ).not.toBeInTheDocument();

        await selectVersion('10');
        expect(
            screen.getByTestId('laravel-legacy-warning-trigger')
        ).toBeInTheDocument();
        expect(
            screen.getAllByTestId('laravel-legacy-warning-trigger')
        ).toHaveLength(1);
        expect(
            screen.queryByTestId('laravel-legacy-warning')
        ).not.toBeInTheDocument();
        expect(screen.getByTestId('export-laravel-submit')).not.toBeDisabled();

        await selectVersion('11');
        expect(
            screen.getByTestId('laravel-legacy-warning-trigger')
        ).toBeInTheDocument();

        await selectVersion('12');
        expect(
            screen.queryByTestId('laravel-legacy-warning-trigger')
        ).not.toBeInTheDocument();

        await selectVersion('13');
        expect(
            screen.queryByTestId('laravel-legacy-warning-trigger')
        ).not.toBeInTheDocument();
        expect(mockedExportLaravelMigrations).not.toHaveBeenCalled();
    });

    it('places one Legacy warning trigger beside the version selector and outside the dropdown', async () => {
        await openLaravelBranch();
        await userEvent.click(screen.getByTestId('laravel-version-select'));
        await userEvent.click(screen.getByTestId('laravel-version-10'));

        const selectTrigger = screen.getByTestId('laravel-version-select');
        const warningTrigger = screen.getByTestId(
            'laravel-legacy-warning-trigger'
        );

        expect(warningTrigger.tagName).toBe('BUTTON');
        expect(warningTrigger).toHaveAttribute('type', 'button');
        expect(selectTrigger.contains(warningTrigger)).toBe(false);
        expect(warningTrigger.parentElement).toBe(selectTrigger.parentElement);
        expect(
            screen.queryByTestId('laravel-legacy-warning')
        ).not.toBeInTheDocument();

        await userEvent.click(selectTrigger);
        expect(
            screen
                .getByTestId('laravel-version-10')
                .querySelector('[data-testid="laravel-legacy-warning-trigger"]')
        ).toBeNull();
        expect(
            screen.getAllByTestId('laravel-legacy-warning-trigger')
        ).toHaveLength(1);
    });

    it('opens the Legacy explanation on hover, keyboard focus, and deliberate activation', async () => {
        await openLaravelBranch();
        await userEvent.click(screen.getByTestId('laravel-version-select'));
        await userEvent.click(screen.getByTestId('laravel-version-11'));

        const warningTrigger = screen.getByTestId(
            'laravel-legacy-warning-trigger'
        );
        const openTooltips = () =>
            document.querySelectorAll(
                '[data-testid="laravel-legacy-warning-tooltip"][data-state="delayed-open"], [data-testid="laravel-legacy-warning-tooltip"][data-state="instant-open"]'
            );

        await userEvent.hover(warningTrigger);
        await waitFor(() => {
            expect(openTooltips()).toHaveLength(1);
        });
        expect(openTooltips()[0]).toHaveTextContent(
            'export_wizard.laravel.options_step.legacy_warning_title'
        );
        expect(openTooltips()[0]).toHaveTextContent(
            'export_wizard.laravel.options_step.legacy_warning_description'
        );
        expect(
            screen.queryByTestId('laravel-legacy-warning-popover')
        ).not.toBeInTheDocument();

        fireEvent.pointerLeave(warningTrigger);
        fireEvent.mouseLeave(warningTrigger);
        await waitFor(() => {
            expect(openTooltips()).toHaveLength(0);
        });

        screen.getByTestId('laravel-version-select').focus();
        await userEvent.tab();
        expect(warningTrigger).toHaveFocus();
        await waitFor(() => {
            expect(openTooltips()).toHaveLength(1);
        });
        expect(
            screen.queryByTestId('laravel-legacy-warning-popover')
        ).not.toBeInTheDocument();

        await userEvent.click(warningTrigger);
        expect(
            screen.getByTestId('laravel-legacy-warning-popover')
        ).toHaveTextContent(
            'export_wizard.laravel.options_step.legacy_warning_description'
        );
        expect(openTooltips()).toHaveLength(0);
        expect(
            screen.queryByTestId('laravel-version-11')
        ).not.toBeInTheDocument();
        expect(mockedExportLaravelMigrations).not.toHaveBeenCalled();

        await userEvent.keyboard('{Escape}');
        await waitFor(() => {
            expect(
                screen.queryByTestId('laravel-legacy-warning-popover')
            ).not.toBeInTheDocument();
        });
        expect(
            screen.getByTestId('export-laravel-options-step')
        ).toBeInTheDocument();
        expect(openTooltips()).toHaveLength(0);

        await userEvent.pointer({
            keys: '[TouchA]',
            target: warningTrigger,
        });
        expect(
            screen.getByTestId('laravel-legacy-warning-popover')
        ).toBeInTheDocument();
        expect(openTooltips()).toHaveLength(0);
        expect(mockedExportLaravelMigrations).not.toHaveBeenCalled();
    });

    it('removes an open Legacy explanation when switching to a maintained version', async () => {
        await openLaravelBranch();
        await userEvent.click(screen.getByTestId('laravel-version-select'));
        await userEvent.click(screen.getByTestId('laravel-version-10'));
        await userEvent.click(
            screen.getByTestId('laravel-legacy-warning-trigger')
        );
        expect(
            screen.getByTestId('laravel-legacy-warning-popover')
        ).toBeInTheDocument();

        await userEvent.click(screen.getByTestId('laravel-version-select'));
        await userEvent.click(screen.getByTestId('laravel-version-12'));

        expect(
            screen.queryByTestId('laravel-legacy-warning-trigger')
        ).not.toBeInTheDocument();
        expect(
            screen.queryByTestId('laravel-legacy-warning-popover')
        ).not.toBeInTheDocument();
        expect(
            screen.queryByTestId('laravel-legacy-warning-tooltip')
        ).not.toBeInTheDocument();
        expect(
            screen.getByLabelText(
                'export_wizard.laravel.options_step.include_indexes'
            )
        ).toBeChecked();
        expect(
            screen.getByLabelText(
                'export_wizard.laravel.options_step.include_foreign_keys'
            )
        ).toBeChecked();
        expect(screen.getByTestId('export-laravel-submit')).not.toBeDisabled();
        expect(mockedExportLaravelMigrations).not.toHaveBeenCalled();
    });

    it('preserves Laravel 10 through 13 payloads and option state across version changes', async () => {
        await openLaravelBranch();

        await userEvent.click(
            screen.getByLabelText(
                'export_wizard.laravel.options_step.include_indexes'
            )
        );
        await userEvent.click(
            screen.getByLabelText(
                'export_wizard.laravel.options_step.include_foreign_keys'
            )
        );

        for (const version of ['10', '11', '12', '13'] as const) {
            await userEvent.click(screen.getByTestId('laravel-version-select'));
            await userEvent.click(
                screen.getByTestId(`laravel-version-${version}`)
            );
            expect(
                screen.getByLabelText(
                    'export_wizard.laravel.options_step.include_indexes'
                )
            ).not.toBeChecked();
            expect(
                screen.getByLabelText(
                    'export_wizard.laravel.options_step.include_foreign_keys'
                )
            ).not.toBeChecked();
        }

        await userEvent.click(screen.getByTestId('export-laravel-submit'));

        expect(mockedExportLaravelMigrations).toHaveBeenCalledTimes(1);
        expect(mockedExportLaravelMigrations).toHaveBeenCalledWith('42', {
            laravelVersion: '13',
            includeIndexes: false,
            includeForeignKeys: false,
            content: currentDiagram,
        });
    });

    it('exports Laravel 10 without an extra generation request', async () => {
        await openLaravelBranch();

        await userEvent.click(screen.getByTestId('laravel-version-select'));
        await userEvent.click(screen.getByTestId('laravel-version-10'));
        expect(mockedExportLaravelMigrations).not.toHaveBeenCalled();

        await userEvent.click(screen.getByTestId('export-laravel-submit'));

        expect(mockedExportLaravelMigrations).toHaveBeenCalledTimes(1);
        expect(mockedExportLaravelMigrations).toHaveBeenCalledWith('42', {
            laravelVersion: '10',
            includeIndexes: true,
            includeForeignKeys: true,
            content: currentDiagram,
        });
    });

    it('keeps keyboard Laravel version selection usable', async () => {
        await openLaravelBranch();

        const trigger = screen.getByTestId('laravel-version-select');
        trigger.focus();
        await userEvent.keyboard('{Enter}');
        await userEvent.keyboard('{ArrowUp}');
        await userEvent.keyboard('{Enter}');

        expect(screen.getByTestId('laravel-version-select')).toHaveTextContent(
            '12'
        );
        expect(
            screen.queryByTestId('laravel-legacy-warning-trigger')
        ).not.toBeInTheDocument();
    });
});
