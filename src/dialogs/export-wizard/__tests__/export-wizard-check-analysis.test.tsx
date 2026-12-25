import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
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

const { analyzeDiagramChecksMock, exportRailsProjectMock, exportBaseSQLMock } =
    vi.hoisted(() => ({
        analyzeDiagramChecksMock: vi.fn(),
        exportRailsProjectMock: vi.fn(),
        exportBaseSQLMock: vi.fn(),
    }));

vi.mock('@/lib/api/analyze-diagram-checks', () => ({
    analyzeDiagramChecks: analyzeDiagramChecksMock,
}));

vi.mock('@/lib/api/rails-export', () => ({
    exportRailsProject: exportRailsProjectMock,
}));

vi.mock('@/lib/data/sql-export/export-sql-script', () => ({
    exportBaseSQL: exportBaseSQLMock,
}));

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
    ],
});

const trustedForCurrentDiagram = () => {
    const diagram = chartDbState.currentDiagram;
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
        exportBaseSQLMock.mockResolvedValue('CREATE TABLE products ();');
        exportRailsProjectMock.mockResolvedValue({
            success: true,
            filename: 'products-rails.zip',
            files: [{ path: 'README.md', content: '# Rails' }],
            notes: [],
        });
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
});
