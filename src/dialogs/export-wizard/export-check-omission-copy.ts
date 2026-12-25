import type { TFunction } from 'i18next';
import type {
    ExportCheckOmissionPresentation,
    ExportCheckOmissionSummaryBucket,
} from '@/lib/domain/check-analysis/export-check-omission-presentation';
import type { CheckOmissionReason } from '@/lib/domain/check-analysis/types';
import type { ExportCheckAnalysisFallbackCause } from './export-check-analysis-session';

const I18N_PREFIX = 'export_wizard.check_omission';

const plural = (
    t: TFunction,
    key: string,
    count: number,
    options?: Record<string, unknown>
): string => t(`${I18N_PREFIX}.${key}`, { count, ...options });

export const checkOmissionTriggerAriaLabel = (
    t: TFunction,
    count: number
): string =>
    plural(
        t,
        count === 1 ? 'warning.trigger_aria_one' : 'warning.trigger_aria_other',
        count
    );

export const checkOmissionTooltipTitle = (
    t: TFunction,
    count: number
): string =>
    plural(t, count === 1 ? 'tooltip.title_one' : 'tooltip.title_other', count);

export const checkOmissionPopoverTitle = (
    t: TFunction,
    count: number
): string =>
    plural(t, count === 1 ? 'popover.title_one' : 'popover.title_other', count);

const bucketMessage = (
    t: TFunction,
    bucket: ExportCheckOmissionSummaryBucket,
    count: number
): string | null => {
    if (count <= 0) {
        return null;
    }

    switch (bucket) {
        case 'excluded_field':
            return plural(
                t,
                count === 1
                    ? 'tooltip.excluded_field_one'
                    : 'tooltip.excluded_field_other',
                count
            );
        case 'unverified':
            return plural(
                t,
                count === 1
                    ? 'tooltip.unverified_one'
                    : 'tooltip.unverified_other',
                count
            );
        case 'invalid_expression':
            return plural(
                t,
                count === 1
                    ? 'tooltip.invalid_expression_one'
                    : 'tooltip.invalid_expression_other',
                count
            );
        case 'unsupported_dialect':
            return t(`${I18N_PREFIX}.tooltip.unsupported_dialect`);
        case 'resource_limit':
            return t(`${I18N_PREFIX}.tooltip.resource_limit`);
        case 'analysis_unavailable':
            return null;
        default:
            return null;
    }
};

export const buildCheckOmissionTooltipLines = (
    t: TFunction,
    presentation: ExportCheckOmissionPresentation,
    fallbackCause: ExportCheckAnalysisFallbackCause | null
): { readonly title: string; readonly lines: readonly string[] } => {
    const title = checkOmissionTooltipTitle(t, presentation.totalCount);
    const lines: string[] = [];
    const buckets = presentation.summaryBuckets;
    const unavailableCount = buckets.analysis_unavailable ?? 0;

    for (const bucket of [
        'excluded_field',
        'unverified',
        'invalid_expression',
    ] as const) {
        const message = bucketMessage(t, bucket, buckets[bucket] ?? 0);

        if (message) {
            lines.push(message);
        }
    }

    if ((buckets.unsupported_dialect ?? 0) > 0) {
        lines.push(
            bucketMessage(
                t,
                'unsupported_dialect',
                buckets.unsupported_dialect ?? 0
            ) ?? ''
        );
    }

    if ((buckets.resource_limit ?? 0) > 0) {
        lines.push(
            bucketMessage(t, 'resource_limit', buckets.resource_limit ?? 0) ??
                ''
        );
    }

    if (unavailableCount > 0 || lines.length === 0) {
        if (fallbackCause === 'local_policy') {
            lines.push(t(`${I18N_PREFIX}.tooltip.local_policy`));
        } else if (
            fallbackCause === 'unsupported_dialect' &&
            unavailableCount > 0
        ) {
            lines.push(t(`${I18N_PREFIX}.tooltip.unsupported_dialect`));
        } else if (fallbackCause === 'resource_limit' && unavailableCount > 0) {
            lines.push(t(`${I18N_PREFIX}.tooltip.resource_limit`));
        } else if (unavailableCount > 0 || presentation.totalCount > 0) {
            lines.push(t(`${I18N_PREFIX}.tooltip.service_unavailable`));
        }
    }

    return {
        title,
        lines: lines.filter((line) => line.length > 0),
    };
};

export const checkOmissionDetailReasonMessage = (
    t: TFunction,
    reason: CheckOmissionReason,
    missingFieldNames: readonly string[]
): string => {
    switch (reason) {
        case 'referenced_field_excluded': {
            const count = missingFieldNames.length;

            if (count === 1) {
                return t(`${I18N_PREFIX}.detail.excluded_field_one`, {
                    field: missingFieldNames[0],
                });
            }

            if (count > 1) {
                return t(`${I18N_PREFIX}.detail.excluded_fields_other`, {
                    fields: missingFieldNames.join(', '),
                });
            }

            return t(`${I18N_PREFIX}.detail.excluded_field_unknown`);
        }
        case 'unresolved_dependency':
        case 'missing_analysis':
            return t(`${I18N_PREFIX}.detail.unverified`);
        case 'invalid_expression':
            return t(`${I18N_PREFIX}.detail.invalid_expression`);
        case 'unsupported_dialect':
            return t(`${I18N_PREFIX}.detail.unsupported_dialect`);
        case 'resource_limit':
            return t(`${I18N_PREFIX}.detail.resource_limit`);
        case 'analysis_unavailable':
            return t(`${I18N_PREFIX}.detail.analysis_unavailable`);
        default: {
            const exhaustive: never = reason;
            return exhaustive;
        }
    }
};
