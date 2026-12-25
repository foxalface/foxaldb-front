import { sha256HexFromBytes } from '@/lib/utils/sha256-pure';

import type { Diagram } from '../diagram';
import { buildCheckAnalysisSnapshot } from './snapshot';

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

/**
 * Deterministic analysis-relevant identity for the source diagram.
 * Excludes layout, filter state, and unrelated editor metadata.
 */
export const canonicalCheckAnalysisFingerprintSource = (
    diagram: Diagram
): string => {
    const { snapshot } = buildCheckAnalysisSnapshot(diagram);

    const tables = [...snapshot.tables]
        .sort((left, right) => left.id.localeCompare(right.id))
        .map((table) => ({
            id: table.id,
            name: table.name,
            schema: table.schema ?? null,
            fields: [...table.fields]
                .sort((left, right) => left.id.localeCompare(right.id))
                .map((field) => ({ id: field.id, name: field.name })),
            checks: [...table.checks]
                .sort((left, right) =>
                    [left.scope, left.id, left.fieldId ?? '', left.expression]
                        .join('\u001f')
                        .localeCompare(
                            [
                                right.scope,
                                right.id,
                                right.fieldId ?? '',
                                right.expression,
                            ].join('\u001f')
                        )
                )
                .map((check) => ({
                    id: check.id,
                    scope: check.scope,
                    fieldId: check.fieldId ?? null,
                    expression: check.expression,
                })),
        }));

    return canonicalJson({
        diagramId: diagram.id,
        databaseType: snapshot.databaseType,
        tables,
    });
};

export const checkAnalysisFingerprintHex = (diagram: Diagram): string =>
    sha256HexFromBytes(
        new TextEncoder().encode(
            canonicalCheckAnalysisFingerprintSource(diagram)
        )
    );
