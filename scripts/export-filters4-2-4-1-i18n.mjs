/**
 * EXPORT-FILTERS4.2.4.1 — restore export_wizard.filter + check_omission translations.
 * Run: node scripts/export-filters4-2-4-1-i18n.mjs
 */
import fs from 'fs';
import path from 'path';

const localesDir = new URL('../src/i18n/locales', import.meta.url).pathname;

const esc = (s) => s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");

const filter = (f) => `            filter: {
                back: '${esc(f.back)}',
                mode: {
                    none: '${esc(f.mode.none)}',
                    current: '${esc(f.mode.current)}',
                    custom: '${esc(f.mode.custom)}',
                    saved: '${esc(f.mode.saved)}',
                },
                trigger: {
                    none: '${esc(f.trigger.none)}',
                    current: '${esc(f.trigger.current)}',
                    custom: '${esc(f.trigger.custom)}',
                    saved: '${esc(f.trigger.saved)}',
                    saved_missing: '${esc(f.trigger.saved_missing)}',
                },
                custom: {
                    use_draft: '${esc(f.custom.use_draft)}',
                },
                saved: {
                    search_placeholder: '${esc(f.saved.search_placeholder)}',
                    search_aria: '${esc(f.saved.search_aria)}',
                    empty: '${esc(f.saved.empty)}',
                    invalid: '${esc(f.saved.invalid)}',
                },
                block: {
                    custom_inactive: '${esc(f.block.custom_inactive)}',
                    current_inactive: '${esc(f.block.current_inactive)}',
                    saved_missing: '${esc(f.block.saved_missing)}',
                    saved_invalid: '${esc(f.block.saved_invalid)}',
                    too_complex: '${esc(f.block.too_complex)}',
                    invalid_references: '${esc(f.block.invalid_references)}',
                },
            },`;

const checkOmission = (c) => `            check_omission: {
                warning: {
                    trigger_aria_one: '${esc(c.warning.trigger_aria_one)}',
                    trigger_aria_other: '${esc(c.warning.trigger_aria_other)}',
                },
                tooltip: {
                    title_one: '${esc(c.tooltip.title_one)}',
                    title_other: '${esc(c.tooltip.title_other)}',
                    excluded_field_one: '${esc(c.tooltip.excluded_field_one)}',
                    excluded_field_other: '${esc(c.tooltip.excluded_field_other)}',
                    unverified_one: '${esc(c.tooltip.unverified_one)}',
                    unverified_other: '${esc(c.tooltip.unverified_other)}',
                    invalid_expression_one: '${esc(c.tooltip.invalid_expression_one)}',
                    invalid_expression_other: '${esc(c.tooltip.invalid_expression_other)}',
                    local_policy: '${esc(c.tooltip.local_policy)}',
                    service_unavailable: '${esc(c.tooltip.service_unavailable)}',
                    unsupported_dialect: '${esc(c.tooltip.unsupported_dialect)}',
                    resource_limit: '${esc(c.tooltip.resource_limit)}',
                    show_details: '${esc(c.tooltip.show_details)}',
                },
                popover: {
                    title_one: '${esc(c.popover.title_one)}',
                    title_other: '${esc(c.popover.title_other)}',
                    close_aria: '${esc(c.popover.close_aria)}',
                },
                detail: {
                    excluded_field_one: '${esc(c.detail.excluded_field_one)}',
                    excluded_fields_other: '${esc(c.detail.excluded_fields_other)}',
                    excluded_field_unknown: '${esc(c.detail.excluded_field_unknown)}',
                    unverified: '${esc(c.detail.unverified)}',
                    invalid_expression: '${esc(c.detail.invalid_expression)}',
                    unsupported_dialect: '${esc(c.detail.unsupported_dialect)}',
                    analysis_unavailable: '${esc(c.detail.analysis_unavailable)}',
                    resource_limit: '${esc(c.detail.resource_limit)}',
                },
            },`;

const exportWizardFilterCheckTitleRe =
    /export_wizard: \{\n {12}filter: \{[\s\S]*?\n {12}\},\n {12}check_omission: \{[\s\S]*?\n {12}\},\n {12}title:/;

const exportWizardFilterTitleRe =
    /export_wizard: \{\n {12}filter: \{[\s\S]*?\n {12}\},\n {12}title:/;

/** @type {Record<string, import('./export-filters4-2-4-1-i18n-data.js').LocaleExportStrings>>} */
const data = (await import('./export-filters4-2-4-1-i18n-data.mjs')).default;

const buildExportWizardPrefix = (locale) => {
    const filterBlock = locale.filter
        ? filter(locale.filter)
        : `            filter: {`;

    if (!locale.filter) {
        throw new Error(
            'filter block required when replacing existing check_omission'
        );
    }

    return `export_wizard: {\n${filterBlock}\n${checkOmission(locale.check_omission)}\n            title:`;
};

for (const file of fs.readdirSync(localesDir)) {
    if (!file.endsWith('.ts')) continue;
    const key = file.replace(/\.ts$/, '');
    const locale = data[key];
    if (!locale?.check_omission) continue;

    const p = path.join(localesDir, file);
    let src = fs.readFileSync(p, 'utf8');
    let patched = false;

    if (exportWizardFilterCheckTitleRe.test(src)) {
        if (!locale.filter) {
            src = src.replace(exportWizardFilterCheckTitleRe, (match) =>
                match.replace(
                    / {12}check_omission: \{[\s\S]*?\n {12}\},\n {12}title:/,
                    `${checkOmission(locale.check_omission)}\n            title:`
                )
            );
        } else {
            src = src.replace(
                exportWizardFilterCheckTitleRe,
                buildExportWizardPrefix(locale)
            );
        }
        patched = true;
    } else if (exportWizardFilterTitleRe.test(src)) {
        if (locale.filter) {
            src = src.replace(
                exportWizardFilterTitleRe,
                buildExportWizardPrefix(locale)
            );
        } else {
            src = src.replace(exportWizardFilterTitleRe, (match) =>
                match.replace(
                    /,\n {12}title:/,
                    `,\n${checkOmission(locale.check_omission)}\n            title:`
                )
            );
        }
        patched = true;
    }

    if (!patched) {
        console.warn('skip (pattern miss)', key);
        continue;
    }

    fs.writeFileSync(p, src);
    console.log('patched', key);
}

console.log('EXPORT-FILTERS4.2.4.1 i18n applied');
