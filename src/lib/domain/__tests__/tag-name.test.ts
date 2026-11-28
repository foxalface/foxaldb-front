import { describe, expect, it } from 'vitest';
import type { DiagramTag } from '../diagram-tag';
import {
    prepareNewTags,
    TAG_NAME_MAX_LENGTH,
    tagNameComparisonKey,
    tagNameLength,
    tagNamesMatch,
    trimTagName,
    validateTagName,
} from '../tag-name';

const tag = (id: string, name: string): DiagramTag => ({ id, name });

/**
 * Expected keys from tag-name-key-v1.
 * The PHP TagNameKeyTest locks the same pairs.
 */
const comparisonFixture: ReadonlyArray<readonly [string, string]> = [
    ['Backend', 'backend'],
    ['backend', 'backend'],
    ['BACKEND', 'backend'],
    [' Backend ', 'backend'],
    ['Café', 'café'],
    ['CAFÉ', 'café'],
    ['Cafe\u0301', 'café'],
    ['naïve', 'naïve'],
    ['NAÏVE', 'naïve'],
    ['İstanbul', 'i\u0307stanbul'],
    ['istanbul', 'istanbul'],
    ['Straße', 'straße'],
    ['STRASSE', 'strasse'],
    ['ΣΙΓΜΑ', 'σιγμα'],
    ['日本語', '日本語'],
    ['ĄĘŁ', 'ąęł'],
    ['ЁЖ', 'ёж'],
    ['ẞ', 'ß'],
    ['\u2126', 'ω'],
    ['\u212A', 'k'],
    ['\uFF21', '\uFF41'],
    ['\u00A0Backend\u00A0', 'backend'],
    ['\u2003API\u2003', 'api'],
];

describe('tag name comparison contract', () => {
    it('trims ECMAScript edge whitespace without changing interior text', () => {
        expect(trimTagName('  Backend  ')).toBe('Backend');
        expect(trimTagName('\u00A0Backend\u00A0')).toBe('Backend');
        expect(trimTagName('Back end')).toBe('Back end');
    });

    it.each(comparisonFixture)('folds %j to %j', (name, key) => {
        expect(tagNameComparisonKey(name)).toBe(key);
    });

    it('does not strip accents or fold compatibility characters', () => {
        expect(tagNamesMatch('Café', 'Cafe')).toBe(false);
        expect(tagNamesMatch('Straße', 'STRASSE')).toBe(false);
        expect(tagNamesMatch('\uFF21', 'A')).toBe(false);
        expect(tagNamesMatch('İstanbul', 'Istanbul')).toBe(false);
        expect(tagNamesMatch('Café', 'CAFÉ')).toBe(true);
    });
});

describe('validateTagName', () => {
    const existing = [tag('tag-backend', 'Backend')];

    it('rejects an empty trimmed name', () => {
        expect(validateTagName('   ', existing)).toEqual({ status: 'empty' });
    });

    it('rejects a name longer than 255 Unicode scalars', () => {
        const overlong = 'a'.repeat(TAG_NAME_MAX_LENGTH + 1);
        expect(validateTagName(overlong, existing)).toEqual({
            status: 'too_long',
        });
        expect(
            validateTagName('a'.repeat(TAG_NAME_MAX_LENGTH), existing)
        ).toEqual({
            status: 'valid',
            name: 'a'.repeat(TAG_NAME_MAX_LENGTH),
        });
    });

    it('counts supplementary Unicode scalars for length parity', () => {
        const glyph = '\u{1F600}';
        const maxName = glyph.repeat(TAG_NAME_MAX_LENGTH);

        expect(maxName.length).toBe(TAG_NAME_MAX_LENGTH * 2);
        expect(tagNameLength(maxName)).toBe(TAG_NAME_MAX_LENGTH);
        expect(validateTagName(maxName, existing)).toEqual({
            status: 'valid',
            name: maxName,
        });
        expect(
            validateTagName(glyph.repeat(TAG_NAME_MAX_LENGTH + 1), existing)
                .status
        ).toBe('too_long');
    });

    it('distinguishes too_long from empty', () => {
        expect(validateTagName(' ', existing).status).toBe('empty');
        expect(validateTagName('a'.repeat(300), existing).status).toBe(
            'too_long'
        );
    });

    it('rejects exact, case, and whitespace duplicates', () => {
        expect(validateTagName('Backend', existing).status).toBe('duplicate');
        expect(validateTagName('backend', existing).status).toBe('duplicate');
        expect(validateTagName(' BACKEND ', existing).status).toBe('duplicate');
    });

    it('accepts a distinct name and preserves trimmed casing', () => {
        expect(validateTagName('  Frontend  ', existing)).toEqual({
            status: 'valid',
            name: 'Frontend',
        });
    });

    it('allows a case-only rename of the same tag', () => {
        expect(
            validateTagName('BACKEND', existing, {
                excludeTagId: 'tag-backend',
            })
        ).toEqual({ status: 'valid', name: 'BACKEND' });
    });

    it('still rejects a rename onto another tag', () => {
        expect(
            validateTagName('backend', [tag('tag-api', 'API'), ...existing], {
                excludeTagId: 'tag-api',
            }).status
        ).toBe('duplicate');
    });

    it('is diagram-scoped to the supplied definitions', () => {
        expect(validateTagName('Backend', []).status).toBe('valid');
    });
});

describe('prepareNewTags', () => {
    it('rejects a batch that duplicates itself or an existing tag', () => {
        const existing = [tag('tag-api', 'API')];

        expect(
            prepareNewTags(
                [tag('tag-a', 'Backend'), tag('tag-b', ' backend ')],
                existing
            )
        ).toBeNull();
        expect(prepareNewTags([tag('tag-a', 'api')], existing)).toBeNull();
    });

    it('returns trimmed tags and does not describe assignment changes', () => {
        const prepared = prepareNewTags(
            [tag('tag-a', '  Backend  '), tag('tag-b', 'API')],
            []
        );

        expect(prepared).toEqual([
            tag('tag-a', 'Backend'),
            tag('tag-b', 'API'),
        ]);
    });
});
