import 'fake-indexeddb/auto';
import React from 'react';
import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DatabaseType } from '@/lib/domain/database-type';
import type { Diagram } from '@/lib/domain/diagram';
import {
    canonicalSavedFilterDefinition,
    type DiagramSavedFilter,
} from '@/lib/domain/diagram-saved-filter';
import { createFilterGroup } from '@/lib/domain/filter-expression';
import type { FilterCondition } from '@/lib/domain/filter-expression';
import { useStorage } from '@/hooks/use-storage';
import { StorageProvider } from '../storage-provider';

const condition = (id: string): FilterCondition => ({
    kind: 'condition',
    id,
    target: 'table',
    property: 'name',
    operator: 'is',
    value: 'users',
});

const filter = (id: string, name: string): DiagramSavedFilter => ({
    id,
    name,
    expression: createFilterGroup(
        'and',
        [condition(`${id}-name`)],
        `${id}-root`
    ),
});

const diagram = (): Diagram => ({
    id: 'device-1',
    name: 'Device',
    databaseType: DatabaseType.SQLITE,
    createdAt: new Date('2026-01-01T00:00:00.000Z'),
    updatedAt: new Date('2026-01-01T00:00:00.000Z'),
});

const renderStorage = (name: string) => {
    const wrapper = ({ children }: React.PropsWithChildren) => (
        <StorageProvider databaseName={name}>{children}</StorageProvider>
    );

    return renderHook(() => useStorage(), { wrapper });
};

describe('device saved filters', () => {
    it('creates, reloads, rejects a duplicate name, and rejects a stale update', async () => {
        const { result } = renderStorage(
            `saved-filters-${crypto.randomUUID()}`
        );
        await result.current.addDiagram({ diagram: diagram() });
        const first = filter('filter-1', 'Orders');
        const updatedAt = new Date('2026-01-02T00:00:00.000Z');

        await result.current.addSavedFilters({
            diagramId: 'device-1',
            filters: [first],
            updatedAt,
        });

        const loaded = await result.current.getDiagram('device-1');
        expect(loaded?.savedFilters?.map((item) => item.name)).toEqual([
            'Orders',
        ]);

        await expect(
            result.current.addSavedFilters({
                diagramId: 'device-1',
                filters: [filter('filter-2', ' orders ')],
                updatedAt,
            })
        ).rejects.toThrow('duplicate_saved_filter_name');

        const next = filter('filter-1', 'Customers');
        await expect(
            result.current.updateSavedFilter({
                diagramId: 'device-1',
                filter: next,
                baseDefinition: canonicalSavedFilterDefinition(
                    filter('filter-1', 'Someone else')
                ),
                updatedAt,
            })
        ).rejects.toThrow('stale_saved_filter');

        await result.current.updateSavedFilter({
            diagramId: 'device-1',
            filter: next,
            baseDefinition: canonicalSavedFilterDefinition(first),
            updatedAt,
        });
        await expect(
            result.current.removeSavedFilters({
                diagramId: 'device-1',
                savedFilterIds: ['filter-1'],
                baseDefinitions: {
                    'filter-1': canonicalSavedFilterDefinition(first),
                },
                updatedAt,
            })
        ).rejects.toThrow('stale_saved_filter');

        const kept = await result.current.getDiagram('device-1');
        expect(kept?.savedFilters?.map((item) => item.name)).toEqual([
            'Customers',
        ]);

        await result.current.removeSavedFilters({
            diagramId: 'device-1',
            savedFilterIds: ['filter-1'],
            baseDefinitions: {
                'filter-1': canonicalSavedFilterDefinition(next),
            },
            updatedAt,
        });

        const empty = await result.current.getDiagram('device-1');
        expect(empty?.savedFilters).toEqual([]);
    });
});
