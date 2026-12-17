import { createContext } from 'react';
import type { DiagramSavedFilter } from '@/lib/domain/diagram-saved-filter';
import type { FilterGroup } from '@/lib/domain/filter-expression';
import { emptyFilterGroup } from '@/lib/domain/filter-expression';
import { emptyFn } from '@/lib/utils';

export interface EditorFiltersContextValue {
    expression: FilterGroup;
    showViews: boolean;
    hasQuery: boolean;
    preserveReferences: boolean;
    savedFilterId: string | null;
    detached: boolean;
    dirty: boolean;
    definitionStale: boolean;
    invalid: boolean;
    savable: boolean;
    baselineCanonical: string | null;
    setExpression: (expression: FilterGroup) => void;
    setShowViews: (showViews: boolean) => void;
    clearFilters: () => void;
    requestReplacement: () => Promise<boolean>;
    startNewFilter: () => Promise<boolean>;
    applySavedFilter: (filter: DiagramSavedFilter) => Promise<boolean>;
    editSavedFilter: (filter: DiagramSavedFilter) => Promise<boolean>;
    reloadSavedDefinition: () => void;
    acceptSavedBaseline: (filter: DiagramSavedFilter) => void;
}

export const editorFiltersContext = createContext<EditorFiltersContextValue>({
    expression: emptyFilterGroup(),
    showViews: false,
    hasQuery: false,
    preserveReferences: false,
    savedFilterId: null,
    detached: false,
    dirty: false,
    definitionStale: false,
    invalid: false,
    savable: false,
    baselineCanonical: null,
    setExpression: emptyFn,
    setShowViews: emptyFn,
    clearFilters: emptyFn,
    requestReplacement: () => Promise.resolve(true),
    startNewFilter: () => Promise.resolve(true),
    applySavedFilter: () => Promise.resolve(false),
    editSavedFilter: () => Promise.resolve(false),
    reloadSavedDefinition: emptyFn,
    acceptSavedBaseline: emptyFn,
});
