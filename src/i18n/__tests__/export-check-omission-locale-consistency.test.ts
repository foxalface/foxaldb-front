import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { i18n, initI18n } from '@/i18n/i18n';
import { ar } from '@/i18n/locales/ar';
import { bn } from '@/i18n/locales/bn';
import { de } from '@/i18n/locales/de';
import { en } from '@/i18n/locales/en';
import { es } from '@/i18n/locales/es';
import { fr } from '@/i18n/locales/fr';
import { gu } from '@/i18n/locales/gu';
import { hi } from '@/i18n/locales/hi';
import { hr } from '@/i18n/locales/hr';
import { id_ID } from '@/i18n/locales/id_ID';
import { ja } from '@/i18n/locales/ja';
import { ko_KR } from '@/i18n/locales/ko_KR';
import { mr } from '@/i18n/locales/mr';
import { ne } from '@/i18n/locales/ne';
import { pt_BR } from '@/i18n/locales/pt_BR';
import { ru } from '@/i18n/locales/ru';
import { te } from '@/i18n/locales/te';
import { tr } from '@/i18n/locales/tr';
import { uk } from '@/i18n/locales/uk';
import { vi } from '@/i18n/locales/vi';
import { zh_CN } from '@/i18n/locales/zh_CN';
import { zh_TW } from '@/i18n/locales/zh_TW';

const locales = [
    { code: 'ar', bundle: ar },
    { code: 'bn', bundle: bn },
    { code: 'de', bundle: de },
    { code: 'en', bundle: en },
    { code: 'es', bundle: es },
    { code: 'fr', bundle: fr },
    { code: 'gu', bundle: gu },
    { code: 'hi', bundle: hi },
    { code: 'hr', bundle: hr },
    { code: 'id_ID', bundle: id_ID },
    { code: 'ja', bundle: ja },
    { code: 'ko_KR', bundle: ko_KR },
    { code: 'mr', bundle: mr },
    { code: 'ne', bundle: ne },
    { code: 'pt_BR', bundle: pt_BR },
    { code: 'ru', bundle: ru },
    { code: 'te', bundle: te },
    { code: 'tr', bundle: tr },
    { code: 'uk', bundle: uk },
    { code: 'vi', bundle: vi },
    { code: 'zh_CN', bundle: zh_CN },
    { code: 'zh_TW', bundle: zh_TW },
] as const;

const englishLeaves = [
    'export_wizard.check_omission.warning.trigger_aria_one',
    'export_wizard.check_omission.warning.trigger_aria_other',
    'export_wizard.check_omission.tooltip.title_one',
    'export_wizard.check_omission.tooltip.title_other',
    'export_wizard.check_omission.tooltip.excluded_field_one',
    'export_wizard.check_omission.tooltip.excluded_field_other',
    'export_wizard.check_omission.tooltip.unverified_one',
    'export_wizard.check_omission.tooltip.unverified_other',
    'export_wizard.check_omission.tooltip.invalid_expression_one',
    'export_wizard.check_omission.tooltip.invalid_expression_other',
    'export_wizard.check_omission.tooltip.local_policy',
    'export_wizard.check_omission.tooltip.service_unavailable',
    'export_wizard.check_omission.tooltip.unsupported_dialect',
    'export_wizard.check_omission.tooltip.resource_limit',
    'export_wizard.check_omission.tooltip.show_details',
    'export_wizard.check_omission.popover.title_one',
    'export_wizard.check_omission.popover.title_other',
    'export_wizard.check_omission.popover.close_aria',
    'export_wizard.check_omission.detail.excluded_field_one',
    'export_wizard.check_omission.detail.excluded_fields_other',
    'export_wizard.check_omission.detail.excluded_field_unknown',
    'export_wizard.check_omission.detail.unverified',
    'export_wizard.check_omission.detail.invalid_expression',
    'export_wizard.check_omission.detail.unsupported_dialect',
    'export_wizard.check_omission.detail.analysis_unavailable',
    'export_wizard.check_omission.detail.resource_limit',
] as const;

const getValue = (source: unknown, path: string): unknown =>
    path.split('.').reduce<unknown>((current, segment) => {
        if (typeof current !== 'object' || current === null) {
            return undefined;
        }

        return (current as Record<string, unknown>)[segment];
    }, source);

const extractPlaceholders = (value: string): string[] => {
    const matches = value.match(/\{\{(\w+)\}\}/g) ?? [];
    return [...matches].sort();
};

