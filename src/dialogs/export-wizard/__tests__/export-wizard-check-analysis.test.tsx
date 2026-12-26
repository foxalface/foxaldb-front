import React from 'react';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ExportWizardDialog } from '../export-wizard-dialog';
import { DatabaseType } from '@/lib/domain/database-type';
import {
    buildProductsExportDiagram,
    productsResolvedAnalysisResponse,
} from '@/lib/domain/check-analysis/__tests__/products-export-fixture';
import { decodeTrustedCheckAnalysis } from '@/lib/domain/check-analysis/decode-response';
import { buildCheckAnalysisSnapshot } from '@/lib/domain/check-analysis/snapshot';
import { checkAnalysisSourceFingerprintHex } from '@/lib/domain/check-analysis/source-identity';
import type { Diagram } from '@/lib/domain/diagram';
import { createFilterGroup } from '@/lib/domain/filter-expression';
import type * as ExportSqlScript from '@/lib/data/sql-export/export-sql-script';

type ExportBaseSqlOptions = Parameters<typeof ExportSqlScript.exportBaseSQL>[0];

const isDbmlSqlCall = (call: unknown[]): boolean => {
    const options = call[0];

    return (
        typeof options === 'object' &&
        options !== null &&
        'isDBMLFlow' in options &&
        options.isDBMLFlow === true
    );
};

const {
    analyzeDiagramChecksMock,
    exportRailsProjectMock,
    exportBaseSQLMock,
    exportDjangoProjectMock,
    exportDrizzleProjectMock,
    exportEfCoreProjectMock,
} = vi.hoisted(() => ({
    analyzeDiagramChecksMock: vi.fn(),
    exportRailsProjectMock: vi.fn(),
    exportBaseSQLMock: vi.fn(),
    exportDjangoProjectMock: vi.fn(),
    exportDrizzleProjectMock: vi.fn(),
    exportEfCoreProjectMock: vi.fn(),
}));

vi.mock('@/lib/api/analyze-diagram-checks', () => ({
    analyzeDiagramChecks: analyzeDiagramChecksMock,
}));

vi.mock('@/lib/api/rails-export', () => ({
    exportRailsProject: exportRailsProjectMock,
}));

vi.mock('@/lib/api/django-export', () => ({
    exportDjangoProject: exportDjangoProjectMock,
}));

vi.mock('@/lib/api/drizzle-export', () => ({
    exportDrizzleProject: exportDrizzleProjectMock,
}));

vi.mock('@/lib/api/ef-core-export', () => ({
    exportEfCoreProject: exportEfCoreProjectMock,
}));

vi.mock('@/lib/data/sql-export/export-sql-script', async (importOriginal) => {
    const actual = await importOriginal<typeof ExportSqlScript>();

    return {
        ...actual,
        exportBaseSQL: (options: ExportBaseSqlOptions) =>
            exportBaseSQLMock(options),
    };
});

const dialogMocks = {
    closeExportWizardDialog: vi.fn(),
    openExportSQLDialog: vi.fn(),
    openExportDiagramDialog: vi.fn(),
};

const authState = {
    isAuthenticated: true,
    user: { id: 7 },
};

const locationState = {
    onlineDiagramId: '42' as string | null,
};

const chartDbState = {
    databaseType: DatabaseType.POSTGRESQL,
    currentDiagram: buildProductsExportDiagram() as Diagram,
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
    useOnlineDiagramId: () => locationState.onlineDiagramId,
    useDiagramLocation: () => ({
        location:
            locationState.onlineDiagramId === null
                ? null
                : {
                      type: 'online',
                      diagramId: locationState.onlineDiagramId,
                  },
        setDiagramLocation: () => undefined,
    }),
}));

vi.mock('@/hooks/use-export-image', () => ({
    useExportImage: () => ({
        getEditorViewportSnapshot: () => null,
    }),
}));

vi.mock('@/hooks/use-theme', () => ({
    useTheme: () => ({
        effectiveTheme: 'light',
    }),
}));

