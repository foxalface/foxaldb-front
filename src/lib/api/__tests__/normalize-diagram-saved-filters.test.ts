import { describe, expect, it } from 'vitest';
import { DatabaseType } from '@/lib/domain/database-type';
import { createFilterGroup } from '@/lib/domain/filter-expression';
import { normalizeDiagramFromApi } from '../normalize-diagram-from-api';

describe('normalizeDiagramFromApi saved filters', () => {
    it('hydrates saved filters from API content', () => {
        const normalized = normalizeDiagramFromApi({
            id: '77',
            content: {
                name: 'Online',
                databaseType: DatabaseType.GENERIC,
                savedFilters: [
                    {
                        id: 'filter-1',
                        name: 'Orders',
                        expression: createFilterGroup(
                            'and',
                            [
                                {
                                    kind: 'condition',
                                    id: 'cond-1',
                                    target: 'table',
                                    property: 'name',
                                    operator: 'is',
                                    value: 'users',
                                },
                            ],
                            'root-1'
                        ),
                    },
                ],
            },
        });

        expect(normalized.savedFilters).toHaveLength(1);
        expect(normalized.savedFilters?.[0]?.name).toBe('Orders');
        expect(normalized.savedFilters?.[0]?.id).toBe('filter-1');
    });

    it('defaults missing savedFilters to an empty array', () => {
        const normalized = normalizeDiagramFromApi({
            content: {
                name: 'Empty',
                databaseType: DatabaseType.GENERIC,
            },
        });

        expect(normalized.savedFilters).toEqual([]);
    });
});
