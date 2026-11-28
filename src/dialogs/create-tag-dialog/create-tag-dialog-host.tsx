import React, { useCallback, useMemo, useState } from 'react';
import {
    CreateTagDialog,
    type CreateTagDialogAssignTarget,
} from './create-tag-dialog';
import {
    CreateTagDialogHostContext,
    type OpenCreateTagDialogOptions,
} from './create-tag-dialog-host-context';

export const CreateTagDialogHost: React.FC<React.PropsWithChildren> = ({
    children,
}) => {
    const [open, setOpen] = useState(false);
    const [assignTarget, setAssignTarget] =
        useState<CreateTagDialogAssignTarget | null>(null);

    const openCreateAndAssignTagDialog = useCallback(
        (options: OpenCreateTagDialogOptions) => {
            setAssignTarget({
                targetType: options.targetType,
                targetId: options.targetId,
            });
            setOpen(true);
        },
        []
    );

    const handleOpenChange = useCallback((nextOpen: boolean) => {
        setOpen(nextOpen);
        if (!nextOpen) {
            setAssignTarget(null);
        }
    }, []);

    const value = useMemo(
        () => ({ openCreateAndAssignTagDialog }),
        [openCreateAndAssignTagDialog]
    );

    return (
        <CreateTagDialogHostContext.Provider value={value}>
            {children}
            {assignTarget ? (
                <CreateTagDialog
                    open={open}
                    onOpenChange={handleOpenChange}
                    submitMode="create_and_assign"
                    assignTarget={assignTarget}
                />
            ) : null}
        </CreateTagDialogHostContext.Provider>
    );
};
