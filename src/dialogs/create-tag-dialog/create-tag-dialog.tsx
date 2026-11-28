import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/button/button';
import { SplitButton } from '@/components/split-button/split-button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/dialog/dialog';
import { Input } from '@/components/input/input';
import { Label } from '@/components/label/label';
import {
    formFieldDescribedBy,
    formFieldErrorId,
    invalidControlClassName,
} from '@/components/form-field/form-field-ids';
import { useChartDB } from '@/hooks/use-chartdb';
import type { DiagramTag, TagTargetType } from '@/lib/domain/diagram-tag';
import { validateTagName, type TagNameValidation } from '@/lib/domain/tag-name';
import { cn, generateId } from '@/lib/utils';

const TAG_NAME_INPUT_ID = 'create-tag-dialog-name';

export type CreateTagDialogSubmitMode = 'add' | 'create_and_assign';

export interface CreateTagDialogAssignTarget {
    targetType: TagTargetType;
    targetId: string;
}

export interface CreateTagDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    submitMode: CreateTagDialogSubmitMode;
    assignTarget?: CreateTagDialogAssignTarget;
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

export const CreateTagDialog: React.FC<CreateTagDialogProps> = ({
    open,
    onOpenChange,
    submitMode,
    assignTarget,
}) => {
    const { t } = useTranslation();
    const { currentDiagram, addTags, createTagAndAssign } = useChartDB();
    const tags = currentDiagram.tags ?? [];
    const [value, setValue] = useState('');
    const [attempted, setAttempted] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [splitMenuOpen, setSplitMenuOpen] = useState(false);
    const submittingRef = useRef(false);

    useEffect(() => {
        if (!open) {
            setValue('');
            setAttempted(false);
            setSubmitting(false);
            submittingRef.current = false;
            setSplitMenuOpen(false);
        }
    }, [open]);

    const validation = validateTagName(value, tags);
    const messageKey = validationMessageKey(validation);
    const showError =
        messageKey !== null &&
        (validation.status === 'duplicate' ||
            validation.status === 'too_long' ||
            attempted);
    const errorId = formFieldErrorId(TAG_NAME_INPUT_ID);

    const submitDisabled = submitting || validation.status !== 'valid';

    const submit = async (action: CreateTagDialogSubmitMode) => {
        const latest = validateTagName(value, tags);
        setAttempted(true);

        if (latest.status !== 'valid' || submittingRef.current) {
            return;
        }

        submittingRef.current = true;
        setSubmitting(true);

        const tag: DiagramTag = { id: generateId(), name: latest.name };
        let success = false;

        try {
            if (action === 'add') {
                success = await addTags([tag]);
            } else if (assignTarget) {
                success = await createTagAndAssign({
                    tag,
                    assignment: {
                        id: generateId(),
                        tagId: tag.id,
                        targetType: assignTarget.targetType,
                        targetId: assignTarget.targetId,
                    },
                });
            }
        } finally {
            submittingRef.current = false;
            setSubmitting(false);
        }

        if (success) {
            onOpenChange(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                className="max-w-md"
                onEscapeKeyDown={(event) => {
                    if (splitMenuOpen) {
                        event.preventDefault();
                        setSplitMenuOpen(false);
                    }
                }}
                onOpenAutoFocus={(event) => {
                    event.preventDefault();
                    const input = document.getElementById(TAG_NAME_INPUT_ID);
                    if (input instanceof HTMLInputElement) {
                        input.focus();
                    }
                }}
            >
                <DialogHeader>
                    <DialogTitle>{t('tags.create_dialog.title')}</DialogTitle>
                    <DialogDescription>
                        {t('tags.create_dialog.description')}
                    </DialogDescription>
                </DialogHeader>
                <div className="flex flex-col gap-2">
                    <Label htmlFor={TAG_NAME_INPUT_ID}>
                        {t('side_panel.tags_section.name_placeholder')}
                    </Label>
                    <Input
                        id={TAG_NAME_INPUT_ID}
                        type="text"
                        value={value}
                        disabled={submitting}
                        placeholder={t(
                            'side_panel.tags_section.name_placeholder'
                        )}
                        aria-label={t(
                            'side_panel.tags_section.name_placeholder'
                        )}
                        aria-invalid={showError ? true : undefined}
                        aria-describedby={formFieldDescribedBy(
                            TAG_NAME_INPUT_ID,
                            {
                                error: showError,
                            }
                        )}
                        className={cn(invalidControlClassName(showError))}
                        onChange={(event) => setValue(event.target.value)}
                        onKeyDown={(event) => {
                            if (event.key === 'Enter') {
                                event.preventDefault();
                                void submit(
                                    submitMode === 'add'
                                        ? 'add'
                                        : 'create_and_assign'
                                );
                            }
                        }}
                    />
                    {showError && messageKey ? (
                        <p
                            id={errorId}
                            role="alert"
                            className="text-xs text-destructive"
                        >
                            {t(messageKey)}
                        </p>
                    ) : null}
                </div>
                <DialogFooter className="flex !justify-between gap-2">
                    <Button
                        type="button"
                        variant="secondary"
                        disabled={submitting}
                        onClick={() => onOpenChange(false)}
                    >
                        {t('tags.create_dialog.cancel')}
                    </Button>
                    {submitMode === 'add' ? (
                        <Button
                            type="button"
                            disabled={submitDisabled}
                            onClick={() => void submit('add')}
                        >
                            {t('tags.create_dialog.confirm_create')}
                        </Button>
                    ) : (
                        <SplitButton
                            primaryLabel={t(
                                'tags.create_dialog.confirm_create_and_assign'
                            )}
                            onPrimaryClick={() =>
                                void submit('create_and_assign')
                            }
                            disabled={submitDisabled}
                            menuAriaLabel={t(
                                'tags.create_dialog.create_options'
                            )}
                            onMenuOpenChange={setSplitMenuOpen}
                            menuItems={[
                                {
                                    label: t(
                                        'tags.create_dialog.confirm_create'
                                    ),
                                    onSelect: () => void submit('add'),
                                },
                            ]}
                        />
                    )}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};
