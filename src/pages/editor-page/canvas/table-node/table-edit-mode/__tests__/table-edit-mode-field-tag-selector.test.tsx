import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { DBField } from '@/lib/domain/db-field';
import type { DBTable } from '@/lib/domain/db-table';
import { DatabaseType } from '@/lib/domain/database-type';
import { TooltipProvider } from '@/components/tooltip/tooltip';
import { TableEditModeField } from '../table-edit-mode-field';

vi.mock('@/pages/editor-page/canvas/canvas-tag-selector-popover', () => ({
    CanvasTagSelectorPopover: ({
        targetType,
        targetId,
        variant,
    }: {
        targetType: string;
        targetId: string;
        variant?: string;
    }) => (
        <div
            data-testid="canvas-tag-selector"
            data-target-type={targetType}
            data-target-id={targetId}
            data-variant={variant ?? 'header'}
        />
    ),
}));

const table: DBTable = {
    id: 'table-1',
    name: 'users',
    schema: null,
    x: 0,
    y: 0,
    fields: [],
    indexes: [],
    color: '#fff',
    isView: false,
    createdAt: Date.now(),
    width: null,
    comments: null,
    order: 0,
    parentAreaId: null,
    expanded: false,
};

const field: DBField = {
    id: 'field-abc',
    name: 'email',
    type: { id: 'varchar', name: 'varchar' },
    primaryKey: false,
    unique: false,
    nullable: true,
    createdAt: Date.now(),
    comments: null,
};

vi.mock('@/hooks/use-update-table-field', () => ({
    useUpdateTableField: () => ({
        dataFieldOptions: [],
        handleDataTypeChange: vi.fn(),
        handlePrimaryKeyToggle: vi.fn(),
        handleNullableToggle: vi.fn(),
        handleNameChange: vi.fn(),
        generateFieldSuffix: () => '',
        fieldName: field.name,
        nullable: field.nullable,
        primaryKey: field.primaryKey,
        removeField: vi.fn(),
    }),
}));

vi.mock('@/hooks/use-editing-broadcast', () => ({
    useEditingBroadcast: () => ({
        startEditing: vi.fn(),
        stopEditing: vi.fn(),
    }),
}));

vi.mock('@/hooks/use-editing-conflict-warning', () => ({
    useEditingConflictWarning: () => ({
        message: '',
        editors: [],
        hasConflict: false,
    }),
}));

vi.mock('@/hooks/use-editing-conflict-explanation', () => ({
    useEditingConflictExplanation: () => null,
}));

vi.mock('@/hooks/use-canvas', () => ({
    useCanvas: () => ({
        visualExportCaptureActive: false,
        activeCanvasTagSelector: null,
        setActiveCanvasTagSelector: vi.fn(),
    }),
}));

vi.mock('react-i18next', () => ({
    useTranslation: () => ({
        t: (key: string) => key,
    }),
}));

describe('TableEditModeField tag selector', () => {
    afterEach(() => {
        cleanup();
    });

    it('targets the field entity in canvas edit mode', () => {
        render(
            <TooltipProvider>
                <TableEditModeField
                    table={table}
                    field={field}
                    databaseType={DatabaseType.POSTGRESQL}
                />
            </TooltipProvider>
        );

        const selector = screen.getByTestId('canvas-tag-selector');
        expect(selector).toHaveAttribute('data-target-type', 'field');
        expect(selector).toHaveAttribute('data-target-id', 'field-abc');
        expect(selector).toHaveAttribute('data-variant', 'field-row');
    });
});