describe('export CHECK omission locale consistency', () => {
    it('includes every CHECK omission key in all 22 locales', () => {
        for (const { code, bundle } of locales) {
            for (const path of englishLeaves) {
                const value = getValue(bundle.translation, path);
                expect(typeof value, `${code} missing ${path}`).toBe('string');
                expect((value as string).trim().length).toBeGreaterThan(0);
            }
        }
    });

    it('preserves interpolation placeholders from English', () => {
        for (const { code, bundle } of locales) {
            for (const path of englishLeaves) {
                const english = getValue(en.translation, path) as string;
                const localized = getValue(bundle.translation, path) as string;

                expect(
                    extractPlaceholders(localized),
                    `${code} placeholder drift for ${path}`
                ).toEqual(extractPlaceholders(english));
            }
        }
    });

    const englishCopySentences = [
        'This constraint uses a field excluded by the filter.',
        'These constraints use fields excluded by the filter.',
        'The fields used by this constraint could not be identified with certainty.',
        'The fields used by these constraints could not be identified with certainty.',
        'This constraint could not be validated.',
        'These constraints could not be validated.',
        'CHECK analysis is unavailable for local diagrams on partial table exports.',
        'The analysis service is temporarily unavailable. Unverified constraints were excluded as a precaution.',
        'CHECK analysis is not supported for this database dialect.',
        'The diagram was too large to analyze. Unverified constraints were excluded.',
        'Click for details.',
        'Excluded CHECK constraint ({{count}})',
        'Excluded CHECK constraints ({{count}})',
        'Close CHECK omission details',
        'Field excluded by filter: {{field}}',
        'Fields excluded by filter: {{fields}}',
        'This constraint uses fields excluded by the filter.',
        'The dependencies of this constraint could not be determined.',
        'This constraint could not be verified for this export.',
        'This constraint could not be analyzed because the diagram exceeded analysis limits.',
        '{{count}} CHECK constraint excluded from this export',
        '{{count}} CHECK constraints excluded from this export',
        '1 CHECK constraint excluded from this export',
    ] as const;

    it('does not keep wholesale English CHECK omission strings in non-English locales', () => {
        for (const { code, bundle } of locales) {
            if (code === 'en') {
                continue;
            }

            for (const path of englishLeaves) {
                const english = getValue(en.translation, path) as string;
                const localized = getValue(bundle.translation, path) as string;

                expect(localized, `${code} copied English at ${path}`).not.toBe(
                    english
                );
            }
        }
    });

    const extraPluralLeaves: Record<string, readonly string[]> = {
        ar: [
            'export_wizard.check_omission.warning.trigger_aria_zero',
            'export_wizard.check_omission.warning.trigger_aria_two',
            'export_wizard.check_omission.warning.trigger_aria_few',
            'export_wizard.check_omission.warning.trigger_aria_many',
            'export_wizard.check_omission.tooltip.title_zero',
            'export_wizard.check_omission.tooltip.title_two',
            'export_wizard.check_omission.tooltip.title_few',
            'export_wizard.check_omission.tooltip.title_many',
            'export_wizard.check_omission.tooltip.excluded_field_zero',
            'export_wizard.check_omission.tooltip.excluded_field_two',
            'export_wizard.check_omission.tooltip.excluded_field_few',
            'export_wizard.check_omission.tooltip.excluded_field_many',
            'export_wizard.check_omission.tooltip.unverified_zero',
            'export_wizard.check_omission.tooltip.unverified_two',
            'export_wizard.check_omission.tooltip.unverified_few',
            'export_wizard.check_omission.tooltip.unverified_many',
            'export_wizard.check_omission.tooltip.invalid_expression_zero',
            'export_wizard.check_omission.tooltip.invalid_expression_two',
            'export_wizard.check_omission.tooltip.invalid_expression_few',
            'export_wizard.check_omission.tooltip.invalid_expression_many',
            'export_wizard.check_omission.popover.title_zero',
            'export_wizard.check_omission.popover.title_two',
            'export_wizard.check_omission.popover.title_few',
            'export_wizard.check_omission.popover.title_many',
        ],
        ru: [
            'export_wizard.check_omission.warning.trigger_aria_few',
            'export_wizard.check_omission.warning.trigger_aria_many',
            'export_wizard.check_omission.tooltip.title_few',
            'export_wizard.check_omission.tooltip.title_many',
            'export_wizard.check_omission.tooltip.excluded_field_few',
            'export_wizard.check_omission.tooltip.excluded_field_many',
            'export_wizard.check_omission.tooltip.unverified_few',
            'export_wizard.check_omission.tooltip.unverified_many',
            'export_wizard.check_omission.tooltip.invalid_expression_few',
            'export_wizard.check_omission.tooltip.invalid_expression_many',
            'export_wizard.check_omission.popover.title_few',
            'export_wizard.check_omission.popover.title_many',
        ],
        uk: [
            'export_wizard.check_omission.warning.trigger_aria_few',
            'export_wizard.check_omission.warning.trigger_aria_many',
            'export_wizard.check_omission.tooltip.title_few',
            'export_wizard.check_omission.tooltip.title_many',
            'export_wizard.check_omission.tooltip.excluded_field_few',
            'export_wizard.check_omission.tooltip.excluded_field_many',
            'export_wizard.check_omission.tooltip.unverified_few',
            'export_wizard.check_omission.tooltip.unverified_many',
            'export_wizard.check_omission.tooltip.invalid_expression_few',
            'export_wizard.check_omission.tooltip.invalid_expression_many',
            'export_wizard.check_omission.popover.title_few',
            'export_wizard.check_omission.popover.title_many',
        ],
        hr: [
            'export_wizard.check_omission.warning.trigger_aria_few',
            'export_wizard.check_omission.tooltip.title_few',
            'export_wizard.check_omission.tooltip.excluded_field_few',
            'export_wizard.check_omission.tooltip.unverified_few',
            'export_wizard.check_omission.tooltip.invalid_expression_few',
            'export_wizard.check_omission.popover.title_few',
        ],
    };

    it('includes locale-specific CHECK omission plural forms', () => {
        for (const { code, bundle } of locales) {
            for (const path of extraPluralLeaves[code] ?? []) {
                const value = getValue(bundle.translation, path);
                expect(typeof value, `${code} missing ${path}`).toBe('string');
                expect((value as string).trim().length).toBeGreaterThan(0);
            }
        }
    });

    it('does not retain known English placeholder sentences in CHECK omission blocks', () => {
        for (const { code, bundle } of locales) {
            if (code === 'en') {
                continue;
            }

            for (const path of englishLeaves) {
                const localized = getValue(bundle.translation, path) as string;
                expect(
                    englishCopySentences.includes(
                        localized as (typeof englishCopySentences)[number]
                    ),
                    `${code} English sentence leak at ${path}`
                ).toBe(false);
            }
        }
    });

    describe('production i18next CHECK omission plurals', () => {
        beforeAll(async () => {
            await initI18n();
        });

        afterAll(async () => {
            await i18n.changeLanguage('en');
        });

        const counts = [0, 1, 2, 3, 5, 11, 21, 22, 100, 125] as const;

        it('resolves English one/other forms through i18next', async () => {
            await i18n.changeLanguage('en');

            expect(
                i18n.t('export_wizard.check_omission.warning.trigger_aria', {
                    count: 1,
                })
            ).toBe('1 CHECK constraint excluded from this export');
            expect(
                i18n.t('export_wizard.check_omission.warning.trigger_aria', {
                    count: 2,
                })
            ).toBe('2 CHECK constraints excluded from this export');
        });

        it('resolves Arabic and Slavic plural categories for representative counts', async () => {
            for (const language of ['ar', 'ru', 'uk', 'hr'] as const) {
                await i18n.changeLanguage(language);

                for (const count of counts) {
                    const label = i18n.t(
                        'export_wizard.check_omission.warning.trigger_aria',
                        { count }
                    );

                    expect(label, `${language} count ${count}`).not.toMatch(
                        /^export_wizard\./
                    );
                    expect(label.length).toBeGreaterThan(0);
                }
            }

            await i18n.changeLanguage('ru');
            expect(
                i18n.t('export_wizard.check_omission.popover.title', {
                    count: 2,
                })
            ).toContain('ограничения');
            expect(
                i18n.t('export_wizard.check_omission.popover.title', {
                    count: 5,
                })
            ).toContain('ограничен');
            expect(
                i18n.t('export_wizard.check_omission.popover.title', {
                    count: 21,
                })
            ).toContain('ограничение');

            await i18n.changeLanguage('ar');
            expect(
                i18n.t('export_wizard.check_omission.popover.title', {
                    count: 2,
                })
            ).toContain('قيدا');
        });
    });
});
