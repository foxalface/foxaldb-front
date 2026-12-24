import type { DiffOperation } from '@/lib/schema-merge/diff-types';
import type { MergeSelectionStatus } from '@/lib/schema-merge/selection-status';
import { warningSeverity } from '@/lib/schema-merge/selection-status';
import type { MergeText } from './format-merge-change';
import {
    mergeOperationLabel,
    type MergeLabelContext,
} from './merge-operation-label';

const warningKey = (code: string): string => {
    if (code.startsWith('invalid_check:')) {
        return 'merge_wizard.result.warnings.invalid_check';
    }

    if (code.startsWith('unresolved_check:')) {
        return 'merge_wizard.result.warnings.unresolved_check';
    }

    return `merge_wizard.result.warnings.${code}`;
};

export const mergeOperationStatusCopy = (
    operation: DiffOperation,
    selected: ReadonlySet<string>,
    status: MergeSelectionStatus,
    labelContext: MergeLabelContext,
    text: MergeText
): { severity: 'blocked' | 'conflict' | 'warning'; message: string } | null => {
    const severity = warningSeverity(operation, selected, status);

    if (!severity) {
        return null;
    }

    const label = mergeOperationLabel(operation, labelContext, text);
    const messages = (operation.warnings ?? []).map((code) =>
        text(warningKey(code), { label })
    );

    if (severity === 'conflict') {
        messages.push(
            text('merge_wizard.result.warnings.active_conflict', { label })
        );
    }

    if (severity === 'blocked' && messages.length === 0) {
        messages.push(text('merge_wizard.result.warnings.blocked', { label }));
    }

    return {
        severity,
        message: messages.join(' '),
    };
};
