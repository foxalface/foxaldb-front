import { createContext } from 'react';
import type { VisualExportEditorViewportSnapshot } from '@/lib/visual-export/visual-export-viewport-snapshot';

export interface ExportImageContext {
    getEditorViewportSnapshot: () => VisualExportEditorViewportSnapshot | null;
}

export const exportImageContext = createContext<ExportImageContext>({
    getEditorViewportSnapshot: () => null,
});
