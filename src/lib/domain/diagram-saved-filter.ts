import { nextDiagramCopyName } from '@/lib/diagram/next-diagram-copy-name';
import { generateId, sha256 } from '@/lib/utils';
import type { Diagram } from './diagram';
import { assessFilterExpressionComplexity } from './filter-evaluation';
import {
    FILTER_MAX_GROUP_DEPTH,
    countFilterConditions,
    filterExpressionsSemanticallyEqual,
    filterTargets,
    isFilterConditionComplete,
    listMissingFilterReferences,
    operatorsForProperty,
    propertiesForTarget,
    type FilterCondition,
    type FilterExpression,
    type FilterGroup,
    type FilterGroupOperator,
    type FilterNormalizationScope,
    type FilterProperty,
    type FilterTarget,
    type MissingFilterReference,
    type NameFilterOperator,
    type MembershipFilterOperator,
    type TagFilterOperator,
} from './filter-expression';
import {
    TAG_NAME_MAX_LENGTH,
    tagNameComparisonKey,
    tagNameLength,
    trimTagName,
    validateTagName,
    type TagNameValidation,
} from './tag-name';

export const SAVED_FILTER_NAME_MAX_LENGTH = TAG_NAME_MAX_LENGTH;

export interface DiagramSavedFilter {
    readonly id: string;
    readonly name: string;
    readonly expression: FilterGroup;
}

export type SavedFilterNameValidation = TagNameValidation;

export type SavedFilterStructureIssue =
    | 'invalid'
    | 'incomplete'
    | 'too_complex';

export interface SavedFilterReferenceValidity {
    readonly status: 'valid' | 'missing_references';
    readonly references: readonly MissingFilterReference[];
}

export class SavedFilterMutationError extends Error {
    readonly result: 'stale' | 'duplicate' | 'invalid';

    constructor(result: 'stale' | 'duplicate' | 'invalid') {
        super(result);
        this.name = 'SavedFilterMutationError';
        this.result = result;
    }
}

export const isSavedFilterMutationError = (
    error: unknown
): error is SavedFilterMutationError =>
    error instanceof SavedFilterMutationError;

const isRecord = (value: unknown): value is Record<string, unknown> =>
    typeof value === 'object' && value !== null && !Array.isArray(value);

const isGroupOperator = (value: unknown): value is FilterGroupOperator =>
    value === 'and' || value === 'or';

const isFilterTargetValue = (value: string): value is FilterTarget =>
    filterTargets.some((target) => target === value);

const hasExactKeys = (
    value: Record<string, unknown>,
    keys: readonly string[]
): boolean => {
    const present = Object.keys(value);

    return (
        present.length === keys.length &&
        keys.every((key) => present.includes(key))
    );
};

const stringList = (value: unknown): readonly string[] | null => {
    if (
        !Array.isArray(value) ||
        value.some((item) => typeof item !== 'string' || item.length === 0)
    ) {
        return null;
    }

    return value;
};

const readCondition = (
    value: Record<string, unknown>
): FilterCondition | SavedFilterStructureIssue => {
    if (
        value.kind !== 'condition' ||
        typeof value.id !== 'string' ||
        value.id.length === 0 ||
        typeof value.target !== 'string' ||
        !isFilterTargetValue(value.target) ||
        typeof value.property !== 'string' ||
        typeof value.operator !== 'string' ||
        !hasExactKeys(value, [
            'kind',
            'id',
            'target',
            'property',
            'operator',
            'value',
        ])
    ) {
        return 'invalid';
    }

    const property = value.property as FilterProperty;
    const target = value.target;

    if (!propertiesForTarget(target).includes(property)) {
        return 'invalid';
    }

    if (!operatorsForProperty(property).includes(value.operator)) {
        return 'invalid';
    }

    if (property === 'name') {
        if (typeof value.value !== 'string') {
            return 'invalid';
        }

        const condition: FilterCondition = {
            kind: 'condition',
            id: value.id,
            target,
            property: 'name',
            operator: value.operator as NameFilterOperator,
            value: value.value,
        };

        return isFilterConditionComplete(condition) ? condition : 'incomplete';
    }

    const values = stringList(value.value);

    if (!values) {
        return 'invalid';
    }

    if (property === 'tag') {
        const condition: FilterCondition = {
            kind: 'condition',
            id: value.id,
            target,
            property: 'tag',
            operator: value.operator as TagFilterOperator,
            value: values,
        };

        return isFilterConditionComplete(condition) ? condition : 'incomplete';
    }

    if (target !== 'table' && target !== 'view') {
        return 'invalid';
    }

    const condition: FilterCondition = {
        kind: 'condition',
        id: value.id,
        target,
        property,
        operator: value.operator as MembershipFilterOperator,
        value: values,
    };

    return isFilterConditionComplete(condition) ? condition : 'incomplete';
};