vi.mock('@/lib/download-blob', () => ({
    downloadBlob: vi.fn(),
}));

vi.mock('react-i18next', () => ({
    useTranslation: () => ({
        t: (key: string) => key,
    }),
}));

vi.mock('@/components/code-snippet/code-snippet', () => ({
    CodeSnippet: ({ code }: { code: string }) => (
        <div data-testid="code-snippet">
            <pre>{code}</pre>
        </div>
    ),
}));

vi.mock('../visual/visual-export-preview-panel', () => ({
    VisualExportPreviewPanel: () => (
        <div data-testid="visual-export-preview-panel" />
    ),
}));

const productsDiagramWithPartialSavedFilter = (): Diagram => ({
    ...buildProductsExportDiagram(),
    savedFilters: [
        {
            id: 'saved-id-price',
            name: 'Id and price',
            expression: createFilterGroup(
                'or',
                [
                    {
                        kind: 'condition',
                        id: 'field-id',
                        target: 'field',
                        property: 'name',
                        operator: 'is',
                        value: 'id',
                    },
                    {
                        kind: 'condition',
                        id: 'field-price',
                        target: 'field',
                        property: 'name',
                        operator: 'is',
                        value: 'price',
                    },
                ],
                'saved-root'
            ),
        },
        {
            id: 'saved-id-discount',
            name: 'Id and discount',
            expression: createFilterGroup(
                'or',
                [
                    {
                        kind: 'condition',
                        id: 'field-id-discount',
                        target: 'field',
                        property: 'name',
                        operator: 'is',
                        value: 'id',
                    },
                    {
                        kind: 'condition',
                        id: 'field-discount',
                        target: 'field',
                        property: 'name',
                        operator: 'is',
                        value: 'discount',
                    },
                ],
                'saved-root-discount'
            ),
        },
    ],
});

const applySavedFieldCheckPartialFilter = async () => {
    await userEvent.click(screen.getByTestId('export-filter-trigger'));
    await userEvent.click(screen.getByTestId('export-filter-mode-saved'));
    await userEvent.click(
        screen.getByTestId('export-filter-saved-saved-id-discount')
    );
};

const trustedForCurrentDiagram = (
    diagram: Diagram = chartDbState.currentDiagram
) => {
    const { snapshot, identities } = buildCheckAnalysisSnapshot(diagram);

    return decodeTrustedCheckAnalysis(
        snapshot,
        identities,
        productsResolvedAnalysisResponse,
        checkAnalysisSourceFingerprintHex(diagram)
    );
};

