import React from 'react';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Dialog, DialogContent } from '@/components/dialog/dialog';
import { AlertProvider } from '@/context/alert-context/alert-provider';
import { LocalConfigProvider } from '@/context/local-config-context/local-config-provider';
import { ThemeProvider } from '@/context/theme-context/theme-provider';
import type { Diagram } from '@/lib/domain/diagram';
import { decodeSchemaMergeCompareResponse } from '@/lib/schema-merge/compare-response';
import type { DiffOperation } from '@/lib/schema-merge/diff-types';
import { MergeResultStep } from '../merge-result-step';
import type { MergeWizardApplyContext } from '../merge-wizard-apply-context';

vi.mock('react-i18next', () => ({
    useTranslation: () => ({
        t: (key: string, options?: Record<string, unknown>) =>
            options
                ? `${key} ${Object.entries(options)
                      .map(([name, value]) => `${name}:${String(value)}`)
                      .join(' ')}`
                : key,
    }),
}));

const fixturesDir = join(
    dirname(fileURLToPath(import.meta.url)),
    '../../../lib/schema-merge/__tests__/fixtures/owner-sql'
);

const asDiagram = (name: string): Diagram => {
    const diagram = JSON.parse(
        readFileSync(join(fixturesDir, name), 'utf8')
    ) as Diagram;
    return {
        ...diagram,
        createdAt: new Date(diagram.createdAt),
        updatedAt: new Date(diagram.updatedAt),
    };
};

const applyContext = (
    compareFile: string,
    includeDeletions: boolean
): MergeWizardApplyContext => {
    const decoded = decodeSchemaMergeCompareResponse(
        JSON.parse(
            readFileSync(join(fixturesDir, compareFile), 'utf8')
        ) as unknown
    );
    if (!decoded) {
        throw new Error(`Could not decode ${compareFile}`);
    }

    return {
        baseDiagram: asDiagram('initial-diagram.json'),
        incomingDiagram: asDiagram('incoming-diagram.json'),
        source: { kind: 'sql' },
        includeDeletions,
        generation: 1,
        response: decoded,
    };
};

const operationId = (
    operations: readonly DiffOperation[],
    predicate: (operation: DiffOperation) => boolean
): string => {
    const operation = operations.find(predicate);
    if (!operation) {
        throw new Error('Missing operation');
    }
    return operation.id;
};

const rowCheckbox = (id: string): HTMLElement =>
    within(screen.getByTestId(`merge-result-row-${id}`)).getByRole('checkbox');

const renderOwner = (
    compareFile: string,
    includeDeletions: boolean,
    onMerge = vi.fn()
) =>
    render(
        <ThemeProvider>
            <LocalConfigProvider>
                <AlertProvider>
                    <Dialog open>
                        <DialogContent className="flex h-[800px] max-h-dvh w-[1200px] flex-col">
                            <MergeResultStep
                                applyContext={applyContext(
                                    compareFile,
                                    includeDeletions
                                )}
                                defaultSchema="public"
                                onBack={vi.fn()}
                                onDone={vi.fn()}
                                onMerge={onMerge}
                                isApplying={false}
                                applyError={null}
                                canApply
                            />
                        </DialogContent>
                    </Dialog>
                </AlertProvider>
            </LocalConfigProvider>
        </ThemeProvider>
    );