const readExpression = (
    value: unknown,
    depth: number
): FilterExpression | SavedFilterStructureIssue => {
    if (!isRecord(value)) {
        return 'invalid';
    }

    if (value.kind === 'condition') {
        return depth > FILTER_MAX_GROUP_DEPTH
            ? 'invalid'
            : readCondition(value);
    }

    if (value.kind !== 'group' || depth > FILTER_MAX_GROUP_DEPTH) {
        return 'invalid';
    }

    if (
        typeof value.id !== 'string' ||
        value.id.length === 0 ||
        !isGroupOperator(value.operator) ||
        !Array.isArray(value.children) ||
        !hasExactKeys(value, ['kind', 'id', 'operator', 'children'])
    ) {
        return 'invalid';
    }

    const children: FilterExpression[] = [];

    for (const child of value.children) {
        const childDepth =
            isRecord(child) && child.kind === 'group' ? depth + 1 : depth;
        const read = readExpression(child, childDepth);

        if (typeof read === 'string') {
            return read;
        }

        children.push(read);
    }

    return {
        kind: 'group',
        id: value.id,
        operator: value.operator,
        children,
    };
};

export const readSavedFilterExpression = (
    value: unknown
): FilterGroup | SavedFilterStructureIssue => {
    const read = readExpression(value, 0);

    if (typeof read === 'string') {
        return read;
    }

    if (read.kind !== 'group' || countFilterConditions(read) === 0) {
        return read.kind === 'group' ? 'incomplete' : 'invalid';
    }

    if (assessFilterExpressionComplexity(read).status === 'too_complex') {
        return 'too_complex';
    }

    return read;
};

export const validateSavedFilterName = (
    rawName: string,
    filters: readonly Pick<DiagramSavedFilter, 'id' | 'name'>[],
    options?: { excludeFilterId?: string }
): SavedFilterNameValidation =>
    validateTagName(
        rawName,
        filters.map((filter) => ({ id: filter.id, name: filter.name })),
        { excludeTagId: options?.excludeFilterId }
    );

export const savedFilterNamesConflict = (
    left: string,
    right: string
): boolean => tagNameComparisonKey(left) === tagNameComparisonKey(right);

export const snapshotSavedFilter = (
    filter: DiagramSavedFilter
): DiagramSavedFilter => structuredClone(filter);

const remapNodeId = (
    id: string,
    idsMap: ReadonlyMap<string, string>,
    generate: () => string
): string => idsMap.get(id) ?? generate();

const remapExpression = (
    expression: FilterExpression,
    idsMap: ReadonlyMap<string, string>,
    generate: () => string
): FilterExpression => {
    if (expression.kind === 'group') {
        return {
            kind: 'group',
            id: remapNodeId(expression.id, idsMap, generate),
            operator: expression.operator,
            children: expression.children.map((child) =>
                remapExpression(child, idsMap, generate)
            ),
        };
    }

    const id = remapNodeId(expression.id, idsMap, generate);

    if (expression.property === 'tag' || expression.property === 'area') {
        return {
            ...expression,
            id,
            value: expression.value.map((value) => idsMap.get(value) ?? value),
        };
    }

    return { ...expression, id };
};

/**
 * Schema ids come from schema names, so duplication leaves them unchanged.
 * A tag or area id that is not in the clone map stays, which keeps a missing
 * reference from changing meaning.
 */
export const remapSavedFilter = (
    filter: DiagramSavedFilter,
    idsMap: ReadonlyMap<string, string>,
    generate: () => string = generateId
): DiagramSavedFilter => ({
    id: idsMap.get(filter.id) ?? generate(),
    name: filter.name,
    expression: remapExpression(
        filter.expression,
        idsMap,
        generate
    ) as FilterGroup,
});

export const duplicateSavedFilter = (
    filter: DiagramSavedFilter,
    existing: readonly Pick<DiagramSavedFilter, 'id' | 'name'>[],
    generate: () => string = generateId
): DiagramSavedFilter =>
    snapshotSavedFilter({
        id: generate(),
        name: nextDiagramCopyName(
            filter.name,
            existing.map((item) => item.name)
        ),
        expression: filter.expression,
    });

export const savedFilterReferenceValidity = (
    expression: FilterExpression,
    scope: FilterNormalizationScope
): SavedFilterReferenceValidity => {
    const references = listMissingFilterReferences(expression, scope);

    return references.length === 0
        ? { status: 'valid', references }
        : { status: 'missing_references', references };
};

