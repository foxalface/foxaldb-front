import { describe, expect, it } from 'vitest';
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

const englishVisualLeaves = [
    'export_wizard.filter.mode.none',
    'export_wizard.filter.mode.current',
    'export_wizard.filter.mode.custom',
    'export_wizard.filter.mode.saved',
    'export_wizard.filter.block.custom_inactive',
    'export_wizard.filter.block.current_inactive',
    'export_wizard.visual.preview.title',
    'export_wizard.visual.preview.empty',
    'export_wizard.visual.options_step.show_views',
    'export_wizard.visual.options_step.show_areas',
    'export_wizard.visual.options_step.show_notes',
    'export_wizard.visual.options_step.explanation',
    'export_wizard.json.download_step.empty',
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

describe('export wizard locale consistency', () => {
    const englishLeaves = Object.fromEntries(
        englishVisualLeaves.map((path) => {
            const value = getValue(en.translation, path);
            expect(typeof value).toBe('string');
            return [path, value as string];
        })
    );

    it('includes every export filter and visual key in all 22 locales', () => {
        for (const { code, bundle } of locales) {
            for (const path of englishVisualLeaves) {
                const value = getValue(bundle.translation, path);
                expect(typeof value, `${code} missing ${path}`).toBe('string');
                expect((value as string).trim().length).toBeGreaterThan(0);
            }
        }
    });

    it('preserves interpolation placeholders from English', () => {
        for (const { code, bundle } of locales) {
            for (const [path, english] of Object.entries(englishLeaves)) {
                const localized = getValue(bundle.translation, path) as string;
                expect(
                    extractPlaceholders(localized),
                    `${code} placeholders for ${path}`
                ).toEqual(extractPlaceholders(english));
            }
        }
    });

    it('does not use Spanish export filter back label outside Spanish', () => {
        const spanishBack = getValue(
            es.translation,
            'export_wizard.filter.back'
        ) as string;

        for (const { code, bundle } of locales) {
            if (code === 'es') {
                continue;
            }

            const localized = getValue(
                bundle.translation,
                'export_wizard.filter.back'
            ) as string;

            expect(
                localized,
                `${code} export filter back matches Spanish`
            ).not.toBe(spanishBack);
        }
    });

    it('does not leave English visual export labels in non-English locales', () => {
        const englishOnly = [
            'export_wizard.visual.options_step.show_views',
            'export_wizard.visual.options_step.show_areas',
            'export_wizard.visual.options_step.show_notes',
            'export_wizard.visual.preview.title',
            'export_wizard.visual.preview.empty',
        ] as const;

        for (const { code, bundle } of locales) {
            if (code === 'en') {
                continue;
            }

            for (const path of englishOnly) {
                const localized = getValue(bundle.translation, path) as string;
                const english = englishLeaves[path];
                expect(localized, `${code} still English at ${path}`).not.toBe(
                    english
                );
            }
        }
    });
});
