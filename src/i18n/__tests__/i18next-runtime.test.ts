import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { i18n, initI18n } from '@/i18n/i18n';

describe('i18next runtime', () => {
    beforeAll(async () => {
        await initI18n();
        await i18n.changeLanguage('en');
    });

    afterAll(async () => {
        await i18n.changeLanguage('en');
    });

    it('interpolates values and uses v4 plural suffixes', () => {
        expect(
            i18n.t('side_panel.tags_section.remove_assignment', {
                name: 'orders',
            })
        ).toBe('Remove assignment from orders');
        expect(
            i18n.t('side_panel.tags_section.assignment_count', { count: 1 })
        ).toBe('1 assignment');
        expect(
            i18n.t('side_panel.tags_section.assignment_count', { count: 2 })
        ).toBe('2 assignments');
    });

    it('falls back to English for an unsupported language', () => {
        expect(
            i18n.t('side_panel.tags_section.remove_assignment', {
                name: 'orders',
                lng: 'xx',
            })
        ).toBe('Remove assignment from orders');
    });

    it('loads a lazy locale and stores the selected language', async () => {
        await i18n.changeLanguage('fr');

        expect(i18n.resolvedLanguage).toBe('fr');
        expect(localStorage.getItem('i18nextLng')).toBe('fr');
        expect(
            i18n.t('side_panel.tags_section.remove_assignment', {
                name: 'orders',
            })
        ).toBe("Retirer l'affectation de orders");
        expect(
            i18n.t('side_panel.tags_section.assignment_count', { count: 2 })
        ).toBe('2 affectations');
    });
});
