import type { DiagramTag } from './diagram-tag';

/**
 * FoxalDB tag-name comparison contract (tag-name-key-v1).
 *
 * Display names keep the user's casing after trimming. Comparison uses a
 * separate key:
 * 1. Trim ECMA-262 WhiteSpace and LineTerminator code points.
 * 2. Normalize that trimmed string to Unicode NFC.
 * 3. Apply Unicode simple lowercase (`String.prototype.toLowerCase`).
 *
 * PHP persistence uses the same three steps (`Normalizer::FORM_C` and
 * `mb_strtolower(..., 'UTF-8')`). The two runtimes are locked together by a
 * shared representative fixture, not by assuming every future Unicode
 * character lowercases the same way.
 *
 * Accents are not stripped. Compatibility forms such as fullwidth letters are
 * not folded. "Straße" and "STRASSE" stay distinct.
 */
const TAG_NAME_EDGE_WHITESPACE =
    /^(?:[\t\n\v\f\r \u00A0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]+)|(?:[\t\n\v\f\r \u00A0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]+)$/gu;

/** Matches the existing tag operation payload limit. */
export const TAG_NAME_MAX_LENGTH = 255;

export type TagNameValidation =
    | { status: 'valid'; name: string }
    | { status: 'empty' }
    | { status: 'duplicate' }
    | { status: 'too_long' };

export const trimTagName = (name: string): string =>
    name.replace(TAG_NAME_EDGE_WHITESPACE, '');

/** Unicode scalar count of the trimmed display name (matches PHP `displayLength`). */
export const tagNameLength = (rawName: string): number =>
    [...trimTagName(rawName)].length;

export const tagNameComparisonKey = (name: string): string =>
    trimTagName(name).normalize('NFC').toLowerCase();

export const tagNamesMatch = (left: string, right: string): boolean =>
    tagNameComparisonKey(left) === tagNameComparisonKey(right);

export const validateTagName = (
    rawName: string,
    tags: readonly DiagramTag[],
    options?: { excludeTagId?: string }
): TagNameValidation => {
    const name = trimTagName(rawName);

    if (tagNameLength(rawName) === 0) {
        return { status: 'empty' };
    }

    if (tagNameLength(rawName) > TAG_NAME_MAX_LENGTH) {
        return { status: 'too_long' };
    }

    const key = tagNameComparisonKey(name);
    const excludeTagId = options?.excludeTagId;
    const duplicate = tags.some(
        (tag) =>
            tag.id !== excludeTagId && tagNameComparisonKey(tag.name) === key
    );

    if (duplicate) {
        return { status: 'duplicate' };
    }

    return { status: 'valid', name };
};

/**
 * Accepts a batch only when every name is valid against existing tags and
 * against earlier names in the same batch. A rejection leaves definitions
 * and assignments untouched.
 */
export const prepareNewTags = (
    incoming: readonly DiagramTag[],
    existing: readonly DiagramTag[]
): DiagramTag[] | null => {
    if (incoming.length === 0) {
        return [];
    }

    const defined: DiagramTag[] = [...existing];
    const accepted: DiagramTag[] = [];
    const seenIds = new Set(existing.map((tag) => tag.id));

    for (const tag of incoming) {
        if (seenIds.has(tag.id)) {
            return null;
        }

        const validation = validateTagName(tag.name, defined);

        if (validation.status !== 'valid') {
            return null;
        }

        const next: DiagramTag = { id: tag.id, name: validation.name };
        accepted.push(next);
        defined.push(next);
        seenIds.add(next.id);
    }

    return accepted;
};