describe('owner SQL merge wizard', () => {
    it('shows category labels, counters, and no raw warning codes', () => {
        renderOwner('compare-keep.json', false);

        expect(screen.getAllByText('products').length).toBeGreaterThan(0);
        expect(screen.queryByText('Table products')).not.toBeInTheDocument();
        expect(
            screen.getByText('warehouses.idx_old_code → idx_warehouse_code')
        ).toBeInTheDocument();
        expect(
            screen.getByTestId('merge-result-section-index')
        ).toBeInTheDocument();
        expect(
            screen.getByTestId('merge-result-section-check')
        ).toBeInTheDocument();
        expect(
            screen.queryByTestId('merge-result-section-view')
        ).not.toBeInTheDocument();
        expect(screen.getByTestId('merge-wizard-result-step')).toHaveAttribute(
            'data-selected-count',
            '12'
        );
        expect(
            screen.queryByText('ambiguous_check_replacement')
        ).not.toBeInTheDocument();
        expect(
            screen.queryByText('composite_primary_key_reduction')
        ).not.toBeInTheDocument();
        expect(
            screen.queryByText('surviving_check_requires_deletion')
        ).not.toBeInTheDocument();

        const operations = applyContext('compare-keep.json', false).response
            .operations;
        const blockedRename = operationId(
            operations,
            (operation) =>
                operation.category === 'field' &&
                operation.type === 'rename' &&
                operation.blocked
        );
        const status = screen.getByTestId(
            `merge-result-status-${blockedRename}`
        );
        expect(status).toHaveAttribute(
            'aria-label',
            'merge_wizard.result.warnings.surviving_check_requires_deletion label:rates.price → amount'
        );
        expect(status.querySelector('.text-amber-600')).not.toBeNull();

        expect(
            screen.getByRole('checkbox', {
                name: 'merge_wizard.result.select_change description:merge_wizard.result.action_description.add label:merge_wizard.result.entity.table name:products',
            })
        ).toBeInTheDocument();
    });

    it('disables Merge and shows a collapsed conflict until CHECK cleanup is selected', async () => {
        const user = userEvent.setup();
        renderOwner('compare-deletes.json', true);

        const operations = applyContext('compare-deletes.json', true).response
            .operations;
        const rename = rowCheckbox(
            operationId(
                operations,
                (operation) =>
                    operation.category === 'field' &&
                    operation.type === 'rename'
            )
        );
        expect(rename).toBeChecked();

        const checkDelete = rowCheckbox(
            operationId(
                operations,
                (operation) =>
                    operation.category === 'check' &&
                    operation.type === 'delete' &&
                    operation.identity.table === 'rates'
            )
        );
        await user.click(checkDelete);

        const mergeButton = screen.getByRole('button', {
            name: /merge_wizard.result.merge/,
        });
        expect(mergeButton).toBeDisabled();
        const mergeTrigger = mergeButton.parentElement as HTMLElement;
        mergeTrigger.focus();
        expect(mergeTrigger).toHaveFocus();

        await user.hover(mergeTrigger);
        expect(
            (
                await screen.findAllByText(
                    'merge_wizard.result.merge_disabled_conflict'
                )
            ).length
        ).toBeGreaterThan(0);

        await user.click(
            screen.getByRole('button', {
                name: /merge_wizard.result.sections.field/,
            })
        );
        const collapsedConflict = screen.getByTestId(
            'merge-result-section-conflict-field'
        );
        expect(collapsedConflict).toBeInTheDocument();
        expect(
            collapsedConflict.querySelector('.text-destructive')
        ).not.toBeNull();

        await user.click(
            screen.getByRole('button', {
                name: /merge_wizard.result.sections.field/,
            })
        );
        await user.click(checkDelete);
        expect(
            screen.getByRole('button', { name: /merge_wizard.result.merge/ })
        ).toBeEnabled();
    });

    it('cancels and confirms composite PK reduction without applying twice', async () => {
        const user = userEvent.setup();
        const onMerge = vi.fn();
        renderOwner('compare-keep.json', false, onMerge);

        await user.click(
            screen.getByRole('button', { name: /merge_wizard.result.merge/ })
        );
        expect(
            await screen.findByText('merge_wizard.result.pk_confirm_title')
        ).toBeInTheDocument();
        expect(onMerge).not.toHaveBeenCalled();

        await user.click(
            screen.getByRole('button', { name: 'merge_wizard.cancel' })
        );
        expect(onMerge).not.toHaveBeenCalled();
        expect(screen.getByTestId('merge-wizard-result-step')).toHaveAttribute(
            'data-selected-count',
            '12'
        );
        expect(screen.getByText('memberships.tenant_id')).toBeInTheDocument();

        await user.click(
            screen.getByRole('button', { name: /merge_wizard.result.merge/ })
        );
        await user.click(
            screen.getByRole('button', {
                name: 'merge_wizard.result.merge count:12',
            })
        );
        expect(onMerge).toHaveBeenCalledTimes(1);
        expect(onMerge.mock.calls[0]?.[0]).toHaveLength(12);
    });

    it('requires confirmation only when the projected composite key is reduced', async () => {
        const user = userEvent.setup();
        const operations = applyContext('compare-keep.json', false).response
            .operations;
        const tenantId = operationId(
            operations,
            (operation) =>
                operation.category === 'field' &&
                operation.identity.table === 'memberships' &&
                operation.identity.name === 'tenant_id'
        );
        const userId = operationId(
            operations,
            (operation) =>
                operation.category === 'field' &&
                operation.identity.table === 'memberships' &&
                operation.identity.name === 'user_id'
        );

        const tenantOnlyMerge = vi.fn();
        const tenantOnly = renderOwner(
            'compare-keep.json',
            false,
            tenantOnlyMerge
        );
        await user.click(rowCheckbox(userId));
        await user.click(
            screen.getByRole('button', { name: /merge_wizard.result.merge/ })
        );
        expect(
            await screen.findByText('merge_wizard.result.pk_confirm_title')
        ).toBeInTheDocument();
        tenantOnly.unmount();

        const userOnlyMerge = vi.fn();
        const userOnly = renderOwner('compare-keep.json', false, userOnlyMerge);
        await user.click(rowCheckbox(tenantId));
        await user.click(
            screen.getByRole('button', { name: /merge_wizard.result.merge/ })
        );
        expect(
            screen.queryByText('merge_wizard.result.pk_confirm_title')
        ).not.toBeInTheDocument();
        expect(userOnlyMerge).toHaveBeenCalledTimes(1);
        userOnly.unmount();

        const neitherMerge = vi.fn();
        renderOwner('compare-keep.json', false, neitherMerge);
        await user.click(rowCheckbox(tenantId));
        await user.click(rowCheckbox(userId));
        await user.click(
            screen.getByRole('button', { name: /merge_wizard.result.merge/ })
        );
        expect(
            screen.queryByText('merge_wizard.result.pk_confirm_title')
        ).not.toBeInTheDocument();
        expect(neitherMerge).toHaveBeenCalledTimes(1);
    });
});