describe('Export wizard CHECK analysis session', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        authState.isAuthenticated = true;
        authState.user = { id: 7 };
        locationState.onlineDiagramId = '42';
        chartDbState.databaseType = DatabaseType.POSTGRESQL;
        chartDbState.currentDiagram = productsDiagramWithPartialSavedFilter();
        exportBaseSQLMock.mockImplementation(
            async (options: ExportBaseSqlOptions) => {
                if (options.isDBMLFlow) {
                    const actual = await vi.importActual<
                        typeof ExportSqlScript
                    >('@/lib/data/sql-export/export-sql-script');
                    return actual.exportBaseSQL(options);
                }

                return 'CREATE TABLE products ();';
            }
        );
        exportRailsProjectMock.mockResolvedValue({
            success: true,
            filename: 'products-rails.zip',
            files: [{ path: 'README.md', content: '# Rails' }],
            notes: [],
        });
        const frameworkZipSuccess = {
            success: true as const,
            filename: 'products-framework.zip',
            files: [{ path: 'README.md', content: '# OK' }],
            notes: [],
        };
        exportDjangoProjectMock.mockResolvedValue(frameworkZipSuccess);
        exportDrizzleProjectMock.mockResolvedValue(frameworkZipSuccess);
        exportEfCoreProjectMock.mockResolvedValue(frameworkZipSuccess);
        analyzeDiagramChecksMock.mockImplementation(async () =>
            trustedForCurrentDiagram()
        );
    });

    it('does not request analysis when the wizard opens', async () => {
        render(<ExportWizardDialog dialog={{ open: true }} />);

        expect(
            screen.getByRole('button', {
                name: 'export_wizard.targets.sql.title',
            })
        ).toBeInTheDocument();
        expect(analyzeDiagramChecksMock).not.toHaveBeenCalled();
    });

    it('does not request analysis for unfiltered SQL preview', async () => {
        render(<ExportWizardDialog dialog={{ open: true }} />);
        await userEvent.click(
            screen.getByRole('button', {
                name: 'export_wizard.targets.sql.title',
            })
        );
        await userEvent.click(screen.getByText('PostgreSQL'));

        await waitFor(() => {
            expect(exportBaseSQLMock).toHaveBeenCalled();
        });
        expect(analyzeDiagramChecksMock).not.toHaveBeenCalled();
    });

    it('does not request analysis for visual export', async () => {
        render(<ExportWizardDialog dialog={{ open: true }} />);
        await userEvent.click(
            screen.getByRole('button', {
                name: 'export_wizard.targets.png.title',
            })
        );

        expect(analyzeDiagramChecksMock).not.toHaveBeenCalled();
    });

    it.each([
        {
            targetKey: 'django',
            title: 'export_wizard.targets.django.title',
            exportMock: () => exportDjangoProjectMock,
            downloadTestId: 'export-django-download-zip',
        },
        {
            targetKey: 'drizzle',
            title: 'export_wizard.targets.drizzle.title',
            exportMock: () => exportDrizzleProjectMock,
            downloadTestId: 'export-drizzle-download-zip',
        },
        {
            targetKey: 'ef_core',
            title: 'export_wizard.targets.ef_core.title',
            exportMock: () => exportEfCoreProjectMock,
            downloadTestId: 'export-ef-core-download-zip',
        },
    ] as const)(
        'does not request analysis or show shared warning for $targetKey with a partial filter',
        async ({ title, exportMock, downloadTestId }) => {
            const frameworkExport = exportMock();
            render(<ExportWizardDialog dialog={{ open: true }} />);

            await userEvent.click(
                screen.getByRole('button', {
                    name: title,
                })
            );
            await applySavedFieldCheckPartialFilter();

            await waitFor(() => {
                expect(frameworkExport.mock.calls.length).toBeGreaterThan(0);
            });

            expect(analyzeDiagramChecksMock).not.toHaveBeenCalled();
            expect(
                screen.queryByTestId('export-check-omission-trigger')
            ).not.toBeInTheDocument();
            await waitFor(() => {
                expect(screen.getByTestId(downloadTestId)).toBeInTheDocument();
            });
        }
    );

    it.each([
        {
            targetKey: 'django',
            title: 'export_wizard.targets.django.title',
            exportMock: () => exportDjangoProjectMock,
            downloadTestId: 'export-django-download-zip',
        },
        {
            targetKey: 'drizzle',
            title: 'export_wizard.targets.drizzle.title',
            exportMock: () => exportDrizzleProjectMock,
            downloadTestId: 'export-drizzle-download-zip',
        },
        {
            targetKey: 'ef_core',
            title: 'export_wizard.targets.ef_core.title',
            exportMock: () => exportEfCoreProjectMock,
            downloadTestId: 'export-ef-core-download-zip',
        },
    ] as const)(
        'does not wait for pending SQL analysis when switching to $targetKey',
        async ({ title, exportMock, downloadTestId }) => {
            const frameworkExport = exportMock();
            let resolveAnalysis: ((value: unknown) => void) | undefined;
            analyzeDiagramChecksMock.mockImplementation(
                () =>
                    new Promise((resolve) => {
                        resolveAnalysis = resolve;
                    })
            );

            render(<ExportWizardDialog dialog={{ open: true }} />);
            await openSqlPostgresPreview();
            await applySavedPartialFilter();

            await waitFor(() => {
                expect(analyzeDiagramChecksMock).toHaveBeenCalledTimes(1);
            });

            const sqlCallsBeforeSwitch = exportBaseSQLMock.mock.calls.length;

            await userEvent.click(screen.getByText('export_wizard.back'));
            if (
                screen.queryByRole('button', {
                    name: title,
                }) === null
            ) {
                await userEvent.click(screen.getByText('export_wizard.back'));
            }
            const frameworkCallsBeforeSwitch =
                frameworkExport.mock.calls.length;

            await userEvent.click(
                screen.getByRole('button', {
                    name: title,
                })
            );

            await waitFor(() => {
                expect(frameworkExport.mock.calls.length).toBeGreaterThan(
                    frameworkCallsBeforeSwitch
                );
            });

            const frameworkCallsAfterSwitch = frameworkExport.mock.calls.length;

            expect(analyzeDiagramChecksMock).toHaveBeenCalledTimes(1);
            expect(
                screen.queryByTestId('export-check-omission-trigger')
            ).not.toBeInTheDocument();
            expect(screen.getByTestId(downloadTestId)).toBeInTheDocument();
            expect(exportBaseSQLMock).toHaveBeenCalledTimes(
                sqlCallsBeforeSwitch
            );

            resolveAnalysis?.(
                trustedForCurrentDiagram(chartDbState.currentDiagram)
            );

            await waitFor(() => {
                expect(analyzeDiagramChecksMock).toHaveBeenCalledTimes(1);
            });
            expect(frameworkExport.mock.calls.length).toBe(
                frameworkCallsAfterSwitch
            );
            expect(exportBaseSQLMock).toHaveBeenCalledTimes(
                sqlCallsBeforeSwitch
            );
        }
    );

    it('waits for settled analysis before the first Rails generation', async () => {
        let resolveAnalysis: ((value: unknown) => void) | undefined;
        analyzeDiagramChecksMock.mockImplementation(
            () =>
                new Promise((resolve) => {
                    resolveAnalysis = resolve;
                })
        );

        render(<ExportWizardDialog dialog={{ open: true }} />);
        await userEvent.click(
            screen.getByRole('button', {
                name: 'export_wizard.targets.rails.title',
            })
        );

        await waitFor(() => {
            expect(exportRailsProjectMock).toHaveBeenCalledTimes(1);
        });
        expect(analyzeDiagramChecksMock).not.toHaveBeenCalled();

        await userEvent.click(screen.getByTestId('export-filter-trigger'));
        await userEvent.click(screen.getByTestId('export-filter-mode-saved'));
        await userEvent.click(
            screen.getByTestId('export-filter-saved-saved-id-price')
        );

        await waitFor(() => {
            expect(analyzeDiagramChecksMock.mock.calls.length).toBeGreaterThan(
                0
            );
        });

        expect(exportRailsProjectMock).toHaveBeenCalledTimes(1);
        resolveAnalysis?.(trustedForCurrentDiagram());

        await waitFor(() => {
            expect(exportRailsProjectMock).toHaveBeenCalledTimes(2);
        });
        await waitFor(() => {
            expect(exportRailsProjectMock).toHaveBeenCalledTimes(2);
        });
        expect(analyzeDiagramChecksMock).toHaveBeenCalledTimes(1);
    });

    it('D. blocks copy while CHECK analysis is pending and restores it after settlement', async () => {
        let resolveAnalysis: ((value: unknown) => void) | undefined;
        analyzeDiagramChecksMock.mockImplementation(
            () =>
                new Promise((resolve) => {
                    resolveAnalysis = resolve;
                })
        );
        chartDbState.currentDiagram = productsDiagramWithPartialSavedFilter();

        render(<ExportWizardDialog dialog={{ open: true }} />);
        await userEvent.click(
            screen.getByRole('button', {
                name: 'export_wizard.targets.sql.title',
            })
        );
        await userEvent.click(screen.getByText('PostgreSQL'));

        await userEvent.click(screen.getByTestId('export-filter-trigger'));
        await userEvent.click(screen.getByTestId('export-filter-mode-saved'));
        await userEvent.click(
            screen.getByTestId('export-filter-saved-saved-id-price')
        );

        await waitFor(() => {
            expect(analyzeDiagramChecksMock).toHaveBeenCalled();
        });

        expect(screen.getByTestId('code-snippet-copy')).toHaveAttribute(
            'disabled'
        );

        expect(
            screen.queryByTestId('export-check-omission-trigger')
        ).not.toBeInTheDocument();

        resolveAnalysis?.(
            trustedForCurrentDiagram(chartDbState.currentDiagram)
        );

        await waitFor(() => {
            expect(screen.getByTestId('code-snippet-copy')).not.toHaveAttribute(
                'disabled'
            );
        });

        await waitFor(() => {
            expect(
                screen.getByTestId('export-check-omission-trigger')
            ).toBeInTheDocument();
        });
    });

    const openSqlPostgresPreview = async () => {
        await userEvent.click(
            screen.getByRole('button', {
                name: 'export_wizard.targets.sql.title',
            })
        );
        await userEvent.click(screen.getByText('PostgreSQL'));
        await waitFor(() => {
            expect(exportBaseSQLMock).toHaveBeenCalled();
        });
    };

    const applySavedPartialFilter = async () => {
        await userEvent.click(screen.getByTestId('export-filter-trigger'));
        await userEvent.click(screen.getByTestId('export-filter-mode-saved'));
        await userEvent.click(
            screen.getByTestId('export-filter-saved-saved-id-price')
        );
    };

    const expectSingleWarningInFooterCluster = (primaryTestId?: string) => {
        const cluster = screen.getByTestId(
            'export-wizard-footer-primary-cluster'
        );
        const triggers = within(cluster).getAllByTestId(
            'export-check-omission-trigger'
        );

        expect(triggers).toHaveLength(1);
        expect(
            screen.queryByTestId('export-wizard-title-row')
        ).not.toBeInTheDocument();
        expect(
            screen.queryAllByTestId('export-check-omission-trigger')
        ).toHaveLength(1);

        if (primaryTestId) {
            const primary = within(cluster).getByTestId(primaryTestId);
            expect(
                triggers[0]?.compareDocumentPosition(primary) &
                    Node.DOCUMENT_POSITION_FOLLOWING
            ).toBeTruthy();
        }
    };

    const expectWarningAbsentFromPreviewContainer = (
        containerTestId: string
    ) => {
        const container = screen.getByTestId(containerTestId);

        expect(
            within(container).queryByTestId('export-check-omission-trigger')
        ).not.toBeInTheDocument();
    };

    it('disables SQL download while CHECK analysis is pending', async () => {
        let resolveAnalysis: ((value: unknown) => void) | undefined;
        analyzeDiagramChecksMock.mockImplementation(
            () =>
                new Promise((resolve) => {
                    resolveAnalysis = resolve;
                })
        );

        render(<ExportWizardDialog dialog={{ open: true }} />);
        await openSqlPostgresPreview();
        await applySavedPartialFilter();

        await waitFor(() => {
            expect(analyzeDiagramChecksMock).toHaveBeenCalled();
        });

        expect(
            screen.queryByTestId('export-sql-download')
        ).not.toBeInTheDocument();

        resolveAnalysis?.(
            trustedForCurrentDiagram(chartDbState.currentDiagram)
        );

        await waitFor(() => {
            expect(
                screen.getByTestId('export-sql-download')
            ).toBeInTheDocument();
        });
    });

    it('keeps export actions disabled until CHECK analysis and output sync settle', async () => {
        let resolveAnalysis: ((value: unknown) => void) | undefined;
        analyzeDiagramChecksMock.mockImplementation(
            () =>
                new Promise((resolve) => {
                    resolveAnalysis = resolve;
                })
        );
        exportBaseSQLMock.mockImplementation(
            () =>
                new Promise((resolve) => {
                    setTimeout(() => resolve('CREATE TABLE products ();'), 50);
                })
        );

        render(<ExportWizardDialog dialog={{ open: true }} />);
        await openSqlPostgresPreview();
        const initialSqlCalls = exportBaseSQLMock.mock.calls.length;
        await applySavedPartialFilter();

        await waitFor(() => {
            expect(analyzeDiagramChecksMock).toHaveBeenCalled();
        });

        expect(screen.getByTestId('code-snippet-copy')).toHaveAttribute(
            'disabled'
        );

        resolveAnalysis?.(
            trustedForCurrentDiagram(chartDbState.currentDiagram)
        );

        await waitFor(() => {
            expect(exportBaseSQLMock.mock.calls.length).toBeGreaterThan(
                initialSqlCalls
            );
        });

        await waitFor(() => {
            expect(screen.getByTestId('code-snippet-copy')).not.toHaveAttribute(
                'disabled'
            );
        });
    });

    it('recovers export actions after a conservative analysis fallback', async () => {
        analyzeDiagramChecksMock.mockRejectedValueOnce(new Error('offline'));

        render(<ExportWizardDialog dialog={{ open: true }} />);
        await openSqlPostgresPreview();
        await applySavedPartialFilter();

        await waitFor(() => {
            expect(analyzeDiagramChecksMock).toHaveBeenCalled();
        });

        await waitFor(() => {
            expect(
                screen.getByTestId('export-sql-download')
            ).not.toBeDisabled();
        });
        await waitFor(() => {
            expect(screen.getByTestId('code-snippet-copy')).not.toHaveAttribute(
                'disabled'
            );
        });
    });

    it('does not issue extra CHECK analysis when browsing the filter popover', async () => {
        render(<ExportWizardDialog dialog={{ open: true }} />);
        await openSqlPostgresPreview();
        await applySavedPartialFilter();

        await waitFor(() => {
            expect(analyzeDiagramChecksMock).toHaveBeenCalledTimes(1);
        });

        await userEvent.click(screen.getByTestId('export-filter-trigger'));
        await userEvent.click(screen.getByTestId('export-filter-mode-saved'));
        await userEvent.click(screen.getByTestId('export-filter-back'));
        await userEvent.keyboard('{Escape}');

        expect(analyzeDiagramChecksMock).toHaveBeenCalledTimes(1);
    });

    it('does not trigger extra analysis or SQL generation when opening warning details', async () => {
        render(<ExportWizardDialog dialog={{ open: true }} />);
        await openSqlPostgresPreview();
        await applySavedPartialFilter();

        await waitFor(() => {
            expect(
                screen.getByTestId('export-check-omission-trigger')
            ).toBeInTheDocument();
        });

        const analyzeCalls = analyzeDiagramChecksMock.mock.calls.length;
        const sqlCalls = exportBaseSQLMock.mock.calls.length;

        await userEvent.click(
            screen.getByTestId('export-check-omission-trigger')
        );

        expect(analyzeDiagramChecksMock).toHaveBeenCalledTimes(analyzeCalls);
        expect(exportBaseSQLMock).toHaveBeenCalledTimes(sqlCalls);
        expect(
            screen.getByTestId('export-check-omission-popover')
        ).toBeInTheDocument();
    });

    it('renders one CHECK omission warning beside the footer export action on SQL preview', async () => {
        render(<ExportWizardDialog dialog={{ open: true }} />);
        await openSqlPostgresPreview();
        await applySavedPartialFilter();

        await waitFor(() => {
            expectSingleWarningInFooterCluster('export-sql-download');
        });

        expectWarningAbsentFromPreviewContainer('export-sql-preview-container');
    });

    it('renders the CHECK omission warning beside the footer export action on DBML preview', async () => {
        render(<ExportWizardDialog dialog={{ open: true }} />);

        await userEvent.click(
            screen.getByRole('button', {
                name: 'export_wizard.targets.dbml.title',
            })
        );
        await applySavedPartialFilter();

        await waitFor(() => {
            expect(analyzeDiagramChecksMock).toHaveBeenCalled();
        });
        await waitFor(() => {
            expectSingleWarningInFooterCluster('export-dbml-download');
        });
        expectWarningAbsentFromPreviewContainer(
            'export-dbml-preview-container'
        );
        expect(screen.getByTestId('code-snippet').textContent).toContain(
            'Table "public"."products"'
        );
    });

    it('keeps DBML download unavailable while CHECK analysis is pending and generates after settlement', async () => {
        let resolveAnalysis: ((value: unknown) => void) | undefined;
        analyzeDiagramChecksMock.mockImplementation(
            () =>
                new Promise((resolve) => {
                    resolveAnalysis = resolve;
                })
        );

        render(<ExportWizardDialog dialog={{ open: true }} />);
        await userEvent.click(
            screen.getByRole('button', {
                name: 'export_wizard.targets.dbml.title',
            })
        );
        await applySavedPartialFilter();

        await waitFor(() => {
            expect(analyzeDiagramChecksMock).toHaveBeenCalledTimes(1);
        });

        expect(
            screen.queryByTestId('export-dbml-download')
        ).not.toBeInTheDocument();
        expect(
            screen.queryByTestId('export-check-omission-trigger')
        ).not.toBeInTheDocument();

        const dbmlSqlCallsWhilePending =
            exportBaseSQLMock.mock.calls.filter(isDbmlSqlCall).length;

        resolveAnalysis?.(
            trustedForCurrentDiagram(chartDbState.currentDiagram)
        );

        await waitFor(() => {
            expectSingleWarningInFooterCluster('export-dbml-download');
        });
        expect(screen.getByTestId('code-snippet').textContent).toContain(
            'Table "public"."products"'
        );
        expect(analyzeDiagramChecksMock).toHaveBeenCalledTimes(1);

        const dbmlSqlCallsAfterSettle =
            exportBaseSQLMock.mock.calls.filter(isDbmlSqlCall).length;
        expect(dbmlSqlCallsAfterSettle).toBeGreaterThanOrEqual(
            dbmlSqlCallsWhilePending
        );
    });

    it('renders the CHECK omission warning beside the footer export action on JSON download', async () => {
        render(<ExportWizardDialog dialog={{ open: true }} />);

        await userEvent.click(
            screen.getByRole('button', {
                name: 'export_wizard.targets.diagram_json.title',
            })
        );
        await applySavedFieldCheckPartialFilter();

        await waitFor(() => {
            expect(analyzeDiagramChecksMock).toHaveBeenCalled();
        });
        await waitFor(() => {
            expectSingleWarningInFooterCluster('export-json-download');
        });
        expectWarningAbsentFromPreviewContainer(
            'export-json-preview-container'
        );
    });

    it('renders the CHECK omission warning beside the footer export action on Rails result', async () => {
        render(<ExportWizardDialog dialog={{ open: true }} />);

        await userEvent.click(
            screen.getByRole('button', {
                name: 'export_wizard.targets.rails.title',
            })
        );
        await applySavedFieldCheckPartialFilter();

        await waitFor(() => {
            expect(analyzeDiagramChecksMock).toHaveBeenCalled();
        });
        await waitFor(() => {
            expectSingleWarningInFooterCluster();
        });
    });

    it('does not carry warning details across SQL dialect target changes', async () => {
        render(<ExportWizardDialog dialog={{ open: true }} />);
        await openSqlPostgresPreview();
        await applySavedPartialFilter();

        await waitFor(() => {
            expect(
                screen.getByTestId('export-check-omission-trigger')
            ).toBeInTheDocument();
        });

        await userEvent.click(
            screen.getByRole('button', { name: 'export_wizard.back' })
        );
        await userEvent.click(screen.getByText('MySQL'));

        await waitFor(() => {
            expect(exportBaseSQLMock).toHaveBeenCalled();
        });

        expect(
            screen.queryByTestId('export-check-omission-popover')
        ).not.toBeInTheDocument();
    });
});
