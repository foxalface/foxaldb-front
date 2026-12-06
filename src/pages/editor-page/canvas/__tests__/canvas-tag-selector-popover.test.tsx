import React, { useState } from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { TooltipProvider } from '@/components/tooltip/tooltip';
import {
    canvasContext,
    type CanvasContext,
} from '@/context/canvas-context/canvas-context';
import { createGraph } from '@/lib/graph';
import { emptyFn } from '@/lib/utils';
import { EventEmitter } from 'ahooks/lib/useEventEmitter';
import { CanvasTagSelectorPopover } from '../canvas-tag-selector-popover';
import { canvasTagSelectorTargetKey } from '../canvas-tag-selector-state';

const tagSelectorSpy = vi.fn();

vi.mock('@/components/tag-selector/tag-selector', () => ({
    TagSelector: (props: {
        targetType: string;
        targetId: string;
        disabled?: boolean;
    }) => {
        tagSelectorSpy(props);
        return (
            <div
                data-testid="tag-selector"
                data-target-type={props.targetType}
                data-target-id={props.targetId}
                data-disabled={String(props.disabled ?? false)}
            />
        );
    },
}));

const { chartDBState } = vi.hoisted(() => ({
    chartDBState: {
        readonly: false,
        tables: [
            {
                id: 'table-1',
                fields: [{ id: 'field-1' }, { id: 'field-2' }],
            },
        ],
    },
}));

vi.mock('@/hooks/use-chartdb', () => ({
    useChartDB: () => chartDBState,
}));

vi.mock('react-i18next', () => ({
    useTranslation: () => ({
        t: (key: string) => key,
    }),
}));

const baseCanvasContext: CanvasContext = {
    reorderTables: emptyFn,
    fitView: emptyFn,
    setOverlapGraph: emptyFn,
    overlapGraph: createGraph(),
    editTableModeTable: null,
    setEditTableModeTable: emptyFn,
    openRelationshipPopover: emptyFn,
    closeRelationshipPopover: emptyFn,
    editRelationshipPopover: null,
    tempFloatingEdge: null,
    setTempFloatingEdge: emptyFn,
    startFloatingEdgeCreation: emptyFn,
    endFloatingEdgeCreation: emptyFn,
    hoveringTableId: null,
    setHoveringTableId: emptyFn,
    showCreateRelationshipNode: emptyFn,
    hideCreateRelationshipNode: emptyFn,
    events: new EventEmitter(),
    visualExportCaptureActive: false,
    setVisualExportCaptureActive: emptyFn,
    activeCanvasTagSelector: null,
    setActiveCanvasTagSelector: emptyFn,
};

const CanvasTestHarness: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const [activeCanvasTagSelector, setActiveCanvasTagSelector] = useState<
        string | null
    >(null);

    return (
        <canvasContext.Provider
            value={{
                ...baseCanvasContext,
                activeCanvasTagSelector,
                setActiveCanvasTagSelector,
            }}
        >
            {children}
        </canvasContext.Provider>
    );
};

const renderPopover = (
    props: React.ComponentProps<typeof CanvasTagSelectorPopover>
) =>
    render(
        <TooltipProvider>
            <CanvasTestHarness>
                <CanvasTagSelectorPopover {...props} />
            </CanvasTestHarness>
        </TooltipProvider>
    );

describe('CanvasTagSelectorPopover', () => {
    afterEach(() => {
        cleanup();
        tagSelectorSpy.mockClear();
        chartDBState.readonly = false;
    });

    it('opens table TagSelector with table target', async () => {
        const user = userEvent.setup();
        renderPopover({ targetType: 'table', targetId: 'table-1' });

        expect(screen.queryByTestId('tag-selector')).not.toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: 'tags.assign' }));

        const selector = screen.getByTestId('tag-selector');
        expect(selector).toHaveAttribute('data-target-type', 'table');
        expect(selector).toHaveAttribute('data-target-id', 'table-1');
        expect(tagSelectorSpy).toHaveBeenCalledWith(
            expect.objectContaining({
                targetType: 'table',
                targetId: 'table-1',
                disabled: false,
            })
        );
    });

    it('switches active target when another tags action is opened', async () => {
        const user = userEvent.setup();
        render(
            <TooltipProvider>
                <CanvasTestHarness>
                    <CanvasTagSelectorPopover
                        targetType="table"
                        targetId="table-1"
                    />
                    <CanvasTagSelectorPopover
                        targetType="field"
                        targetId="field-2"
                        variant="field-row"
                    />
                </CanvasTestHarness>
            </TooltipProvider>
        );

        const [tableButton, fieldButton] = screen.getAllByRole('button', {
            name: 'tags.assign',
        });

        await user.click(tableButton);
        expect(screen.getByTestId('tag-selector')).toHaveAttribute(
            'data-target-id',
            'table-1'
        );

        await user.click(fieldButton);
        expect(screen.getByTestId('tag-selector')).toHaveAttribute(
            'data-target-type',
            'field'
        );
        expect(screen.getByTestId('tag-selector')).toHaveAttribute(
            'data-target-id',
            'field-2'
        );
    });

    it('passes disabled to TagSelector when diagram is readonly', async () => {
        chartDBState.readonly = true;
        const user = userEvent.setup();
        renderPopover({
            targetType: 'field',
            targetId: 'field-1',
            variant: 'field-row',
        });

        await user.click(screen.getByRole('button', { name: 'tags.assign' }));

        expect(screen.getByTestId('tag-selector')).toHaveAttribute(
            'data-disabled',
            'true'
        );
    });

    it('builds stable canvas target keys', () => {
        expect(canvasTagSelectorTargetKey('table', 'abc')).toBe('table:abc');
        expect(canvasTagSelectorTargetKey('field', 'xyz')).toBe('field:xyz');
        expect(canvasTagSelectorTargetKey('relationship', 'rel-1')).toBe(
            'relationship:rel-1'
        );
    });
});
