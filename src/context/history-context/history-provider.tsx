import React, { useEffect, useMemo } from 'react';
import { historyContext } from './history-context';
import { useChartDB } from '@/hooks/use-chartdb';
import { useRedoUndoStack } from '@/hooks/use-redo-undo-stack';
import {
    enqueueOnlineOperation,
    getBoundOnlineOperationTable,
    readOnlineOperationActor,
    requestOnlineOperationDrain,
} from '@/lib/diagram/online-operation-queue';
import { historyActionToBatch } from '@/lib/diagram/history-operation-batch';
import {
    beginOnlineEnqueue,
    finishOnlineEnqueue,
    markOnlineQueueUndurable,
} from '@/lib/diagram/diagram-write-pending';
import {
    subscribeHistoryOperationSettlement,
    trackHistoryOperation,
} from '@/lib/diagram/history-operation-settlement';
import { getClientId } from '@/lib/realtime/client-id';
import { runWithoutOutboundReplay } from '@/lib/realtime/diagram-sync-state';
import {
    isSavedFilterMutationError,
    SavedFilterMutationError,
} from '@/lib/domain/diagram-saved-filter';
import type {
    RedoUndoAction,
    RedoUndoActionHandlers,
} from './redo-undo-action';

export const HistoryProvider: React.FC<React.PropsWithChildren> = ({
    children,
}) => {
    const {
        addRedoAction,
        addUndoAction,
        undoStack,
        redoStack,
        hasRedo,
        hasUndo,
    } = useRedoUndoStack();
    const {
        addTables,
        removeTables,
        updateTable,
        updateDiagramName,
        removeField,
        addField,
        updateField,
        addRelationships,
        addDependencies,
        removeDependencies,
        updateDependency,
        updateRelationship,
        updateTablesState,
        addIndex,
        removeIndex,
        updateIndex,
        addCheckConstraint,
        removeCheckConstraint,
        updateCheckConstraint,
        removeRelationships,
        addAreas,
        removeAreas,
        updateArea,
        addCustomTypes,
        removeCustomTypes,
        updateCustomType,
        addNotes,
        removeNotes,
        updateNote,
        addTags,
        removeTags,
        updateTag,
        addTagAssignments,
        removeTagAssignments,
        createTagAndAssign,
        addSavedFilters,
        updateSavedFilter,
        removeSavedFilters,
        replaceDiagram,
    } = useChartDB();

    const redoActionHandlers = useMemo(
        (): RedoUndoActionHandlers => ({
            updateDiagramName: ({ redoData: { name } }) => {
                return updateDiagramName(name, { updateHistory: false });
            },
            addTables: ({ redoData: { tables } }) => {
                return addTables(tables, { updateHistory: false });
            },
            removeTables: ({ redoData: { tableIds } }) => {
                return removeTables(tableIds, { updateHistory: false });
            },
            updateTable: ({ redoData: { tableId, table } }) => {
                return updateTable(tableId, table, { updateHistory: false });
            },
            updateTablesState: ({ redoData: { tables } }) => {
                return updateTablesState(() => tables, {
                    updateHistory: false,
                    forceOverride: true,
                });
            },
            addField: ({ redoData: { tableId, field } }) => {
                return addField(tableId, field, { updateHistory: false });
            },
            removeField: ({ redoData: { tableId, fieldId } }) => {
                return removeField(tableId, fieldId, { updateHistory: false });
            },
            updateField: ({ redoData: { tableId, fieldId, field } }) => {
                return updateField(tableId, fieldId, field, {
                    updateHistory: false,
                });
            },
            addRelationships: ({ redoData: { relationships } }) => {
                return addRelationships(relationships, {
                    updateHistory: false,
                });
            },
            updateRelationship: ({
                redoData: { relationshipId, relationship },
            }) => {
                return updateRelationship(relationshipId, relationship, {
                    updateHistory: false,
                });
            },
            removeRelationships: ({ redoData: { relationshipsIds } }) => {
                return removeRelationships(relationshipsIds, {
                    updateHistory: false,
                });
            },
            addDependencies: ({ redoData: { dependencies } }) => {
                return addDependencies(dependencies, { updateHistory: false });
            },
            removeDependencies: ({ redoData: { dependenciesIds } }) => {
                return removeDependencies(dependenciesIds, {
                    updateHistory: false,
                });
            },
            updateDependency: ({ redoData: { dependencyId, dependency } }) => {
                return updateDependency(dependencyId, dependency, {
                    updateHistory: false,
                });
            },
            addIndex: ({ redoData: { tableId, index } }) => {
                return addIndex(tableId, index, { updateHistory: false });
            },
            removeIndex: ({ redoData: { tableId, indexId } }) => {
                return removeIndex(tableId, indexId, { updateHistory: false });
            },
            updateIndex: ({ redoData: { tableId, indexId, index } }) => {
                return updateIndex(tableId, indexId, index, {
                    updateHistory: false,
                });
            },
            addCheckConstraint: ({ redoData: { tableId, constraint } }) => {
                return addCheckConstraint(tableId, constraint, {
                    updateHistory: false,
                });
            },
            removeCheckConstraint: ({
                redoData: { tableId, constraintId },
            }) => {
                return removeCheckConstraint(tableId, constraintId, {
                    updateHistory: false,
                });
            },
            updateCheckConstraint: ({
                redoData: { tableId, constraintId, constraint },
            }) => {
                return updateCheckConstraint(
                    tableId,
                    constraintId,
                    constraint,
                    {
                        updateHistory: false,
                    }
                );
            },
            addAreas: ({ redoData: { areas } }) => {
                return addAreas(areas, { updateHistory: false });
            },
            removeAreas: ({ redoData: { areaIds } }) => {
                return removeAreas(areaIds, { updateHistory: false });
            },
            updateArea: ({ redoData: { areaId, area } }) => {
                return updateArea(areaId, area, { updateHistory: false });
            },
            addCustomTypes: ({ redoData: { customTypes } }) => {
                return addCustomTypes(customTypes, { updateHistory: false });
            },
            removeCustomTypes: ({ redoData: { customTypeIds } }) => {
                return removeCustomTypes(customTypeIds, {
                    updateHistory: false,
                });
            },
            updateCustomType: ({ redoData: { customTypeId, customType } }) => {
                return updateCustomType(customTypeId, customType, {
                    updateHistory: false,
                });
            },
            addNotes: ({ redoData: { notes } }) => {
                return addNotes(notes, { updateHistory: false });
            },
            removeNotes: ({ redoData: { noteIds } }) => {
                return removeNotes(noteIds, { updateHistory: false });
            },
            updateNote: ({ redoData: { noteId, note } }) => {
                return updateNote(noteId, note, { updateHistory: false });
            },
            addTags: async ({ redoData: { tags } }) => {
                await addTags(tags, { updateHistory: false });
            },
            updateTag: async ({ redoData: { tagId, attributes } }) => {
                await updateTag(tagId, attributes, {
                    updateHistory: false,
                });
            },
            removeTags: ({ redoData: { tagIds } }) => {
                return removeTags(tagIds, { updateHistory: false });
            },
            addTagAssignments: ({ redoData: { assignments } }) => {
                return addTagAssignments(assignments, { updateHistory: false });
            },
            createTagAndAssign: async ({ redoData }) => {
                await createTagAndAssign(redoData, { updateHistory: false });
            },
            removeTagAssignments: ({ redoData: { assignmentIds } }) => {
                return removeTagAssignments(assignmentIds, {
                    updateHistory: false,
                });
            },
            replaceDiagram: ({ redoData: { diagram } }) => {
                return replaceDiagram(diagram, {
                    updateHistory: false,
                    authoritative: false,
                });
            },
            addSavedFilters: async ({ redoData: { filters } }) => {
                const saved = await addSavedFilters(filters, {
                    updateHistory: false,
                });

                if (!saved) {
                    throw new SavedFilterMutationError('invalid');
                }
            },
            updateSavedFilter: async ({ redoData }) => {
                const result = await updateSavedFilter(
                    redoData.filter,
                    redoData.baseDefinition,
                    redoData.baseDefinitionHash,
                    { updateHistory: false }
                );

                if (result !== 'ok') {
                    throw new SavedFilterMutationError(
                        result === 'stale'
                            ? 'stale'
                            : result === 'duplicate'
                              ? 'duplicate'
                              : 'invalid'
                    );
                }
            },
            removeSavedFilters: async ({ redoData: { removals } }) => {
                const removed = await removeSavedFilters(
                    removals.map((item) => item.id),
                    { updateHistory: false, baselines: removals }
                );

                if (removed !== 'ok') {
                    throw new SavedFilterMutationError(
                        removed === 'stale' ? 'stale' : 'invalid'
                    );
                }
            },
        }),
        [
            addTables,
            removeTables,
            updateTable,
            updateDiagramName,
            removeField,
            addField,
            updateField,
            addRelationships,
            updateRelationship,
            updateTablesState,
            addIndex,
            removeIndex,
            updateIndex,
            addCheckConstraint,
            removeCheckConstraint,
            updateCheckConstraint,
            removeRelationships,
            addDependencies,
            removeDependencies,
            updateDependency,
            addAreas,
            removeAreas,
            updateArea,
            addCustomTypes,
            removeCustomTypes,
            updateCustomType,
            addNotes,
            removeNotes,
            updateNote,
            addTags,
            removeTags,
            updateTag,
            addTagAssignments,
            removeTagAssignments,
            createTagAndAssign,
            addSavedFilters,
            updateSavedFilter,
            removeSavedFilters,
            replaceDiagram,
        ]
    );

    const undoActionHandlers = useMemo(
        (): RedoUndoActionHandlers => ({
            updateDiagramName: ({ undoData: { name } }) => {
                return updateDiagramName(name, { updateHistory: false });
            },
            addTables: ({ undoData: { tableIds } }) => {
                return removeTables(tableIds, { updateHistory: false });
            },
            removeTables: async ({
                undoData: {
                    tables,
                    relationships,
                    dependencies,
                    tagAssignments,
                },
            }) => {
                await Promise.all([
                    addTables(tables, { updateHistory: false }),
                    addRelationships(relationships, { updateHistory: false }),
                    addDependencies(dependencies, { updateHistory: false }),
                ]);

                if (tagAssignments.length > 0) {
                    await addTagAssignments(tagAssignments, {
                        updateHistory: false,
                    });
                }
            },
            updateTable: ({ undoData: { tableId, table } }) => {
                return updateTable(tableId, table, { updateHistory: false });
            },
            addField: ({ undoData: { fieldId, tableId } }) => {
                return removeField(tableId, fieldId, { updateHistory: false });
            },
            removeField: async ({
                undoData: { tableId, field, relationships, tagAssignments },
            }) => {
                await addField(tableId, field, { updateHistory: false });

                if (relationships.length > 0) {
                    await addRelationships(relationships, {
                        updateHistory: false,
                    });
                }

                if (tagAssignments.length > 0) {
                    await addTagAssignments(tagAssignments, {
                        updateHistory: false,
                    });
                }
            },
            updateField: ({ undoData: { tableId, fieldId, field } }) => {
                return updateField(tableId, fieldId, field, {
                    updateHistory: false,
                });
            },
            addRelationships: ({ undoData: { relationshipIds } }) => {
                return removeRelationships(relationshipIds, {
                    updateHistory: false,
                });
            },
            removeRelationships: async ({
                undoData: { relationships, tagAssignments },
            }) => {
                await addRelationships(relationships, {
                    updateHistory: false,
                });

                if (tagAssignments.length > 0) {
                    await addTagAssignments(tagAssignments, {
                        updateHistory: false,
                    });
                }
            },
            updateRelationship: ({
                undoData: { relationshipId, relationship },
            }) => {
                return updateRelationship(relationshipId, relationship, {
                    updateHistory: false,
                });
            },
            addDependencies: ({ undoData: { dependenciesIds } }) => {
                return removeDependencies(dependenciesIds, {
                    updateHistory: false,
                });
            },
            removeDependencies: ({ undoData: { dependencies } }) => {
                return addDependencies(dependencies, {
                    updateHistory: false,
                });
            },
            updateDependency: ({ undoData: { dependencyId, dependency } }) => {
                return updateDependency(dependencyId, dependency, {
                    updateHistory: false,
                });
            },
            updateTablesState: async ({
                undoData: { tables, relationships, dependencies },
            }) => {
                await Promise.all([
                    updateTablesState(() => tables, {
                        updateHistory: false,
                        forceOverride: true,
                    }),
                    addRelationships(relationships, { updateHistory: false }),
                    addDependencies(dependencies, { updateHistory: false }),
                ]);
            },
            addIndex: ({ undoData: { tableId, indexId } }) => {
                return removeIndex(tableId, indexId, { updateHistory: false });
            },
            removeIndex: ({ undoData: { tableId, index } }) => {
                return addIndex(tableId, index, { updateHistory: false });
            },
            updateIndex: ({ undoData: { tableId, indexId, index } }) => {
                return updateIndex(tableId, indexId, index, {
                    updateHistory: false,
                });
            },
            addCheckConstraint: ({ undoData: { tableId, constraintId } }) => {
                return removeCheckConstraint(tableId, constraintId, {
                    updateHistory: false,
                });
            },
            removeCheckConstraint: ({ undoData: { tableId, constraint } }) => {
                return addCheckConstraint(tableId, constraint, {
                    updateHistory: false,
                });
            },
            updateCheckConstraint: ({
                undoData: { tableId, constraintId, constraint },
            }) => {
                return updateCheckConstraint(
                    tableId,
                    constraintId,
                    constraint,
                    {
                        updateHistory: false,
                    }
                );
            },
            addAreas: ({ undoData: { areaIds } }) => {
                return removeAreas(areaIds, { updateHistory: false });
            },
            removeAreas: ({ undoData: { areas } }) => {
                return addAreas(areas, { updateHistory: false });
            },
            updateArea: ({ undoData: { areaId, area } }) => {
                return updateArea(areaId, area, { updateHistory: false });
            },
            addCustomTypes: ({ undoData: { customTypeIds } }) => {
                return removeCustomTypes(customTypeIds, {
                    updateHistory: false,
                });
            },
            removeCustomTypes: ({ undoData: { customTypes } }) => {
                return addCustomTypes(customTypes, { updateHistory: false });
            },
            updateCustomType: ({ undoData: { customTypeId, customType } }) => {
                return updateCustomType(customTypeId, customType, {
                    updateHistory: false,
                });
            },
            addNotes: ({ undoData: { noteIds } }) => {
                return removeNotes(noteIds, { updateHistory: false });
            },
            removeNotes: ({ undoData: { notes } }) => {
                return addNotes(notes, { updateHistory: false });
            },
            updateNote: ({ undoData: { noteId, note } }) => {
                return updateNote(noteId, note, { updateHistory: false });
            },
            addTags: ({ undoData: { tagIds } }) => {
                return removeTags(tagIds, { updateHistory: false });
            },
            updateTag: async ({ undoData: { tagId, attributes } }) => {
                await updateTag(tagId, attributes, { updateHistory: false });
            },
            removeTags: async ({ undoData: { tags, assignments } }) => {
                const restored = await addTags(tags, { updateHistory: false });

                if (!restored) {
                    return;
                }

                if (assignments.length > 0) {
                    await addTagAssignments(assignments, {
                        updateHistory: false,
                    });
                }
            },
            addTagAssignments: ({ undoData: { assignmentIds } }) => {
                return removeTagAssignments(assignmentIds, {
                    updateHistory: false,
                });
            },
            createTagAndAssign: ({ undoData: { tagId } }) => {
                return removeTags([tagId], { updateHistory: false });
            },
            removeTagAssignments: ({ undoData: { assignments } }) => {
                return addTagAssignments(assignments, { updateHistory: false });
            },
            replaceDiagram: ({ undoData: { diagram } }) => {
                return replaceDiagram(diagram, {
                    updateHistory: false,
                    authoritative: false,
                });
            },
            addSavedFilters: async ({ undoData: { removals } }) => {
                const removed = await removeSavedFilters(
                    removals.map((item) => item.id),
                    { updateHistory: false, baselines: removals }
                );

                if (removed !== 'ok') {
                    throw new SavedFilterMutationError(
                        removed === 'stale' ? 'stale' : 'invalid'
                    );
                }
            },
            updateSavedFilter: async ({ undoData }) => {
                const result = await updateSavedFilter(
                    undoData.filter,
                    undoData.baseDefinition,
                    undoData.baseDefinitionHash,
                    { updateHistory: false }
                );

                if (result !== 'ok') {
                    throw new SavedFilterMutationError(
                        result === 'stale'
                            ? 'stale'
                            : result === 'duplicate'
                              ? 'duplicate'
                              : 'invalid'
                    );
                }
            },
            removeSavedFilters: async ({ undoData: { filters } }) => {
                const restored = await addSavedFilters(filters, {
                    updateHistory: false,
                });

                if (!restored) {
                    throw new SavedFilterMutationError('invalid');
                }
            },
        }),
        [
            addTables,
            removeTables,
            updateTable,
            updateDiagramName,
            removeField,
            addField,
            updateField,
            addRelationships,
            updateRelationship,
            updateTablesState,
            addIndex,
            removeIndex,
            updateIndex,
            addCheckConstraint,
            removeCheckConstraint,
            updateCheckConstraint,
            removeRelationships,
            addDependencies,
            removeDependencies,
            updateDependency,
            addAreas,
            removeAreas,
            updateArea,
            addCustomTypes,
            removeCustomTypes,
            updateCustomType,
            addNotes,
            removeNotes,
            updateNote,
            addTags,
            removeTags,
            updateTag,
            addTagAssignments,
            removeTagAssignments,
            addSavedFilters,
            updateSavedFilter,
            removeSavedFilters,
            replaceDiagram,
        ]
    );

    const enqueueHistoryOperation = async (
        direction: 'undo' | 'redo',
        entry: RedoUndoAction
    ): Promise<void> => {
        const actor = readOnlineOperationActor();
        const table = getBoundOnlineOperationTable();
        const batch = historyActionToBatch(direction, entry);

        if (!actor || !table || batch.length === 0) {
            if (actor && !table && batch.length > 0) {
                markOnlineQueueUndurable();
            }

            return;
        }

        beginOnlineEnqueue();
        let record;

        try {
            record = await enqueueOnlineOperation(table, {
                diagramId: actor.diagramId,
                userId: actor.userId,
                ownerId: getClientId(),
                coalesceKey: null,
                actions: batch.map((item) => ({
                    action: item.action,
                    data: item.data,
                })),
                now: Date.now(),
            });
        } catch (error: unknown) {
            finishOnlineEnqueue(false);
            throw error;
        }

        finishOnlineEnqueue(true);
        trackHistoryOperation(record.clientOperationId, {
            direction,
            action: entry,
        });
        await requestOnlineOperationDrain(actor.diagramId);
    };

    useEffect(() => {
        return subscribeHistoryOperationSettlement((settlement, result) => {
            if (result !== 'rejected') {
                return;
            }

            const stack =
                settlement.direction === 'undo' ? redoStack : undoStack;
            const index = stack.findIndex((item) => item === settlement.action);

            if (index >= 0) {
                stack.splice(index, 1);
            }

            if (settlement.direction === 'undo') {
                addUndoAction(settlement.action);
            } else {
                addRedoAction(settlement.action);
            }

            const handlers =
                settlement.direction === 'undo'
                    ? redoActionHandlers
                    : undoActionHandlers;
            const handler = handlers[settlement.action.action];
            void runWithoutOutboundReplay(() =>
                handler?.({
                    undoData: settlement.action.undoData,
                    redoData: settlement.action.redoData,
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                } as any)
            );
        });
    }, [
        addRedoAction,
        addUndoAction,
        redoActionHandlers,
        redoStack,
        undoActionHandlers,
        undoStack,
    ]);

    const undo = async () => {
        const action = undoStack[undoStack.length - 1];
        if (!action) {
            return;
        }

        const handler = undoActionHandlers[action.action];

        try {
            await runWithoutOutboundReplay(() =>
                handler?.({
                    undoData: action.undoData,
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                } as any)
            );
        } catch (error: unknown) {
            if (isSavedFilterMutationError(error)) {
                return;
            }

            throw error;
        }

        undoStack.pop();
        addRedoAction(action);
        await enqueueHistoryOperation('undo', action);
    };

    const redo = async () => {
        const action = redoStack[redoStack.length - 1];
        if (!action) {
            return;
        }

        const handler = redoActionHandlers[action.action];

        try {
            await runWithoutOutboundReplay(() =>
                handler?.({
                    redoData: action.redoData,
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                } as any)
            );
        } catch (error: unknown) {
            if (isSavedFilterMutationError(error)) {
                return;
            }

            throw error;
        }

        redoStack.pop();
        addUndoAction(action);
        await enqueueHistoryOperation('redo', action);
    };

    return (
        <historyContext.Provider value={{ undo, redo, hasRedo, hasUndo }}>
            {children}
        </historyContext.Provider>
    );
};
