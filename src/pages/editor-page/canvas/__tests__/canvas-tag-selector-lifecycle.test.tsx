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
import { EditRelationshipPopover } from '../relationship-edge/edit-relationship-popover';
import { canvasTagSelectorTargetKey } from '../canvas-tag-selector-state';

vi.mock('@/components/tag-selector/tag-selector', () => ({
    TagSelector: ({
        targetType,
        targetId,
    }: {
        targetType: string;
        targetId: string;
    }) => (
        <div
            data-testid="tag-selector"
            data-target-type={targetType}
            data-target-id={targetId}
        />
    ),
}));

const chartDBState = {
    readonly: false,
    tables: [
        {
            id: 'table-1',
            fields: [{ id: 'field-1' }],
        },
    ],
    relationships: [{ id: 'rel-1', name: 'Rel' }],
};

vi.mock('@/hooks/use-chartdb', () => ({
    useChartDB: () => chartDBState,
}));

vi.mock('react-i18next', () => ({
    useTranslation: () => ({
        t: (key: string) => key,
    }),
}));

vi.mock('@/hooks/use-layout', () => ({
    useLayout: () => ({
        selectSidebarSection: vi.fn(),
        openRelationshipFromSidebar: vi.fn(),
    }),
}));

vi.mock('@/hooks/use-conversations-availability', () => ({
    useConversationsAvailability: () => false,
}));

vi.mock('@/hooks/use-open-target-conversation', () => ({
    useOpenTargetConversation: () => ({
        hasActiveConversation: false,
        canCreate: false,
        isPending: false,
        openConversation: vi.fn(),
    }),
}));

vi.mock('react-use', () => ({
    useClickAway: vi.fn(),
}));

const baseCanvasContext: CanvasContext = {
    reorderTables: emptyFn,
    fitView: emptyFn,
    setOverlapGraph: emptyFn,
    overlapGraph: createGraph(),
    editTableModeTable: null,
    setEditTableModeTable: emptyFn,
    openRelationshipPopover: emptyFn,
    closeRelationshipPopover: vi.fn(),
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

const CanvasHarness: React.FC<{ children: React.ReactNode }> = ({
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

describe('Canvas tag selector lifecycle', () => {
    afterEach(() => {
        cleanup();
    });

    it('closes relationship tags when a table target is activated', async () => {
        const user = userEvent.setup();
        render(
            <CanvasHarness>
                <EditRelationshipPopover
                    anchorPosition={{ x: 0, y: 0 }}
                    relationshipId="rel-1"
                    sourceCardinality="one"
                    targetCardinality="many"
                    onCardinalityChange={vi.fn()}
                    onSwitch={vi.fn()}
                    onDelete={vi.fn()}
                />
                <CanvasTagSelectorPopover
                    targetType="table"
                    targetId="table-1"
                />
            </CanvasHarness>
        );

        await user.click(screen.getByRole('button', { name: 'tags.title' }));
        expect(screen.getByTestId('tag-selector')).toHaveAttribute(
            'data-target-type',
            'relationship'
        );

        await user.click(screen.getByRole('button', { name: 'tags.assign' }));
        expect(screen.getByTestId('tag-selector')).toHaveAttribute(
            'data-target-type',
            'table'
        );
        expect(screen.getByTestId('tag-selector')).toHaveAttribute(
            'data-target-id',
            'table-1'
        );
    });

    it('closes table tags when relationship tags are toggled on', async () => {
        const user = userEvent.setup();
        render(
            <TooltipProvider>
                <CanvasHarness>
                    <CanvasTagSelectorPopover
                        targetType="table"
                        targetId="table-1"
                    />
                    <EditRelationshipPopover
                        anchorPosition={{ x: 0, y: 0 }}
                        relationshipId="rel-1"
                        sourceCardinality="one"
                        targetCardinality="many"
                        onCardinalityChange={vi.fn()}
                        onSwitch={vi.fn()}
                        onDelete={vi.fn()}
                    />
                </CanvasHarness>
            </TooltipProvider>
        );

        await user.click(screen.getByRole('button', { name: 'tags.assign' }));
        expect(screen.getByTestId('tag-selector')).toHaveAttribute(
            'data-target-type',
            'table'
        );

        await user.click(screen.getByRole('button', { name: 'tags.title' }));
        expect(screen.getByTestId('tag-selector')).toHaveAttribute(
            'data-target-type',
            'relationship'
        );
        expect(canvasTagSelectorTargetKey('relationship', 'rel-1')).toBe(
            'relationship:rel-1'
        );
    });
});
