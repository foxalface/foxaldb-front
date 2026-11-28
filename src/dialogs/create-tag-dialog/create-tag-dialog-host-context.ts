import { createContext, useContext } from 'react';
import type { TagTargetType } from '@/lib/domain/diagram-tag';

export interface OpenCreateTagDialogOptions {
    targetType: TagTargetType;
    targetId: string;
}

export interface CreateTagDialogHostContextValue {
    openCreateAndAssignTagDialog: (options: OpenCreateTagDialogOptions) => void;
}

export const CreateTagDialogHostContext =
    createContext<CreateTagDialogHostContextValue | null>(null);

export const useCreateTagDialogHost = (): CreateTagDialogHostContextValue => {
    const context = useContext(CreateTagDialogHostContext);

    if (!context) {
        throw new Error(
            'useCreateTagDialogHost must be used within CreateTagDialogHost'
        );
    }

    return context;
};