export const isSavableFilterExpression = (expression: FilterGroup): boolean =>
    typeof readSavedFilterExpression(expression) !== 'string';

export const savedFilterCanBeApplied = (
    filter: DiagramSavedFilter,
    scope: FilterNormalizationScope
): boolean =>
    isSavableFilterExpression(filter.expression) &&
    savedFilterReferenceValidity(filter.expression, scope).status === 'valid';

const phpJsonString = (value: string): string =>
    (JSON.stringify(value) ?? '""')
        .replace(/\u2028/g, '\\u2028')
        .replace(/\u2029/g, '\\u2029');

const canonicalJson = (value: unknown): string => {
    if (typeof value === 'string') {
        return phpJsonString(value);
    }

    if (value === null || typeof value !== 'object') {
        return JSON.stringify(value) ?? 'null';
    }

    if (Array.isArray(value)) {
        return `[${value.map((item) => canonicalJson(item)).join(',')}]`;
    }

    const record = value as Record<string, unknown>;

    return `{${Object.keys(record)
        .sort()
        .map((key) => `${phpJsonString(key)}:${canonicalJson(record[key])}`)
        .join(',')}}`;
};

export const canonicalSavedFilterDefinition = (
    filter: Pick<DiagramSavedFilter, 'name' | 'expression'>
): string =>
    canonicalJson({
        name: filter.name,
        expression: filter.expression,
    });

export const savedFilterDefinitionHash = (
    filter: Pick<DiagramSavedFilter, 'name' | 'expression'>
): Promise<string> => sha256(canonicalSavedFilterDefinition(filter));

export type SavedFilterDefinitionBaseline = {
    id: string;
    baseDefinition: string;
    baseDefinitionHash: string;
};

export const savedFilterDefinitionBaseline = async (
    filter: DiagramSavedFilter
): Promise<SavedFilterDefinitionBaseline> => ({
    id: filter.id,
    baseDefinition: canonicalSavedFilterDefinition(filter),
    baseDefinitionHash: await savedFilterDefinitionHash(filter),
});

export const savedFilterRemovalData = (
    baselines: readonly SavedFilterDefinitionBaseline[]
): {
    savedFilterIds: string[];
    baseDefinitionHashes: Record<string, string>;
    baseDefinitions: Record<string, string>;
} => ({
    savedFilterIds: baselines.map((item) => item.id),
    baseDefinitionHashes: Object.fromEntries(
        baselines.map((item) => [item.id, item.baseDefinitionHash])
    ),
    baseDefinitions: Object.fromEntries(
        baselines.map((item) => [item.id, item.baseDefinition])
    ),
});

export const parseSavedFilter = (
    value: unknown,
    existing: readonly DiagramSavedFilter[] = []
): DiagramSavedFilter | null => {
    if (
        !isRecord(value) ||
        typeof value.id !== 'string' ||
        value.id.length === 0 ||
        typeof value.name !== 'string' ||
        !hasExactKeys(value, ['id', 'name', 'expression']) ||
        existing.some((filter) => filter.id === value.id)
    ) {
        return null;
    }

    const name = validateSavedFilterName(value.name, existing);

    if (name.status !== 'valid') {
        return null;
    }

    const expression = readSavedFilterExpression(value.expression);

    if (typeof expression === 'string') {
        return null;
    }

    return { id: value.id, name: name.name, expression };
};

export const parseSavedFilters = (
    value: unknown
): DiagramSavedFilter[] | null => {
    if (value === undefined) {
        return [];
    }

    if (!Array.isArray(value)) {
        return null;
    }

    const accepted: DiagramSavedFilter[] = [];

    for (const item of value) {
        const parsed = parseSavedFilter(item, accepted);

        if (!parsed) {
            return null;
        }

        accepted.push(parsed);
    }

    return accepted;
};

export const savedFiltersFromDiagram = (
    diagram: Pick<Diagram, 'savedFilters'> | null | undefined
): DiagramSavedFilter[] => diagram?.savedFilters ?? [];

const emptyBaseline = (): FilterGroup => ({
    kind: 'group',
    id: 'baseline',
    operator: 'and',
    children: [],
});

export const workingFilterIsDirty = (
    expression: FilterGroup,
    baseline: FilterGroup | null
): boolean =>
    !filterExpressionsSemanticallyEqual(
        expression,
        baseline ?? emptyBaseline()
    );

export const savedFilterNameLength = (rawName: string): number =>
    tagNameLength(rawName);

export const trimSavedFilterName = (rawName: string): string =>
    trimTagName(rawName);
