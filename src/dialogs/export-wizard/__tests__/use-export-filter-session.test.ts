import { describe, expect, it } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { structuralExportFixture } from './structural-export-wizard-fixture';
import type { Diagram } from '@/lib/domain/diagram';
import { useExportFilterSession } from '../use-export-filter-session';
import {
    createFilterGroup,
    emptyFilterGroup,
    type NameFilterCondition,
} from '@/lib/domain/filter-expression';

describe('useExportFilterSession', () => {
    const diagram = () => structuralExportFixture() as Diagram;

    it('does not change committed selection when opening an empty custom draft', () => {
        const { result } = renderHook(() =>
            useExportFilterSession({
                diagram: diagram(),
                editorExpression: emptyFilterGroup(),
                editorPreservesReferences: false,
                savedFilters: [],
                wizardOpen: true,
            })
        );

        const initialEpoch = result.current.structuralFilterEpoch;

        act(() => {
            result.current.ensureCustomDraft();
            result.current.setCustomDraft(emptyFilterGroup());
        });

        expect(result.current.committed).toEqual({ kind: 'all' });
        expect(result.current.structuralFilterEpoch).toBe(initialEpoch);
    });

    it('activates custom when the first complete condition is added', () => {
        const { result } = renderHook(() =>
            useExportFilterSession({
                diagram: diagram(),
                editorExpression: emptyFilterGroup(),
                editorPreservesReferences: false,
                savedFilters: [],
                wizardOpen: true,
            })
        );

        const nameCondition = {
            kind: 'condition',
            id: 'c1',
            target: 'table',
            property: 'name',
            operator: 'contains',
            value: 'users',
        } satisfies NameFilterCondition;

        const expression = createFilterGroup('and', [nameCondition], 'root');

        act(() => {
            result.current.ensureCustomDraft();
            result.current.setCustomDraft(expression);
        });

        expect(result.current.committed.kind).toBe('custom');
    });
});
