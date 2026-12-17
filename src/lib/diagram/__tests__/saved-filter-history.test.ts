import { describe, expect, it } from 'vitest';
import type { RedoUndoAction } from '@/context/history-context/redo-undo-action';
import {
    canonicalSavedFilterDefinition,
    type DiagramSavedFilter,
} from '@/lib/domain/diagram-saved-filter';
import { createFilterGroup } from '@/lib/domain/filter-expression';
import { historyActionToBatch } from '../history-operation-batch';
import { applyCommittedActions } from '../apply-committed-actions';
import type { Diagram } from '@/lib/domain/diagram';
import { DatabaseType } from '@/lib/domain/database-type';

const filter = (name: string): DiagramSavedFilter => ({
    id: 'filter-1',
    name,
    expression: createFilterGroup(
        'and',
        [
            {
                kind: 'condition',
                id: 'name',
                target: 'table',
                property: 'name',
                operator: 'is',
                value: 'users',
            },
        ],
        'root'
    ),
});

const diagram = (filters: DiagramSavedFilter[]): Diagram => ({
    id: 'diagram-1',
    name: 'Orders',
    databaseType: DatabaseType.POSTGRESQL,
    createdAt: new Date('2026-01-01T00:00:00.000Z'),
    updatedAt: new Date('2026-01-01T00:00:00.000Z'),
    savedFilters: filters,
});

describe('saved filter history batches', () => {
    it('turns an update into an inverse that carries the previous definition hash', () => {
        const entry: RedoUndoAction = {
            action: 'updateSavedFilter',
            redoData: {
                filter: filter('Customers'),
                baseDefinition: 'before',
                baseDefinitionHash: 'a'.repeat(64),
            },
            undoData: {
                filter: filter('Orders'),
                baseDefinition: 'after',
                baseDefinitionHash: 'b'.repeat(64),
            },
        };

        expect(historyActionToBatch('undo', entry)).toEqual([
            {
                action: 'update_saved_filter',
                data: {
                    id: 'filter-1',
                    filter: filter('Orders'),
                    baseDefinitionHash: 'b'.repeat(64),
                },
            },
        ]);
    });

    it('applies an update once and ignores the same committed filter', () => {
        const next = filter('Customers');
        const applied = applyCommittedActions(diagram([filter('Orders')]), [
            {
                action: 'update_saved_filter',
                data: {
                    id: 'filter-1',
                    filter: next,
                    baseDefinitionHash: 'a'.repeat(64),
                },
            },
        ]);

        expect(applied.diagram.savedFilters?.[0]?.name).toBe('Customers');

        const replayed = applyCommittedActions(applied.diagram, [
            {
                action: 'update_saved_filter',
                data: {
                    id: 'filter-1',
                    filter: next,
                    baseDefinitionHash: 'a'.repeat(64),
                },
            },
        ]);

        expect(replayed.diagram.savedFilters?.[0]?.name).toBe('Customers');
    });

    it('carries the added definition baseline on undo of create', () => {
        const entry: RedoUndoAction = {
            action: 'addSavedFilters',
            redoData: { filters: [filter('Orders')] },
            undoData: {
                removals: [
                    {
                        id: 'filter-1',
                        baseDefinition: 'canonical-orders',
                        baseDefinitionHash: 'c'.repeat(64),
                    },
                ],
            },
        };

        expect(historyActionToBatch('undo', entry)).toEqual([
            {
                action: 'remove_saved_filters',
                data: {
                    savedFilterIds: ['filter-1'],
                    baseDefinitionHashes: { 'filter-1': 'c'.repeat(64) },
                    baseDefinitions: { 'filter-1': 'canonical-orders' },
                },
            },
        ]);
    });

    it('keeps a saved filter whose definition changed after the delete baseline', () => {
        const current = filter('Customers');
        const kept = applyCommittedActions(diagram([current]), [
            {
                action: 'remove_saved_filters',
                data: {
                    savedFilterIds: ['filter-1'],
                    baseDefinitionHashes: { 'filter-1': 'a'.repeat(64) },
                    baseDefinitions: {
                        'filter-1': canonicalSavedFilterDefinition(
                            filter('Orders')
                        ),
                    },
                },
            },
        ]);

        expect(kept.diagram.savedFilters?.map((item) => item.name)).toEqual([
            'Customers',
        ]);

        const removed = applyCommittedActions(diagram([current]), [
            {
                action: 'remove_saved_filters',
                data: {
                    savedFilterIds: ['filter-1'],
                    baseDefinitionHashes: { 'filter-1': 'b'.repeat(64) },
                    baseDefinitions: {
                        'filter-1': canonicalSavedFilterDefinition(current),
                    },
                },
            },
        ]);

        expect(removed.diagram.savedFilters).toEqual([]);
    });
});
