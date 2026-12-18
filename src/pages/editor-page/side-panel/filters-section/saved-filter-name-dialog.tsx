import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/button/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/dialog/dialog';
import {
    formFieldDescribedBy,
    formFieldErrorId,
    invalidControlClassName,
} from '@/components/form-field/form-field-ids';
import { Input } from '@/components/input/input';
import { Label } from '@/components/label/label';
import type { DiagramSavedFilter } from '@/lib/domain/diagram-saved-filter';
import {
    validateSavedFilterName,
    type SavedFilterNameValidation,
} from '@/lib/domain/diagram-saved-filter';
import { cn } from '@/lib/utils';

const NAME_INPUT_ID = 'saved-filter-name';

const validationMessageKey = (
    validation: SavedFilterNameValidation
):
    | 'side_panel.filters_section.saved.empty_name'
    | 'side_panel.filters_section.saved.duplicate_name'
    | 'side_panel.filters_section.saved.name_too_long'
    | null => {
    if (validation.status === 'empty') {
        return 'side_panel.filters_section.saved.empty_name';
    }

    if (validation.status === 'too_long') {
        return 'side_panel.filters_section.saved.name_too_long';
    }

    if (validation.status === 'duplicate') {
        return 'side_panel.filters_section.saved.duplicate_name';
    }

    return null;
};

export const SavedFilterNameDialog: React.FC<{
    open: boolean;
    title: string;
    description: string;
    initialName: string;
    existing: readonly DiagramSavedFilter[];
    excludeId?: string;
    onOpenChange: (open: boolean) => void;
    onSubmit: (name: string) => Promise<boolean>;
}> = ({
    open,
    title,
    description,
    initialName,
    existing,
    excludeId,
    onOpenChange,
    onSubmit,
}) => {
    const { t } = useTranslation();
    const [value, setValue] = useState(initialName);
    const [attempted, setAttempted] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const submittingRef = useRef(false);
    const wasOpenRef = useRef(false);
    const [validationBaseline, setValidationBaseline] = useState(existing);

    useEffect(() => {
        if (open && !wasOpenRef.current) {
            setValidationBaseline(existing);
        }

        wasOpenRef.current = open;
    }, [existing, open]);

    const validation = validateSavedFilterName(value, validationBaseline, {
        excludeFilterId: excludeId,
    });
    const messageKey = validationMessageKey(validation);
    const showError =
        messageKey !== null &&
        (validation.status === 'duplicate' ||
            validation.status === 'too_long' ||
            attempted);
    const errorId = formFieldErrorId(NAME_INPUT_ID);

    useEffect(() => {
        if (!open) {
            return;
        }

        setValue(initialName);
        setAttempted(false);
        setSubmitting(false);
        submittingRef.current = false;
    }, [initialName, open]);

    const submit = async () => {
        const latest = validateSavedFilterName(value, validationBaseline, {
            excludeFilterId: excludeId,
        });
        setAttempted(true);

        if (latest.status !== 'valid' || submittingRef.current) {
            return;
        }

        submittingRef.current = true;
        setSubmitting(true);
        let success = false;

        try {
            success = await onSubmit(latest.name);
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
                showClose
                className="max-w-md"
                onOpenAutoFocus={(event) => {
                    event.preventDefault();
                    const input = document.getElementById(NAME_INPUT_ID);

                    if (input instanceof HTMLInputElement) {
                        input.focus();
                        input.select();
                    }
                }}
            >
                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>
                    <DialogDescription>{description}</DialogDescription>
                </DialogHeader>
                <div className="flex flex-col gap-2">
                    <Label htmlFor={NAME_INPUT_ID}>
                        {t('side_panel.filters_section.saved.name_label')}
                    </Label>
                    <Input
                        id={NAME_INPUT_ID}
                        type="text"
                        value={value}
                        disabled={submitting}
                        aria-invalid={showError ? true : undefined}
                        aria-describedby={formFieldDescribedBy(NAME_INPUT_ID, {
                            error: showError,
                        })}
                        className={cn(invalidControlClassName(showError))}
                        onChange={(event) => setValue(event.target.value)}
                        onKeyDown={(event) => {
                            if (event.key === 'Enter') {
                                event.preventDefault();
                                void submit();
                            }
                        }}
                    />
                    {showError && messageKey ? (
                        <p
                            id={errorId}
                            role="alert"
                            className="text-sm text-destructive"
                        >
                            {t(messageKey)}
                        </p>
                    ) : null}
                </div>
                <DialogFooter>
                    <Button
                        type="button"
                        variant="secondary"
                        onClick={() => onOpenChange(false)}
                    >
                        {t('side_panel.filters_section.saved.cancel')}
                    </Button>
                    <Button
                        type="button"
                        disabled={submitting || validation.status !== 'valid'}
                        onClick={() => void submit()}
                    >
                        {t('side_panel.filters_section.saved.save')}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};
