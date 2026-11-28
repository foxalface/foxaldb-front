import {
    readDiagramContentHashFromApi,
    readDiagramRevisionFromApi,
} from '@/lib/api/diagram-content-hash';
import type { DiagramApiResource } from '@/lib/api/diagrams';
import { seedOnlineConfirmedDocument } from '@/lib/diagram/online-confirmed-document';
import type { Diagram } from '@/lib/domain/diagram';
import { initializeDiagramAutosaveFromServer } from './diagram-autosave-controller';

/**
 * Seeds optimistic-concurrency state after a persisted diagram load.
 * When the normalized diagram and actor are known, this is also the
 * confirmed revision the editor reconciles against.
 */
export const syncDiagramAutosaveFromApiLoad = (
    diagramId: string,
    raw: DiagramApiResource | unknown,
    confirmed?: {
        diagram: Diagram;
        userId: string;
    }
): void => {
    const contentHash = readDiagramContentHashFromApi(raw);

    if (contentHash !== null) {
        initializeDiagramAutosaveFromServer(diagramId, contentHash);
    }

    const revision = readDiagramRevisionFromApi(raw);

    if (confirmed && revision !== null) {
        seedOnlineConfirmedDocument({
            diagramId,
            userId: confirmed.userId,
            diagram: confirmed.diagram,
            revision,
            contentHash,
        });
    }
};
