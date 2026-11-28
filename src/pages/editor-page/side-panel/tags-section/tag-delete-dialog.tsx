import React from 'react';
import { useTranslation } from 'react-i18next';
import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/alert-dialog/alert-dialog';
import { Button } from '@/components/button/button';

export interface TagDeleteDialogProps {
    open: boolean;
    name: string;
    assignmentCount: number;
    onOpenChange: (open: boolean) => void;
    onConfirm: () => void;
}

export const TagDeleteDialog: React.FC<TagDeleteDialogProps> = ({
    open,
    name,
    assignmentCount,
    onOpenChange,
    onConfirm,
}) => {
    const { t } = useTranslation();

    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>
                        {t('side_panel.tags_section.delete_dialog.title')}
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                        {t(
                            'side_panel.tags_section.delete_dialog.description',
                            {
                                name,
                                count: assignmentCount,
                            }
                        )}
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>
                        {t('side_panel.tags_section.delete_dialog.cancel')}
                    </AlertDialogCancel>
                    <Button
                        type="button"
                        variant="destructive"
                        onClick={() => {
                            onConfirm();
                            onOpenChange(false);
                        }}
                    >
                        {t('side_panel.tags_section.delete_dialog.confirm')}
                    </Button>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
};
