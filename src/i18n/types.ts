import type { en } from './locales/en';

type EnglishTranslation = typeof en;
type EnglishExportWizard = EnglishTranslation['translation']['export_wizard'];
type EnglishCheckOmission = EnglishExportWizard['check_omission'];

type ExtraPluralForms<Base extends string> = {
    [K in
        | `${Base}_zero`
        | `${Base}_two`
        | `${Base}_few`
        | `${Base}_many`]?: string;
};

type CheckOmissionPluralExtras = {
    warning: ExtraPluralForms<'trigger_aria'>;
    tooltip: ExtraPluralForms<'title'> &
        ExtraPluralForms<'excluded_field'> &
        ExtraPluralForms<'unverified'> &
        ExtraPluralForms<'invalid_expression'>;
    popover: ExtraPluralForms<'title'>;
};

export type LanguageTranslation = {
    translation: Omit<EnglishTranslation['translation'], 'export_wizard'> & {
        export_wizard: Omit<EnglishExportWizard, 'check_omission'> & {
            check_omission: Omit<
                EnglishCheckOmission,
                'warning' | 'tooltip' | 'popover'
            > & {
                warning: EnglishCheckOmission['warning'] &
                    CheckOmissionPluralExtras['warning'];
                tooltip: EnglishCheckOmission['tooltip'] &
                    CheckOmissionPluralExtras['tooltip'];
                popover: EnglishCheckOmission['popover'] &
                    CheckOmissionPluralExtras['popover'];
            };
        };
    };
};

export type LanguageCountryCode =
    | 'bd'
    | 'br'
    | 'cn'
    | 'de'
    | 'es'
    | 'fr'
    | 'hr'
    | 'id'
    | 'in'
    | 'jp'
    | 'kr'
    | 'np'
    | 'ru'
    | 'sa'
    | 'tr'
    | 'tw'
    | 'ua'
    | 'us'
    | 'vn';

export type LanguageMetadata = {
    name: string;
    nativeName: string;
    code: string;
    countryCode: LanguageCountryCode;
};
