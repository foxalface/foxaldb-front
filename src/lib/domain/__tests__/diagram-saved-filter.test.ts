import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { DatabaseType } from '../database-type';
import type { Diagram } from '../diagram';
import {
    canonicalSavedFilterDefinition,
    duplicateSavedFilter,
    savedFilterDefinitionHash,
    isSavableFilterExpression,
    parseSavedFilter,
    remapSavedFilter,
    savedFilterReferenceValidity,
    snapshotSavedFilter,
    validateSavedFilterName,
    workingFilterIsDirty,
    type DiagramSavedFilter,
} from '../diagram-saved-filter';
import {
    countFilterConditions,
    createFilterGroup,
    type FilterCondition,
} from '../filter-expression';
import { cloneDiagram } from '@/lib/clone';
import { diagramToJSONOutput } from '@/lib/export-import-utils';
import { projectStructuralExport } from '../structural-export-projection';

const scope = {
    tagIds: new Set(['tag-a']),
    areaIds: new Set(['area-a']),
    schemaIds: new Set(['public']),
};

const nameCondition = (id: string, value = 'users'): FilterCondition => ({
    kind: 'condition',
    id,
    target: 'table',
    property: 'name',
    operator: 'is',
    value,
});

const tagCondition = (id: string, tagId: string): FilterCondition => ({
    kind: 'condition',
    id,
    target: 'table',
    property: 'tag',
    operator: 'is_any_of',
    value: [tagId],
});

const saved = (
    id: string,
    name: string,
    children: FilterCondition[] = [nameCondition(`${id}-name`)]
): DiagramSavedFilter => ({
    id,
    name,
    expression: createFilterGroup('and', children, `${id}-root`),
});

describe('saved filter names', () => {
    it('trims, rejects empty and overlong names, and compares by the tag contract', () => {
        expect(validateSavedFilterName('  Orders  ', []).status).toBe('valid');
        expect(validateSavedFilterName('   ', []).status).toBe('empty');
        expect(validateSavedFilterName('é'.repeat(256), []).status).toBe(
            'too_long'
        );
        expect(validateSavedFilterName('é'.repeat(255), []).status).toBe(
            'valid'
        );
        expect(
            validateSavedFilterName(' ORDERS ', [saved('a', 'orders')]).status
        ).toBe('duplicate');
    });
});

describe('saved filter expressions', () => {
    it('rejects an empty group and keeps a missing reference', () => {
        expect(isSavableFilterExpression(createFilterGroup('and'))).toBe(false);

        const filter = saved('kept', 'Kept', [
            tagCondition('tag-row', 'tag-missing'),
        ]);
        const parsed = parseSavedFilter(filter);

        expect(parsed?.expression.children).toHaveLength(1);
        expect(
            savedFilterReferenceValidity(filter.expression, scope).status
        ).toBe('missing_references');
        expect(countFilterConditions(filter.expression)).toBe(1);
    });

    it('snapshots and compares expressions without using object identity', () => {
        const filter = saved('snap', 'Snap');
        const copy = snapshotSavedFilter(filter);

        expect(copy.expression).not.toBe(filter.expression);
        expect(copy.expression.children).toHaveLength(1);
        expect(
            workingFilterIsDirty(
                createFilterGroup(
                    'and',
                    [nameCondition('other-id')],
                    'other-root'
                ),
                copy.expression
            )
        ).toBe(false);
    });

    it('duplicates the name and remaps tag ids without remapping schema ids', () => {
        const original = saved('source', 'Orders', [
            tagCondition('tag-row', 'tag-a'),
            {
                kind: 'condition',
                id: 'schema-row',
                target: 'table',
                property: 'schema',
                operator: 'is_any_of',
                value: ['public'],
            },
        ]);
        const copy = duplicateSavedFilter(original, [
            original,
            saved('other', 'Orders (1)'),
        ]);

        expect(copy.id).not.toBe(original.id);
        expect(copy.name).toBe('Orders (2)');

        const remapped = remapSavedFilter(
            original,
            new Map([
                ['source', 'source-copy'],
                ['tag-a', 'tag-copy'],
                ['public', 'should-not-apply'],
            ])
        );
        const tag = remapped.expression.children[0];
        const schema = remapped.expression.children[1];

        expect(remapped.id).toBe('source-copy');
        expect(
            tag?.kind === 'condition' && tag.property === 'tag' ? tag.value : []
        ).toEqual(['tag-copy']);
        expect(
            schema?.kind === 'condition' && schema.property === 'schema'
                ? schema.value
                : []
        ).toEqual(['public']);
        expect(remapped.expression.id).not.toBe(original.expression.id);
    });
});

