import React, { useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Input } from '@/components/input/input';
import { ListItemHeaderButton } from '@/pages/editor-page/side-panel/list-item-header-button/list-item-header-button';
import {
    formFieldDescribedBy,
    formFieldErrorId,
    invalidControlClassName,
} from '@/components/form-field/form-field-ids';
import type { DiagramTag } from '@/lib/domain/diagram-tag';
import { validateTagName, type TagNameValidation } from '@/lib/domain/tag-name';
import { cn } from '@/lib/utils';

export interface TagNameFieldProps {
    inputId: string;
    value: string;
    tags: readonly DiagramTag[];
    excludeTagId?: string;
    onChange: (value: string) => void;
    onCommit: (name: string) => void | Promise<boolean>;
    onCancel: () => void;
}

const validationMessageKey = (
    validation: TagNameValidation
):
    | 'side_panel.tags_section.empty_name'
    | 'side_panel.tags_section.duplicate_name'
    | 'side_panel.tags_section.name_too_long'
    | null => {
    if (validation.status === 'empty') {
        return 'side_panel.tags_section.empty_name';
    }

    if (validation.status === 'too_long') {
        return 'side_panel.tags_section.name_too_long';
    }

    if (validation.status === 'duplicate') {
        return 'side_panel.tags_section.duplicate_name';
    }

    return null;
};

export const TagNameField: React.FC<TagNameFieldProps> = ({
    inputId,
    value,
    tags,
    excludeTagId,
    onChange,
    onCommit,
    onCancel,
}) => {
    const { t } = useTranslation();
    const [attempted, setAttempted] = useState(false);
    const cancelRef = useRef(false);
    const committedRef = useRef(false);
    const validation = validateTagName(value, tags, { excludeTagId });
    const messageKey = validationMessageKey(validation);
    const showError =
        messageKey !== null &&
        (validation.status === 'duplicate' ||
            validation.status === 'too_long' ||
            attempted);
    const errorId = formFieldErrorId(inputId);

    const commit = () => {
        const latest = validateTagName(value, tags, { excludeTagId });
        setAttempted(true);

        if (latest.status !== 'valid' || committedRef.current) {
            return;
        }

        committedRef.current = true;
        const result = onCommit(latest.name);

        if (result instanceof Promise) {
            void result.then((applied) => {
                if (!applied) {
                    committedRef.current = false;
                }
            });
        }
    };

    return (
        <div
            className="flex min-w-0 flex-1 flex-col gap-1"
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => event.stopPropagation()}
        >
            <div className="flex min-w-0 items-center gap-1">
                <Input
                    id={inputId}
                    autoFocus
                    type="text"
                    value={value}
                    placeholder={t('side_panel.tags_section.name_placeholder')}
                    aria-label={t('side_panel.tags_section.name_placeholder')}
                    aria-invalid={showError ? true : undefined}
                    aria-describedby={formFieldDescribedBy(inputId, {
                        error: showError,
                    })}
                    className={cn(
                        'h-7 min-w-0 flex-1 focus-visible:ring-0',
                        invalidControlClassName(showError)
                    )}
                    onChange={(event) => onChange(event.target.value)}
                    onBlur={() => {
                        if (cancelRef.current || committedRef.current) {
                            return;
                        }

                        commit();
                    }}
                    onKeyDown={(event) => {
                        event.stopPropagation();

                        if (event.key === 'Enter') {
                            event.preventDefault();
                            commit();
                        }

                        if (event.key === 'Escape') {
                            event.preventDefault();
                            cancelRef.current = true;
                            onCancel();
                        }
                    }}
                />
                <ListItemHeaderButton
                    asChild={false}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={commit}
                    disabled={validation.status !== 'valid'}
                    aria-label={t('side_panel.tags_section.save_name')}
                >
                    <Check />
                </ListItemHeaderButton>
            </div>
            {showError && messageKey ? (
                <p
                    id={errorId}
                    role="alert"
                    className="px-0.5 text-xs text-destructive"
                >
                    {t(messageKey)}
                </p>
            ) : null}
        </div>
    );
};
