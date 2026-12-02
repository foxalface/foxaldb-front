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
    ar,
    bn,
    de,
    en,
    es,
    fr,
    gu,
    hi,
    hr,
    id_ID,
    ja,
    ko_KR,
    mr,
    ne,
    pt_BR,
    ru,
    te,
    tr,
    uk,
    vi,
    zh_CN,
    zh_TW,
];

describe('email change settings locales', () => {
    it('defines the email-change copy in all 22 locales', () => {
        expect(locales).toHaveLength(22);

        const hint = en.translation.auth.settings.email_change_password_hint;
        const success =
            en.translation.auth.settings.email_change_success_description;

        for (const locale of locales) {
            const settings = locale.translation.auth.settings;

            expect(settings.email_change_password_hint.length).toBeGreaterThan(
                0
            );
            expect(
                settings.email_change_success_description.length
            ).toBeGreaterThan(0);

            if (locale !== en) {
                expect(settings.email_change_password_hint).not.toBe(hint);
                expect(settings.email_change_success_description).not.toBe(
                    success
                );
            }
        }
    });
});
