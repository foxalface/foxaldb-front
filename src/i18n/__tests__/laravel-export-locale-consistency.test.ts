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

const requiredKeys = [
    'version_recommended',
    'version_legacy',
    'legacy_warning_title',
    'legacy_warning_description',
] as const;

describe('Laravel export locale consistency', () => {
    it('contains every Laravel Legacy key in all 22 locales', () => {
        expect(locales).toHaveLength(22);

        for (const { code, bundle } of locales) {
            const section =
                bundle.translation.export_wizard.laravel.options_step;

            for (const key of requiredKeys) {
                const value = section[key];
                expect(typeof value, `${code} missing ${key}`).toBe('string');
                expect(value.trim().length).toBeGreaterThan(0);
            }
        }
    });

    it('keeps the approved English and French Legacy warning copy', () => {
        expect(
            en.translation.export_wizard.laravel.options_step
                .legacy_warning_title
        ).toBe('Legacy version');
        expect(
            en.translation.export_wizard.laravel.options_step
                .legacy_warning_description
        ).toBe(
            'This Laravel version no longer receives security fixes. Migration structure is checked, but execution on this version is no longer tested automatically.'
        );
        expect(
            fr.translation.export_wizard.laravel.options_step
                .legacy_warning_title
        ).toBe('Version Legacy');
        expect(
            fr.translation.export_wizard.laravel.options_step
                .legacy_warning_description
        ).toBe(
            'Cette version de Laravel ne reçoit plus de correctifs de sécurité. La structure des migrations est vérifiée, mais leur exécution sur cette version n’est plus testée automatiquement.'
        );
    });

    it('does not leave English Legacy sentences in non-English locales', () => {
        const englishTitle =
            en.translation.export_wizard.laravel.options_step
                .legacy_warning_title;
        const englishDescription =
            en.translation.export_wizard.laravel.options_step
                .legacy_warning_description;

        for (const { code, bundle } of locales) {
            if (code === 'en') {
                continue;
            }

            const section =
                bundle.translation.export_wizard.laravel.options_step;
            expect(section.legacy_warning_title, `${code} title`).not.toBe(
                englishTitle
            );
            expect(
                section.legacy_warning_description,
                `${code} description`
            ).not.toBe(englishDescription);
        }
    });
});