describe('saved filter document integration', () => {
    const diagram = (): Diagram => ({
        id: 'diagram-1',
        name: 'Orders',
        databaseType: DatabaseType.POSTGRESQL,
        createdAt: new Date('2026-01-01T00:00:00.000Z'),
        updatedAt: new Date('2026-01-01T00:00:00.000Z'),
        tags: [{ id: 'tag-a', name: 'Alpha' }],
        tables: [
            {
                id: 'users',
                name: 'users',
                schema: 'public',
                x: 0,
                y: 0,
                fields: [],
                indexes: [],
                color: '#fff',
                isView: false,
                createdAt: 1,
            },
        ],
        savedFilters: [saved('filter-1', 'Named')],
    });

    it('round-trips through the diagram schema and JSON export', () => {
        const source = diagram();
        const output = JSON.parse(diagramToJSONOutput(source)) as {
            savedFilters: DiagramSavedFilter[];
        };

        expect(output.savedFilters[0]?.id).toBe('filter-1');
        expect(output.savedFilters[0]?.name).toBe('Named');
        expect(canonicalSavedFilterDefinition(output.savedFilters[0]!)).toBe(
            canonicalSavedFilterDefinition(source.savedFilters![0]!)
        );
    });

    it('clones saved filters with new ids and does not put them into SQL projection objects as a new language', () => {
        const source = diagram();
        const cloned = cloneDiagram(source).diagram;

        expect(cloned.savedFilters?.[0]?.id).not.toBe('filter-1');
        expect(cloned.savedFilters?.[0]?.name).toBe('Named');

        const projected = projectStructuralExport(
            source,
            source.savedFilters![0]!.expression
        );

        expect(projected.status).toBe('ready');

        if (projected.status === 'ready') {
            expect(JSON.stringify(projected.diagram.tables)).not.toContain(
                'savedFilters'
            );
        }
    });

    it('does not broaden a saved expression that lost a reference', () => {
        const source = diagram();
        const expression = createFilterGroup(
            'and',
            [tagCondition('missing', 'tag-gone')],
            'root'
        );
        const open = projectStructuralExport(source, expression);
        const closed = projectStructuralExport(source, expression, {
            rejectMissingReferences: true,
        });

        expect(open.status).toBe('ready');
        expect(closed).toEqual({ status: 'invalid_references' });
        expect(projectStructuralExport(source, null)).toEqual({
            status: 'ready',
            diagram: source,
        });
    });

    it('projects a saved expression the same way as that expression used directly', () => {
        const source = diagram();
        const expression = source.savedFilters![0]!.expression;
        const saved = projectStructuralExport(source, expression, {
            rejectMissingReferences: true,
        });
        const direct = projectStructuralExport(source, expression);

        expect(saved).toEqual(direct);
        expect(saved.status).toBe('ready');
    });
});

describe('saved filter definition hashes', () => {
    it('matches the shared PHP canonical hashes', async () => {
        const fixturePath = join(
            dirname(fileURLToPath(import.meta.url)),
            '../__fixtures__/saved-filter-hash-fixtures.json'
        );
        const fixtures = JSON.parse(readFileSync(fixturePath, 'utf8')) as {
            cases: Array<{
                id: string;
                expectedSha256: string;
                definition: Pick<DiagramSavedFilter, 'name' | 'expression'>;
            }>;
        };
        const hashes = new Map<string, string>();
        const canonicalById = new Map<string, string>();

        for (const item of fixtures.cases) {
            const canonical = canonicalSavedFilterDefinition(item.definition);
            const hash = await savedFilterDefinitionHash(item.definition);
            expect(hash).toBe(item.expectedSha256);
            hashes.set(item.id, hash);
            canonicalById.set(item.id, canonical);
        }

        expect(canonicalById.get('simple')).toBe(
            canonicalById.get('simple_reordered_keys')
        );
        expect(hashes.get('simple')).toBe(hashes.get('simple_reordered_keys'));
        expect(hashes.get('multiple_values')).not.toBe(
            hashes.get('multiple_values_reversed')
        );
        expect(canonicalById.get('multiple_values')).not.toBe(
            canonicalById.get('multiple_values_reversed')
        );
    });
});
