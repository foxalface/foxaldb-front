import React, { useCallback, useMemo, useRef, useState } from 'react';
import type { DBTable } from '@/lib/domain/db-table';
import { deepCopy, generateId } from '@/lib/utils';
import { defaultTableColor, randomColor, viewColor } from '@/lib/colors';
import type { ChartDBContext, ChartDBEvent } from './chartdb-context';
import { chartDBContext } from './chartdb-context';
import { DatabaseType } from '@/lib/domain/database-type';
import type { DBField } from '@/lib/domain/db-field';
import {
    getTableIndexesWithPrimaryKey,
    type DBIndex,
} from '@/lib/domain/db-index';
import type { DBCheckConstraint } from '@/lib/domain/db-check-constraint';
import type { DBRelationship } from '@/lib/domain/db-relationship';
import { useStorage } from '@/hooks/use-storage';
import { useDiagramLocation } from '@/hooks/use-diagram-location';
import { isOnlineDiagramLocation } from '@/lib/diagram/diagram-location';
import { withDiagramLocationPersistence } from '@/lib/diagram/diagram-persistence-gate';
import { trackDiagramWrite } from '@/lib/diagram/diagram-write-pending';
import { useRedoUndoStack } from '@/hooks/use-redo-undo-stack';
import type { Diagram } from '@/lib/domain/diagram';
import type { DatabaseEdition } from '@/lib/domain/database-edition';
import type { DBSchema } from '@/lib/domain/db-schema';
import {
    databasesWithSchemas,
    schemaNameToSchemaId,
} from '@/lib/domain/db-schema';
import { defaultSchemas } from '@/lib/data/default-schemas';
import { useEventEmitter } from 'ahooks';
import type { DBDependency } from '@/lib/domain/db-dependency';
import type { Area } from '@/lib/domain/area';
import type { Note } from '@/lib/domain/note';
import {
    assignmentTargetsRemovedEntity,
    canonicalizeTagAssignments,
    tagAssignmentTargetExists,
    type DiagramTag,
    type DiagramTagAssignment,
} from '@/lib/domain/diagram-tag';
import { prepareNewTags, validateTagName } from '@/lib/domain/tag-name';
import {
    canonicalSavedFilterDefinition,
    parseSavedFilter,
    savedFilterDefinitionBaseline,
    savedFilterDefinitionHash,
    savedFilterRemovalData,
    validateSavedFilterName,
    type DiagramSavedFilter,
    type SavedFilterDefinitionBaseline,
} from '@/lib/domain/diagram-saved-filter';
import { storageInitialValue } from '../storage-context/storage-context';
import { useDiff } from '../diff-context/use-diff';
import { buildRemoveTablesOperationData } from '@/lib/realtime/remove-tables-operation';
import type { DiffCalculatedEvent } from '../diff-context/diff-context';
import {
    DBCustomTypeKind,
    type DBCustomType,
} from '@/lib/domain/db-custom-type';
import { getDefaultPrimaryKeyType } from '@/lib/data/data-types/data-types';
import { isRemoteSyncActive } from '@/lib/realtime/diagram-sync-state';
import {
    acceptAuthoritativeDiagram,
    cancelPendingDiagramAutosave,
} from '@/lib/diagram-autosave/diagram-autosave-controller';

export interface ChartDBProviderProps {
    diagram?: Diagram;
    readonly?: boolean;
}

export const ChartDBProvider: React.FC<
    React.PropsWithChildren<ChartDBProviderProps>
> = ({ children, diagram, readonly: readonlyProp }) => {
    const { hasDiff } = useDiff();
    const storageDB = useStorage();
    const { location } = useDiagramLocation();
    const locationRef = useRef(location);
    locationRef.current = location;
    const events = useEventEmitter<ChartDBEvent>();
    const { addUndoAction, resetRedoStack, resetUndoStack } =
        useRedoUndoStack();

    const [diagramId, setDiagramId] = useState('');
    const [diagramName, setDiagramName] = useState('');
    const [diagramCreatedAt, setDiagramCreatedAt] = useState<Date>(new Date());
    const [diagramUpdatedAt, setDiagramUpdatedAt] = useState<Date>(new Date());
    const [databaseType, setDatabaseType] = useState<DatabaseType>(
        DatabaseType.GENERIC
    );
    const [databaseEdition, setDatabaseEdition] = useState<
        DatabaseEdition | undefined
    >();
    const [tables, setTables] = useState<DBTable[]>(diagram?.tables ?? []);
    const [relationships, setRelationships] = useState<DBRelationship[]>(
        diagram?.relationships ?? []
    );
    const [dependencies, setDependencies] = useState<DBDependency[]>(
        diagram?.dependencies ?? []
    );
    const [areas, setAreas] = useState<Area[]>(diagram?.areas ?? []);
    const [customTypes, setCustomTypes] = useState<DBCustomType[]>(
        diagram?.customTypes ?? []
    );
    const [notes, setNotes] = useState<Note[]>(diagram?.notes ?? []);
    const [tags, setTags] = useState<DiagramTag[]>(diagram?.tags ?? []);
    const [tagAssignments, setTagAssignments] = useState<
        DiagramTagAssignment[]
    >(diagram?.tagAssignments ?? []);
    const [savedFilters, setSavedFilters] = useState<DiagramSavedFilter[]>(
        diagram?.savedFilters ?? []
    );
    const tagsRef = useRef(tags);
    tagsRef.current = tags;
    const tagAssignmentsRef = useRef(tagAssignments);
    tagAssignmentsRef.current = tagAssignments;
    const savedFiltersRef = useRef(savedFilters);
    savedFiltersRef.current = savedFilters;
    const tablesRef = useRef(tables);
    tablesRef.current = tables;
    const relationshipsRef = useRef(relationships);
    relationshipsRef.current = relationships;
    const diagramIdRef = useRef(diagramId);
    diagramIdRef.current = diagramId;

    const { events: diffEvents } = useDiff();

    const [highlightedCustomTypeId, setHighlightedCustomTypeId] =
        useState<string>();

    const diffCalculatedHandler = useCallback((event: DiffCalculatedEvent) => {
        const { tablesToAdd, fieldsToAdd, relationshipsToAdd, areasToAdd } =
            event.data;
        setTables((tables) =>
            [...tables, ...(tablesToAdd ?? [])].map((table) => {
                const fields = fieldsToAdd.get(table.id);
                return fields
                    ? { ...table, fields: [...table.fields, ...fields] }
                    : table;
            })
        );
        setRelationships((relationships) => [
            ...relationships,
            ...(relationshipsToAdd ?? []),
        ]);
        setAreas((areas) => [...areas, ...(areasToAdd ?? [])]);
    }, []);

    diffEvents.useSubscription(diffCalculatedHandler);

    const defaultSchemaName = useMemo(
        () => defaultSchemas[databaseType],
        [databaseType]
    );

    const readonly = useMemo(
        () => readonlyProp ?? hasDiff ?? false,
        [readonlyProp, hasDiff]
    );

    const schemas = useMemo(
        () =>
            databasesWithSchemas.includes(databaseType)
                ? [
                      ...new Set(
                          tables
                              .map((table) => table.schema)
                              .filter((schema) => !!schema) as string[]
                      ),
                  ]
                      .sort((a, b) => {
                          if (a === defaultSchemaName) return -1;
                          if (b === defaultSchemaName) return 1;
                          return a.localeCompare(b);
                      })
                      .map(
                          (schema): DBSchema => ({
                              id: schemaNameToSchemaId(schema),
                              name: schema,
                              tableCount: tables.filter(
                                  (table) => table.schema === schema
                              ).length,
                          })
                      )
                : [],
        [tables, defaultSchemaName, databaseType]
    );

    const db = useMemo(
        () =>
            readonly
                ? storageInitialValue
                : withDiagramLocationPersistence(
                      storageDB,
                      () => locationRef.current,
                      () => tablesRef.current,
                      () => diagramIdRef.current
                  ),
        [storageDB, readonly]
    );

    const tableWriteTailRef = useRef(new Map<string, Promise<void>>());

    const enqueueTableTask = useCallback(
        (tableId: string, task: () => Promise<unknown>): Promise<void> => {
            const tails = tableWriteTailRef.current;
            const previous = tails.get(tableId) ?? Promise.resolve();
            const run = previous.then(
                () => trackDiagramWrite(task),
                () => trackDiagramWrite(task)
            );
            tails.set(
                tableId,
                run.then(
                    () => undefined,
                    () => undefined
                )
            );

            return run.then(() => undefined);
        },
        []
    );

    const persistLatestTable = useCallback(
        (tableId: string): Promise<void> =>
            enqueueTableTask(tableId, async () => {
                const latest = tablesRef.current.find(
                    (table) => table.id === tableId
                );

                if (!latest) {
                    return;
                }

                await db.updateTable({
                    id: tableId,
                    attributes: latest,
                });
            }),
        [db, enqueueTableTask]
    );

    const currentDiagram: Diagram = useMemo(
        () => ({
            id: diagramId,
            name: diagramName,
            createdAt: diagramCreatedAt,
            updatedAt: diagramUpdatedAt,
            databaseType,
            databaseEdition,
            tables,
            relationships,
            dependencies,
            areas,
            customTypes,
            notes,
            tags,
            tagAssignments,
            savedFilters,
        }),
        [
            diagramId,
            diagramName,
            databaseType,
            databaseEdition,
            tables,
            relationships,
            dependencies,
            areas,
            customTypes,
            notes,
            tags,
            tagAssignments,
            savedFilters,
            diagramCreatedAt,
            diagramUpdatedAt,
        ]
    );

    const clearDiagramData: ChartDBContext['clearDiagramData'] =
        useCallback(async () => {
            const updatedAt = new Date();
            const removedSavedFilters = savedFiltersRef.current;
            setTables([]);
            setRelationships([]);
            setDependencies([]);
            setAreas([]);
            setCustomTypes([]);
            setNotes([]);
            setTags([]);
            setTagAssignments([]);
            setSavedFilters([]);
            setDiagramUpdatedAt(updatedAt);

            resetRedoStack();
            resetUndoStack();

            if (!readonly && removedSavedFilters.length > 0) {
                events.emit({
                    action: 'remove_saved_filters',
                    data: savedFilterRemovalData(
                        await Promise.all(
                            removedSavedFilters.map((filter) =>
                                savedFilterDefinitionBaseline(filter)
                            )
                        )
                    ),
                });
            }

            await Promise.all([
                db.updateDiagram({
                    id: diagramId,
                    attributes: { updatedAt, savedFilters: [] },
                }),
                db.deleteDiagramTables(diagramId),
                db.deleteDiagramRelationships(diagramId),
                db.deleteDiagramDependencies(diagramId),
                db.deleteDiagramAreas(diagramId),
                db.deleteDiagramCustomTypes(diagramId),
                db.deleteDiagramNotes(diagramId),
                db.deleteDiagramTags(diagramId),
                db.deleteDiagramTagAssignments(diagramId),
            ]);
        }, [db, diagramId, events, readonly, resetRedoStack, resetUndoStack]);

    const deleteDiagram: ChartDBContext['deleteDiagram'] =
        useCallback(async () => {
            setDiagramId('');
            setDiagramName('');
            setDatabaseType(DatabaseType.GENERIC);
            setDatabaseEdition(undefined);
            setTables([]);
            setRelationships([]);
            setDependencies([]);
            setAreas([]);
            setCustomTypes([]);
            setNotes([]);
            setTags([]);
            setTagAssignments([]);
            setSavedFilters([]);
            resetRedoStack();
            resetUndoStack();

            await Promise.all([
                db.deleteDiagramTables(diagramId),
                db.deleteDiagramRelationships(diagramId),
                db.deleteDiagram(diagramId),
                db.deleteDiagramDependencies(diagramId),
                db.deleteDiagramAreas(diagramId),
                db.deleteDiagramCustomTypes(diagramId),
                db.deleteDiagramNotes(diagramId),
                db.deleteDiagramTags(diagramId),
                db.deleteDiagramTagAssignments(diagramId),
            ]);
        }, [db, diagramId, resetRedoStack, resetUndoStack]);

    const updateDiagramUpdatedAt: ChartDBContext['updateDiagramUpdatedAt'] =
        useCallback(async () => {
            const updatedAt = new Date();
            setDiagramUpdatedAt(updatedAt);
            await db.updateDiagram({
                id: diagramId,
                attributes: { updatedAt },
            });
        }, [db, diagramId, setDiagramUpdatedAt]);

    const updateDatabaseType: ChartDBContext['updateDatabaseType'] =
        useCallback(
            async (databaseType) => {
                setDatabaseType(databaseType);
                await db.updateDiagram({
                    id: diagramId,
                    attributes: {
                        databaseType,
                    },
                });
                events.emit({
                    action: 'apply_operation_batch',
                    data: {
                        coalesceKey: null,
                        actions: [
                            {
                                action: 'update_database',
                                data: { databaseType },
                            },
                        ],
                    },
                });
            },
            [db, diagramId, setDatabaseType, events]
        );

    const updateDatabaseEdition: ChartDBContext['updateDatabaseEdition'] =
        useCallback(
            async (databaseEdition) => {
                setDatabaseEdition(databaseEdition);
                await db.updateDiagram({
                    id: diagramId,
                    attributes: {
                        databaseEdition,
                    },
                });
                events.emit({
                    action: 'apply_operation_batch',
                    data: {
                        coalesceKey: null,
                        actions: [
                            {
                                action: 'update_database',
                                data: {
                                    databaseType,
                                    databaseEdition,
                                },
                            },
                        ],
                    },
                });
            },
            [db, diagramId, databaseType, setDatabaseEdition, events]
        );

    const updateDiagramId: ChartDBContext['updateDiagramId'] = useCallback(
        async (id) => {
            const prevId = diagramId;
            setDiagramId(id);
            await db.updateDiagram({ id: prevId, attributes: { id } });
        },
        [db, diagramId, setDiagramId]
    );

    const updateDiagramName: ChartDBContext['updateDiagramName'] = useCallback(
        async (name, options = { updateHistory: true }) => {
            const prevName = diagramName;
            setDiagramName(name);
            const updatedAt = new Date();
            setDiagramUpdatedAt(updatedAt);
            await db.updateDiagram({
                id: diagramId,
                attributes: { name, updatedAt },
            });

            if (!isRemoteSyncActive()) {
                events.emit({
                    action: 'update_diagram_name',
                    data: { name },
                });
            }

            if (options.updateHistory) {
                addUndoAction({
                    action: 'updateDiagramName',
                    redoData: { name },
                    undoData: { name: prevName },
                });
                resetRedoStack();
            }
        },
        [
            db,
            diagramId,
            setDiagramName,
            addUndoAction,
            diagramName,
            resetRedoStack,
            events,
        ]
    );

    const addTables: ChartDBContext['addTables'] = useCallback(
        async (tablesToAdd: DBTable[], options = { updateHistory: true }) => {
            setTables((currentTables) => [...currentTables, ...tablesToAdd]);
            const updatedAt = new Date();
            setDiagramUpdatedAt(updatedAt);
            await Promise.all([
                db.updateDiagram({ id: diagramId, attributes: { updatedAt } }),
                ...tablesToAdd.map((table) =>
                    db.addTable({ diagramId, table })
                ),
            ]);

            events.emit({
                action: 'add_tables',
                data: { tables: tablesToAdd },
            });

            if (options.updateHistory) {
                addUndoAction({
                    action: 'addTables',
                    redoData: { tables: tablesToAdd },
                    undoData: { tableIds: tablesToAdd.map((t) => t.id) },
                });
                resetRedoStack();
            }
        },
        [db, diagramId, setTables, addUndoAction, resetRedoStack, events]
    );

    const addTable: ChartDBContext['addTable'] = useCallback(
        async (table: DBTable, options = { updateHistory: true }) => {
            return addTables([table], options);
        },
        [addTables]
    );

    const createTable: ChartDBContext['createTable'] = useCallback(
        async (attributes) => {
            const isView = attributes?.isView ?? false;
            const count = isView
                ? tables.filter((t) => t.isView).length + 1
                : tables.filter((t) => !t.isView).length + 1;
            const table: DBTable = {
                id: generateId(),
                name: isView ? `view_${count}` : `table_${count}`,
                x: 0,
                y: 0,
                fields: [
                    {
                        id: generateId(),
                        name: 'id',
                        type: getDefaultPrimaryKeyType(databaseType),
                        unique: true,
                        nullable: false,
                        primaryKey: true,
                        createdAt: Date.now(),
                    },
                ],
                indexes: [],
                color: attributes?.isView ? viewColor : defaultTableColor,
                createdAt: Date.now(),
                isView: false,
                order: tables.length,
                ...attributes,
                schema: attributes?.schema ?? defaultSchemas[databaseType],
            };

            table.indexes = getTableIndexesWithPrimaryKey({
                table,
            });

            await addTable(table);

            return table;
        },
        [addTable, tables, databaseType]
    );

    const getTable: ChartDBContext['getTable'] = useCallback(
        (id: string) =>
            tablesRef.current.find((table) => table.id === id) ?? null,
        []
    );

    const removeTables: ChartDBContext['removeTables'] = useCallback(
        async (ids, options = { updateHistory: true }) => {
            const tables = ids.map((id) => getTable(id)).filter((t) => !!t);
            const relationshipsToRemove = relationships.filter(
                (relationship) =>
                    ids.includes(relationship.sourceTableId) ||
                    ids.includes(relationship.targetTableId)
            );

            const dependenciesToRemove = dependencies.filter(
                (dependency) =>
                    ids.includes(dependency.tableId) ||
                    ids.includes(dependency.dependentTableId)
            );

            setRelationships((relationships) =>
                relationships.filter(
                    (relationship) =>
                        !relationshipsToRemove.some(
                            (r) => r.id === relationship.id
                        )
                )
            );

            setDependencies((dependencies) =>
                dependencies.filter(
                    (dependency) =>
                        !dependenciesToRemove.some(
                            (d) => d.id === dependency.id
                        )
                )
            );

            setTables((tables) =>
                tables.filter((table) => !ids.includes(table.id))
            );

            const removedTagAssignments = tagAssignmentsRef.current.filter(
                (assignment) =>
                    assignmentTargetsRemovedEntity(assignment, {
                        tableIds: new Set(ids),
                        fieldIds: new Set(
                            tables.flatMap((table) =>
                                table.fields.map((field) => field.id)
                            )
                        ),
                        relationshipIds: new Set(
                            relationshipsToRemove.map(
                                (relationship) => relationship.id
                            )
                        ),
                    })
            );
            const removedAssignmentIds = new Set(
                removedTagAssignments.map((assignment) => assignment.id)
            );

            if (removedAssignmentIds.size > 0) {
                setTagAssignments((current) =>
                    current.filter(
                        (assignment) => !removedAssignmentIds.has(assignment.id)
                    )
                );
            }

            events.emit({
                action: 'remove_tables',
                data: buildRemoveTablesOperationData(
                    ids,
                    tables,
                    relationshipsToRemove
                ),
            });

            const updatedAt = new Date();
            setDiagramUpdatedAt(updatedAt);
            await Promise.all([
                db.updateDiagram({ id: diagramId, attributes: { updatedAt } }),
                ...relationshipsToRemove.map((relationship) =>
                    db.deleteRelationship({ diagramId, id: relationship.id })
                ),
                ...dependenciesToRemove.map((dependency) =>
                    db.deleteDependency({ diagramId, id: dependency.id })
                ),
                ...ids.map((id) => db.deleteTable({ diagramId, id })),
                ...removedTagAssignments.map((assignment) =>
                    db.deleteTagAssignment({
                        diagramId,
                        id: assignment.id,
                    })
                ),
            ]);

            if (tables.length > 0 && options.updateHistory) {
                addUndoAction({
                    action: 'removeTables',
                    redoData: {
                        tableIds: ids,
                    },
                    undoData: {
                        tables,
                        relationships: relationshipsToRemove,
                        dependencies: dependenciesToRemove,
                        tagAssignments: removedTagAssignments,
                    },
                });
                resetRedoStack();
            }
        },
        [
            db,
            diagramId,
            setTables,
            addUndoAction,
            resetRedoStack,
            getTable,
            relationships,
            events,
            dependencies,
            setTagAssignments,
        ]
    );

    const removeTable: ChartDBContext['removeTable'] = useCallback(
        async (id: string, options = { updateHistory: true }) => {
            return removeTables([id], options);
        },
        [removeTables]
    );

    const updateTable: ChartDBContext['updateTable'] = useCallback(
        async (
            id: string,
            table: Partial<DBTable>,
            options = { updateHistory: true }
        ) => {
            const prevTable = getTable(id);
            tablesRef.current = tablesRef.current.map((item) =>
                item.id === id ? { ...item, ...table } : item
            );
            setTables(tablesRef.current);

            events.emit({
                action: 'update_table',
                data: { id, table },
            });

            const updatedAt = new Date();
            setDiagramUpdatedAt(updatedAt);
            await Promise.all([
                db.updateDiagram({ id: diagramId, attributes: { updatedAt } }),
                enqueueTableTask(id, () =>
                    db.updateTable({ id, attributes: table })
                ),
            ]);

            if (!!prevTable && options.updateHistory) {
                addUndoAction({
                    action: 'updateTable',
                    redoData: { tableId: id, table },
                    undoData: { tableId: id, table: prevTable },
                });
                resetRedoStack();
            }
        },
        [
            db,
            setTables,
            addUndoAction,
            resetRedoStack,
            getTable,
            diagramId,
            events,
            enqueueTableTask,
        ]
    );

    const updateTablesState: ChartDBContext['updateTablesState'] = useCallback(
        async (
            updateFn: (tables: DBTable[]) => PartialExcept<DBTable, 'id'>[],
            options = { updateHistory: true, forceOverride: false }
        ) => {
            const updateTables = (prevTables: DBTable[]) => {
                const updatedTables = updateFn(prevTables);
                if (options.forceOverride) {
                    return updatedTables as DBTable[];
                }

                return prevTables
                    .map((prevTable) => {
                        const updatedTable = updatedTables.find(
                            (t) => t.id === prevTable.id
                        );
                        return updatedTable
                            ? { ...prevTable, ...updatedTable }
                            : prevTable;
                    })
                    .filter((prevTable) =>
                        updatedTables.some((t) => t.id === prevTable.id)
                    );
            };

            const prevTables = deepCopy(tablesRef.current);
            const updatedTables = updateTables(tablesRef.current);
            tablesRef.current = updatedTables;

            const tablesToDelete = prevTables.filter(
                (table) => !updatedTables.some((t) => t.id === table.id)
            );

            const relationshipsToRemove = relationships.filter((relationship) =>
                tablesToDelete.some(
                    (table) =>
                        table.id === relationship.sourceTableId ||
                        table.id === relationship.targetTableId
                )
            );

            const dependenciesToRemove = dependencies.filter((dependency) =>
                tablesToDelete.some(
                    (table) =>
                        table.id === dependency.tableId ||
                        table.id === dependency.dependentTableId
                )
            );

            setRelationships((relationships) =>
                relationships.filter(
                    (relationship) =>
                        !relationshipsToRemove.some(
                            (r) => r.id === relationship.id
                        )
                )
            );

            setDependencies((dependencies) =>
                dependencies.filter(
                    (dependency) =>
                        !dependenciesToRemove.some(
                            (d) => d.id === dependency.id
                        )
                )
            );

            setTables(updatedTables);

            const tableIdsToRemove = tablesToDelete.map((table) => table.id);
            if (tableIdsToRemove.length > 0) {
                events.emit({
                    action: 'remove_tables',
                    data: buildRemoveTablesOperationData(
                        tableIdsToRemove,
                        tablesToDelete,
                        relationshipsToRemove
                    ),
                });
            }

            const promises = [];
            for (const updatedTable of updatedTables) {
                promises.push(
                    enqueueTableTask(updatedTable.id, async () => {
                        const latest =
                            tablesRef.current.find(
                                (table) => table.id === updatedTable.id
                            ) ?? updatedTable;

                        await db.putTable({
                            diagramId,
                            table: latest,
                        });
                    })
                );
            }

            for (const table of tablesToDelete) {
                promises.push(db.deleteTable({ diagramId, id: table.id }));
            }

            for (const relationship of relationshipsToRemove) {
                promises.push(
                    db.deleteRelationship({ diagramId, id: relationship.id })
                );
            }

            for (const dependency of dependenciesToRemove) {
                promises.push(
                    db.deleteDependency({ diagramId, id: dependency.id })
                );
            }

            const updatedAt = new Date();
            setDiagramUpdatedAt(updatedAt);
            promises.push(
                db.updateDiagram({ id: diagramId, attributes: { updatedAt } })
            );

            await Promise.all(promises);

            if (options.updateHistory) {
                addUndoAction({
                    action: 'updateTablesState',
                    redoData: { tables: updatedTables },
                    undoData: {
                        tables: prevTables,
                        relationships: relationshipsToRemove,
                        dependencies: dependenciesToRemove,
                    },
                });
                resetRedoStack();
            }
        },
        [
            db,
            setTables,
            diagramId,
            addUndoAction,
            resetRedoStack,
            relationships,
            events,
            dependencies,
            enqueueTableTask,
        ]
    );

    const getField: ChartDBContext['getField'] = useCallback(
        (tableId: string, fieldId: string) => {
            const table = getTable(tableId);
            return table?.fields.find((f) => f.id === fieldId) ?? null;
        },
        [getTable]
    );

    const updateField: ChartDBContext['updateField'] = useCallback(
        async (
            tableId: string,
            fieldId: string,
            field: Partial<DBField>,
            options = { updateHistory: true }
        ) => {
            const prevField = getField(tableId, fieldId);
            const currentTable = tablesRef.current.find(
                (table) => table.id === tableId
            );

            if (
                !currentTable ||
                !currentTable.fields.some((item) => item.id === fieldId)
            ) {
                return;
            }

            const updateTableFn = (table: DBTable) => {
                const updatedTable: DBTable = {
                    ...table,
                    fields: table.fields.map((f) =>
                        f.id === fieldId ? { ...f, ...field } : f
                    ),
                } satisfies DBTable;

                updatedTable.indexes = getTableIndexesWithPrimaryKey({
                    table: updatedTable,
                });

                return updatedTable;
            };

            const nextTable = updateTableFn(currentTable);
            tablesRef.current = tablesRef.current.map((table) =>
                table.id === tableId ? nextTable : table
            );
            setTables(tablesRef.current);

            events.emit({
                action: 'update_field',
                data: { tableId, fieldId, field },
            });

            const updatedAt = new Date();
            setDiagramUpdatedAt(updatedAt);
            await Promise.all([
                db.updateDiagram({ id: diagramId, attributes: { updatedAt } }),
                persistLatestTable(tableId),
            ]);

            if (!!prevField && options.updateHistory) {
                addUndoAction({
                    action: 'updateField',
                    redoData: {
                        tableId,
                        fieldId,
                        field,
                    },
                    undoData: {
                        tableId,
                        fieldId,
                        field: Object.fromEntries(
                            Object.keys(field).map((key) => [
                                key,
                                prevField[key as keyof typeof prevField],
                            ])
                        ) as Partial<DBField>,
                    },
                });
                resetRedoStack();
            }
        },
        [
            db,
            diagramId,
            setTables,
            addUndoAction,
            resetRedoStack,
            getField,
            events,
            persistLatestTable,
        ]
    );

    const removeField: ChartDBContext['removeField'] = useCallback(
        async (
            tableId: string,
            fieldId: string,
            options = { updateHistory: true }
        ) => {
            const updateTableFn = (table: DBTable) => {
                const updatedTable: DBTable = {
                    ...table,
                    fields: table.fields.filter((f) => f.id !== fieldId),
                } satisfies DBTable;

                updatedTable.indexes = getTableIndexesWithPrimaryKey({
                    table: updatedTable,
                });

                return updatedTable;
            };

            const currentTable = getTable(tableId);
            const prevField = getField(tableId, fieldId);

            if (!currentTable) {
                return;
            }

            const nextTable = updateTableFn(currentTable);
            tablesRef.current = tablesRef.current.map((table) =>
                table.id === tableId ? nextTable : table
            );
            setTables(tablesRef.current);

            events.emit({
                action: 'remove_field',
                data: {
                    tableId: tableId,
                    fieldId,
                    fields: nextTable.fields,
                },
            });

            const removedRelationships = relationships.filter(
                (relationship) =>
                    relationship.sourceFieldId === fieldId ||
                    relationship.targetFieldId === fieldId
            );

            if (removedRelationships.length > 0) {
                const removedRelationshipIds = new Set(
                    removedRelationships.map((relationship) => relationship.id)
                );
                setRelationships((current) =>
                    current.filter(
                        (relationship) =>
                            !removedRelationshipIds.has(relationship.id)
                    )
                );
            }

            const removedTagAssignments = tagAssignmentsRef.current.filter(
                (assignment) =>
                    assignmentTargetsRemovedEntity(assignment, {
                        fieldIds: new Set([fieldId]),
                        relationshipIds: new Set(
                            removedRelationships.map(
                                (relationship) => relationship.id
                            )
                        ),
                    })
            );

            if (removedTagAssignments.length > 0) {
                const removedAssignmentIds = new Set(
                    removedTagAssignments.map((assignment) => assignment.id)
                );
                setTagAssignments((current) =>
                    current.filter(
                        (assignment) => !removedAssignmentIds.has(assignment.id)
                    )
                );
            }

            const updatedAt = new Date();
            setDiagramUpdatedAt(updatedAt);

            await Promise.all([
                db.updateDiagram({ id: diagramId, attributes: { updatedAt } }),
                ...removedRelationships.map((relationship) =>
                    db.deleteRelationship({
                        diagramId,
                        id: relationship.id,
                    })
                ),
                ...removedTagAssignments.map((assignment) =>
                    db.deleteTagAssignment({
                        diagramId,
                        id: assignment.id,
                    })
                ),
                persistLatestTable(tableId),
            ]);

            if (!!prevField && options.updateHistory) {
                addUndoAction({
                    action: 'removeField',
                    redoData: { tableId, fieldId },
                    undoData: {
                        tableId,
                        field: prevField,
                        relationships: removedRelationships,
                        tagAssignments: removedTagAssignments,
                    },
                });
                resetRedoStack();
            }
        },
        [
            db,
            diagramId,
            setTables,
            addUndoAction,
            resetRedoStack,
            getField,
            getTable,
            events,
            relationships,
            setRelationships,
            setTagAssignments,
            persistLatestTable,
        ]
    );

    const addField: ChartDBContext['addField'] = useCallback(
        async (
            tableId: string,
            field: DBField,
            options = { updateHistory: true }
        ) => {
            const currentTable = tablesRef.current.find(
                (table) => table.id === tableId
            );

            if (
                !currentTable ||
                currentTable.fields.some((item) => item.id === field.id)
            ) {
                return;
            }

            const nextTable: DBTable = {
                ...currentTable,
                fields: [...currentTable.fields, field],
            };
            tablesRef.current = tablesRef.current.map((table) =>
                table.id === tableId ? nextTable : table
            );
            setTables(tablesRef.current);

            events.emit({
                action: 'add_field',
                data: {
                    tableId: tableId,
                    field,
                    fields: nextTable.fields,
                },
            });

            const updatedAt = new Date();
            setDiagramUpdatedAt(updatedAt);
            await Promise.all([
                db.updateDiagram({ id: diagramId, attributes: { updatedAt } }),
                persistLatestTable(tableId),
            ]);

            if (options.updateHistory) {
                addUndoAction({
                    action: 'addField',
                    redoData: { tableId, field },
                    undoData: { tableId, fieldId: field.id },
                });
                resetRedoStack();
            }
        },
        [
            db,
            diagramId,
            setTables,
            addUndoAction,
            resetRedoStack,
            events,
            persistLatestTable,
        ]
    );

    const createField: ChartDBContext['createField'] = useCallback(
        async (tableId: string) => {
            const table = getTable(tableId);
            const field: DBField = {
                id: generateId(),
                name: `field_${(table?.fields?.length ?? 0) + 1}`,
                type: getDefaultPrimaryKeyType(databaseType),
                unique: false,
                nullable: true,
                primaryKey: false,
                createdAt: Date.now(),
            };

            await addField(tableId, field);

            return field;
        },
        [addField, getTable, databaseType]
    );

    const getIndex: ChartDBContext['getIndex'] = useCallback(
        (tableId: string, indexId: string) => {
            const table = getTable(tableId);
            return table?.indexes.find((i) => i.id === indexId) ?? null;
        },
        [getTable]
    );

    const addIndex: ChartDBContext['addIndex'] = useCallback(
        async (
            tableId: string,
            index: DBIndex,
            options = { updateHistory: true }
        ) => {
            setTables((tables) =>
                tables.map((table) =>
                    table.id === tableId
                        ? { ...table, indexes: [...table.indexes, index] }
                        : table
                )
            );

            const dbTable = await db.getTable({ diagramId, id: tableId });
            if (!dbTable) {
                return;
            }

            const updatedAt = new Date();
            setDiagramUpdatedAt(updatedAt);
            await Promise.all([
                db.updateDiagram({ id: diagramId, attributes: { updatedAt } }),
                db.updateTable({
                    id: tableId,
                    attributes: {
                        ...dbTable,
                        indexes: [...dbTable.indexes, index],
                    },
                }),
            ]);

            events.emit({
                action: 'apply_operation_batch',
                data: {
                    coalesceKey: null,
                    actions: [
                        {
                            action: 'add_index',
                            data: { tableId, index },
                        },
                    ],
                },
            });

            if (options.updateHistory) {
                addUndoAction({
                    action: 'addIndex',
                    redoData: { tableId, index },
                    undoData: { tableId, indexId: index.id },
                });
                resetRedoStack();
            }
        },
        [db, diagramId, setTables, addUndoAction, resetRedoStack, events]
    );

    const removeIndex: ChartDBContext['removeIndex'] = useCallback(
        async (
            tableId: string,
            indexId: string,
            options = { updateHistory: true }
        ) => {
            const prevIndex = getIndex(tableId, indexId);
            setTables((tables) =>
                tables.map((table) =>
                    table.id === tableId
                        ? {
                              ...table,
                              indexes: table.indexes.filter(
                                  (i) => i.id !== indexId
                              ),
                          }
                        : table
                )
            );

            const dbTable = await db.getTable({
                diagramId,
                id: tableId,
            });

            if (!dbTable) {
                return;
            }

            const updatedAt = new Date();
            setDiagramUpdatedAt(updatedAt);
            await Promise.all([
                db.updateDiagram({ id: diagramId, attributes: { updatedAt } }),
                db.updateTable({
                    id: tableId,
                    attributes: {
                        ...dbTable,
                        indexes: dbTable.indexes.filter(
                            (i) => i.id !== indexId
                        ),
                    },
                }),
            ]);

            events.emit({
                action: 'apply_operation_batch',
                data: {
                    coalesceKey: null,
                    actions: [
                        {
                            action: 'remove_index',
                            data: { tableId, indexId },
                        },
                    ],
                },
            });

            if (!!prevIndex && options.updateHistory) {
                addUndoAction({
                    action: 'removeIndex',
                    redoData: { indexId, tableId },
                    undoData: { tableId, index: prevIndex },
                });
                resetRedoStack();
            }
        },
        [
            db,
            diagramId,
            setTables,
            addUndoAction,
            resetRedoStack,
            getIndex,
            events,
        ]
    );

    const createIndex: ChartDBContext['createIndex'] = useCallback(
        async (tableId: string) => {
            const table = getTable(tableId);
            const index: DBIndex = {
                id: generateId(),
                name: `index_${(table?.indexes?.length ?? 0) + 1}`,
                fieldIds: [],
                unique: false,
                createdAt: Date.now(),
            };

            await addIndex(tableId, index);

            return index;
        },
        [addIndex, getTable]
    );

    const updateIndex: ChartDBContext['updateIndex'] = useCallback(
        async (
            tableId: string,
            indexId: string,
            index: Partial<DBIndex>,
            options = { updateHistory: true }
        ) => {
            const prevIndex = getIndex(tableId, indexId);
            setTables((tables) =>
                tables.map((table) =>
                    table.id === tableId
                        ? {
                              ...table,
                              indexes: table.indexes.map((i) =>
                                  i.id === indexId ? { ...i, ...index } : i
                              ),
                          }
                        : table
                )
            );

            const dbTable = await db.getTable({ diagramId, id: tableId });

            if (!dbTable) {
                return;
            }

            const updatedAt = new Date();
            setDiagramUpdatedAt(updatedAt);
            await Promise.all([
                db.updateDiagram({ id: diagramId, attributes: { updatedAt } }),
                db.updateTable({
                    id: tableId,
                    attributes: {
                        ...dbTable,
                        indexes: dbTable.indexes.map((i) =>
                            i.id === indexId ? { ...i, ...index } : i
                        ),
                    },
                }),
            ]);

            events.emit({
                action: 'apply_operation_batch',
                data: {
                    coalesceKey: `index:${tableId}:${indexId}`,
                    delayMs: 150,
                    actions: [
                        {
                            action: 'update_index',
                            data: {
                                tableId,
                                id: indexId,
                                attributes: index,
                            },
                        },
                    ],
                },
            });

            if (!!prevIndex && options.updateHistory) {
                addUndoAction({
                    action: 'updateIndex',
                    redoData: { tableId, indexId, index },
                    undoData: {
                        tableId,
                        indexId,
                        index: Object.fromEntries(
                            Object.keys(index).map((key) => [
                                key,
                                prevIndex[key as keyof typeof prevIndex],
                            ])
                        ) as Partial<DBIndex>,
                    },
                });
                resetRedoStack();
            }
        },
        [
            db,
            diagramId,
            setTables,
            addUndoAction,
            resetRedoStack,
            getIndex,
            events,
        ]
    );

    const addCheckConstraint: ChartDBContext['addCheckConstraint'] =
        useCallback(
            async (
                tableId: string,
                constraint: DBCheckConstraint,
                options = { updateHistory: true }
            ) => {
                setTables((tables) =>
                    tables.map((t) =>
                        t.id === tableId
                            ? {
                                  ...t,
                                  checkConstraints: [
                                      ...(t.checkConstraints ?? []),
                                      constraint,
                                  ],
                              }
                            : t
                    )
                );

                const dbTable = await db.getTable({ diagramId, id: tableId });
                if (!dbTable) {
                    return;
                }

                const updatedAt = new Date();
                setDiagramUpdatedAt(updatedAt);
                await Promise.all([
                    db.updateDiagram({
                        id: diagramId,
                        attributes: { updatedAt },
                    }),
                    db.updateTable({
                        id: tableId,
                        attributes: {
                            ...dbTable,
                            checkConstraints: [
                                ...(dbTable.checkConstraints ?? []),
                                constraint,
                            ],
                        },
                    }),
                ]);

                events.emit({
                    action: 'apply_operation_batch',
                    data: {
                        coalesceKey: null,
                        actions: [
                            {
                                action: 'add_check_constraint',
                                data: { tableId, constraint },
                            },
                        ],
                    },
                });

                if (options.updateHistory) {
                    addUndoAction({
                        action: 'addCheckConstraint',
                        redoData: { tableId, constraint },
                        undoData: { tableId, constraintId: constraint.id },
                    });
                    resetRedoStack();
                }
            },
            [db, diagramId, setTables, addUndoAction, resetRedoStack, events]
        );

    const createCheckConstraint: ChartDBContext['createCheckConstraint'] =
        useCallback(
            async (tableId: string) => {
                const constraint: DBCheckConstraint = {
                    id: generateId(),
                    expression: '',
                    createdAt: Date.now(),
                };

                await addCheckConstraint(tableId, constraint);

                return constraint;
            },
            [addCheckConstraint]
        );

    const removeCheckConstraint: ChartDBContext['removeCheckConstraint'] =
        useCallback(
            async (
                tableId: string,
                constraintId: string,
                options = { updateHistory: true }
            ) => {
                const table = getTable(tableId);
                const prevConstraint = table?.checkConstraints?.find(
                    (c) => c.id === constraintId
                );

                setTables((tables) =>
                    tables.map((t) =>
                        t.id === tableId
                            ? {
                                  ...t,
                                  checkConstraints: (
                                      t.checkConstraints ?? []
                                  ).filter((c) => c.id !== constraintId),
                              }
                            : t
                    )
                );

                const dbTable = await db.getTable({ diagramId, id: tableId });
                if (!dbTable) {
                    return;
                }

                const updatedAt = new Date();
                setDiagramUpdatedAt(updatedAt);
                await Promise.all([
                    db.updateDiagram({
                        id: diagramId,
                        attributes: { updatedAt },
                    }),
                    db.updateTable({
                        id: tableId,
                        attributes: {
                            ...dbTable,
                            checkConstraints: (
                                dbTable.checkConstraints ?? []
                            ).filter((c) => c.id !== constraintId),
                        },
                    }),
                ]);

                events.emit({
                    action: 'apply_operation_batch',
                    data: {
                        coalesceKey: null,
                        actions: [
                            {
                                action: 'remove_check_constraint',
                                data: { tableId, constraintId },
                            },
                        ],
                    },
                });

                if (!!prevConstraint && options.updateHistory) {
                    addUndoAction({
                        action: 'removeCheckConstraint',
                        redoData: { tableId, constraintId },
                        undoData: { tableId, constraint: prevConstraint },
                    });
                    resetRedoStack();
                }
            },
            [
                db,
                diagramId,
                setTables,
                addUndoAction,
                resetRedoStack,
                getTable,
                events,
            ]
        );

    const updateCheckConstraint: ChartDBContext['updateCheckConstraint'] =
        useCallback(
            async (
                tableId: string,
                constraintId: string,
                constraint: Partial<DBCheckConstraint>,
                options = { updateHistory: true }
            ) => {
                const table = getTable(tableId);
                const prevConstraint = table?.checkConstraints?.find(
                    (c) => c.id === constraintId
                );

                setTables((tables) =>
                    tables.map((t) =>
                        t.id === tableId
                            ? {
                                  ...t,
                                  checkConstraints: (
                                      t.checkConstraints ?? []
                                  ).map((c) =>
                                      c.id === constraintId
                                          ? { ...c, ...constraint }
                                          : c
                                  ),
                              }
                            : t
                    )
                );

                const dbTable = await db.getTable({ diagramId, id: tableId });
                if (!dbTable) {
                    return;
                }

                const updatedAt = new Date();
                setDiagramUpdatedAt(updatedAt);
                await Promise.all([
                    db.updateDiagram({
                        id: diagramId,
                        attributes: { updatedAt },
                    }),
                    db.updateTable({
                        id: tableId,
                        attributes: {
                            ...dbTable,
                            checkConstraints: (
                                dbTable.checkConstraints ?? []
                            ).map((c) =>
                                c.id === constraintId
                                    ? { ...c, ...constraint }
                                    : c
                            ),
                        },
                    }),
                ]);

                events.emit({
                    action: 'apply_operation_batch',
                    data: {
                        coalesceKey: `check:${tableId}:${constraintId}`,
                        delayMs: 150,
                        actions: [
                            {
                                action: 'update_check_constraint',
                                data: {
                                    tableId,
                                    id: constraintId,
                                    attributes: constraint,
                                },
                            },
                        ],
                    },
                });

                if (!!prevConstraint && options.updateHistory) {
                    addUndoAction({
                        action: 'updateCheckConstraint',
                        redoData: { tableId, constraintId, constraint },
                        undoData: {
                            tableId,
                            constraintId,
                            constraint: prevConstraint,
                        },
                    });
                    resetRedoStack();
                }
            },
            [
                db,
                diagramId,
                setTables,
                addUndoAction,
                resetRedoStack,
                getTable,
                events,
            ]
        );

    const addRelationships: ChartDBContext['addRelationships'] = useCallback(
        async (
            relationships: DBRelationship[],
            options = { updateHistory: true }
        ) => {
            setRelationships((currentRelationships) => [
                ...currentRelationships,
                ...relationships,
            ]);

            events.emit({
                action: 'add_relationships',
                data: { relationships },
            });

            const updatedAt = new Date();
            setDiagramUpdatedAt(updatedAt);

            await Promise.all([
                ...relationships.map((relationship) =>
                    db.addRelationship({ diagramId, relationship })
                ),
                db.updateDiagram({ id: diagramId, attributes: { updatedAt } }),
            ]);

            if (options.updateHistory) {
                addUndoAction({
                    action: 'addRelationships',
                    redoData: { relationships },
                    undoData: {
                        relationshipIds: relationships.map((r) => r.id),
                    },
                });
                resetRedoStack();
            }
        },
        [db, diagramId, setRelationships, addUndoAction, resetRedoStack, events]
    );

    const addRelationship: ChartDBContext['addRelationship'] = useCallback(
        async (
            relationship: DBRelationship,
            options = { updateHistory: true }
        ) => {
            return addRelationships([relationship], options);
        },
        [addRelationships]
    );

    const createRelationship: ChartDBContext['createRelationship'] =
        useCallback(
            async ({
                sourceTableId,
                targetTableId,
                sourceFieldId,
                targetFieldId,
            }) => {
                const sourceTable = getTable(sourceTableId);
                const sourceTableName = sourceTable?.name ?? '';

                const sourceField = sourceTable?.fields.find(
                    (field: { id: string }) => field.id === sourceFieldId
                );

                const sourceFieldName = sourceField?.name ?? '';

                const targetTable = getTable(targetTableId);
                const targetTableSchema = targetTable?.schema;

                const relationship: DBRelationship = {
                    id: generateId(),
                    name: `${sourceTableName}_${sourceFieldName}_fk`,
                    sourceSchema: sourceTable?.schema,
                    sourceTableId,
                    targetSchema: targetTableSchema,
                    targetTableId,
                    sourceFieldId,
                    targetFieldId,
                    sourceCardinality: 'one',
                    targetCardinality: 'one',
                    createdAt: Date.now(),
                };

                await addRelationship(relationship);

                return relationship;
            },
            [addRelationship, getTable]
        );

    const getRelationship: ChartDBContext['getRelationship'] = useCallback(
        (id: string) =>
            relationships.find((relationship) => relationship.id === id) ??
            null,
        [relationships]
    );

    const removeRelationships: ChartDBContext['removeRelationships'] =
        useCallback(
            async (ids: string[], options = { updateHistory: true }) => {
                const prevRelationships = [
                    ...relationships.filter((relationship) =>
                        ids.includes(relationship.id)
                    ),
                ];

                setRelationships((relationships) =>
                    relationships.filter(
                        (relationship) => !ids.includes(relationship.id)
                    )
                );

                const removedTagAssignments = tagAssignmentsRef.current.filter(
                    (assignment) =>
                        assignmentTargetsRemovedEntity(assignment, {
                            relationshipIds: new Set(ids),
                        })
                );

                if (removedTagAssignments.length > 0) {
                    const removedAssignmentIds = new Set(
                        removedTagAssignments.map((assignment) => assignment.id)
                    );
                    setTagAssignments((current) =>
                        current.filter(
                            (assignment) =>
                                !removedAssignmentIds.has(assignment.id)
                        )
                    );
                }

                events.emit({
                    action: 'remove_relationships',
                    data: { relationshipIds: ids },
                });

                const updatedAt = new Date();
                setDiagramUpdatedAt(updatedAt);
                await Promise.all([
                    ...ids.map((id) =>
                        db.deleteRelationship({ diagramId, id })
                    ),
                    ...removedTagAssignments.map((assignment) =>
                        db.deleteTagAssignment({
                            diagramId,
                            id: assignment.id,
                        })
                    ),
                    db.updateDiagram({
                        id: diagramId,
                        attributes: { updatedAt },
                    }),
                ]);

                if (prevRelationships.length > 0 && options.updateHistory) {
                    addUndoAction({
                        action: 'removeRelationships',
                        redoData: { relationshipsIds: ids },
                        undoData: {
                            relationships: prevRelationships,
                            tagAssignments: removedTagAssignments,
                        },
                    });
                    resetRedoStack();
                }
            },
            [
                db,
                diagramId,
                setRelationships,
                relationships,
                addUndoAction,
                resetRedoStack,
                events,
                setTagAssignments,
            ]
        );

    const removeRelationship: ChartDBContext['removeRelationship'] =
        useCallback(
            async (id: string, options = { updateHistory: true }) => {
                return removeRelationships([id], options);
            },
            [removeRelationships]
        );

    const updateRelationship: ChartDBContext['updateRelationship'] =
        useCallback(
            async (
                id: string,
                relationship: Partial<DBRelationship>,
                options = { updateHistory: true }
            ) => {
                const prevRelationship = getRelationship(id);
                setRelationships((relationships) =>
                    relationships.map((r) =>
                        r.id === id ? { ...r, ...relationship } : r
                    )
                );

                events.emit({
                    action: 'update_relationship',
                    data: { id, relationship },
                });

                const updatedAt = new Date();
                setDiagramUpdatedAt(updatedAt);
                await Promise.all([
                    db.updateDiagram({
                        id: diagramId,
                        attributes: { updatedAt },
                    }),
                    db.updateRelationship({ id, attributes: relationship }),
                ]);

                if (!!prevRelationship && options.updateHistory) {
                    addUndoAction({
                        action: 'updateRelationship',
                        redoData: { relationshipId: id, relationship },
                        undoData: {
                            relationshipId: id,
                            relationship: prevRelationship,
                        },
                    });
                    resetRedoStack();
                }
            },
            [
                db,
                setRelationships,
                addUndoAction,
                getRelationship,
                resetRedoStack,
                diagramId,
                events,
            ]
        );

    const addDependencies: ChartDBContext['addDependencies'] = useCallback(
        async (
            dependencies: DBDependency[],
            options = { updateHistory: true }
        ) => {
            setDependencies((currentDependencies) => [
                ...currentDependencies,
                ...dependencies,
            ]);

            if (dependencies.length > 0) {
                events.emit({
                    action: 'add_dependencies',
                    data: { dependencies },
                });
            }

            const updatedAt = new Date();
            setDiagramUpdatedAt(updatedAt);

            await Promise.all([
                ...dependencies.map((dependency) =>
                    db.addDependency({ diagramId, dependency })
                ),
                db.updateDiagram({ id: diagramId, attributes: { updatedAt } }),
            ]);

            if (options.updateHistory) {
                addUndoAction({
                    action: 'addDependencies',
                    redoData: { dependencies },
                    undoData: {
                        dependenciesIds: dependencies.map((r) => r.id),
                    },
                });
                resetRedoStack();
            }
        },
        [db, diagramId, setDependencies, addUndoAction, resetRedoStack, events]
    );

    const addDependency: ChartDBContext['addDependency'] = useCallback(
        async (dependency: DBDependency, options = { updateHistory: true }) => {
            return addDependencies([dependency], options);
        },
        [addDependencies]
    );

    const createDependency: ChartDBContext['createDependency'] = useCallback(
        async ({ tableId, dependentTableId }) => {
            const table = getTable(tableId);
            const dependentTable = getTable(dependentTableId);

            const dependency: DBDependency = {
                id: generateId(),
                tableId,
                dependentTableId,
                dependentSchema: dependentTable?.schema,
                schema: table?.schema,
                createdAt: Date.now(),
            };

            await addDependency(dependency);

            return dependency;
        },
        [addDependency, getTable]
    );

    const getDependency: ChartDBContext['getDependency'] = useCallback(
        (id: string) =>
            dependencies.find((dependency) => dependency.id === id) ?? null,
        [dependencies]
    );

    const removeDependencies: ChartDBContext['removeDependencies'] =
        useCallback(
            async (ids: string[], options = { updateHistory: true }) => {
                const prevDependencies = [
                    ...dependencies.filter((dependency) =>
                        ids.includes(dependency.id)
                    ),
                ];

                setDependencies((dependencies) =>
                    dependencies.filter(
                        (dependency) => !ids.includes(dependency.id)
                    )
                );

                if (ids.length > 0) {
                    events.emit({
                        action: 'remove_dependencies',
                        data: { dependencyIds: ids },
                    });
                }

                const updatedAt = new Date();
                setDiagramUpdatedAt(updatedAt);
                await Promise.all([
                    ...ids.map((id) => db.deleteDependency({ diagramId, id })),
                    db.updateDiagram({
                        id: diagramId,
                        attributes: { updatedAt },
                    }),
                ]);

                if (prevDependencies.length > 0 && options.updateHistory) {
                    addUndoAction({
                        action: 'removeDependencies',
                        redoData: { dependenciesIds: ids },
                        undoData: { dependencies: prevDependencies },
                    });
                    resetRedoStack();
                }
            },
            [
                db,
                diagramId,
                setDependencies,
                addUndoAction,
                resetRedoStack,
                dependencies,
                events,
            ]
        );

    const removeDependency: ChartDBContext['removeDependency'] = useCallback(
        async (id: string, options = { updateHistory: true }) => {
            return removeDependencies([id], options);
        },
        [removeDependencies]
    );

    const updateDependency: ChartDBContext['updateDependency'] = useCallback(
        async (
            id: string,
            dependency: Partial<DBDependency>,
            options = { updateHistory: true }
        ) => {
            const prevDependency = getDependency(id);
            setDependencies((dependencies) =>
                dependencies.map((d) =>
                    d.id === id ? { ...d, ...dependency } : d
                )
            );

            if (Object.keys(dependency).length > 0) {
                events.emit({
                    action: 'update_dependency',
                    data: { id, dependency },
                });
            }

            const updatedAt = new Date();
            setDiagramUpdatedAt(updatedAt);
            await Promise.all([
                db.updateDiagram({ id: diagramId, attributes: { updatedAt } }),
                db.updateDependency({ id, attributes: dependency }),
            ]);

            if (!!prevDependency && options.updateHistory) {
                addUndoAction({
                    action: 'updateDependency',
                    redoData: { dependencyId: id, dependency },
                    undoData: { dependencyId: id, dependency: prevDependency },
                });
                resetRedoStack();
            }
        },
        [
            db,
            diagramId,
            setDependencies,
            addUndoAction,
            resetRedoStack,
            getDependency,
            events,
        ]
    );

    // Area operations
    const addAreas: ChartDBContext['addAreas'] = useCallback(
        async (areas: Area[], options = { updateHistory: true }) => {
            setAreas((currentAreas) => [...currentAreas, ...areas]);

            if (areas.length > 0) {
                events.emit({
                    action: 'add_areas',
                    data: { areas },
                });
            }

            const updatedAt = new Date();
            setDiagramUpdatedAt(updatedAt);

            await Promise.all([
                ...areas.map((area) => db.addArea({ diagramId, area })),
                db.updateDiagram({ id: diagramId, attributes: { updatedAt } }),
            ]);

            if (options.updateHistory) {
                addUndoAction({
                    action: 'addAreas',
                    redoData: { areas },
                    undoData: { areaIds: areas.map((a) => a.id) },
                });
                resetRedoStack();
            }
        },
        [db, diagramId, setAreas, addUndoAction, resetRedoStack, events]
    );

    const addArea: ChartDBContext['addArea'] = useCallback(
        async (area: Area, options = { updateHistory: true }) => {
            return addAreas([area], options);
        },
        [addAreas]
    );

    const createArea: ChartDBContext['createArea'] = useCallback(
        async (attributes) => {
            const area: Area = {
                id: generateId(),
                name: `Area ${areas.length + 1}`,
                x: 0,
                y: 0,
                width: 300,
                height: 200,
                color: randomColor(),
                ...attributes,
            };

            await addArea(area);

            return area;
        },
        [areas, addArea]
    );

    const getArea: ChartDBContext['getArea'] = useCallback(
        (id: string) => areas.find((area) => area.id === id) ?? null,
        [areas]
    );

    const removeAreas: ChartDBContext['removeAreas'] = useCallback(
        async (ids: string[], options = { updateHistory: true }) => {
            const prevAreas = [
                ...areas.filter((area) => ids.includes(area.id)),
            ];

            setAreas((areas) => areas.filter((area) => !ids.includes(area.id)));

            if (ids.length > 0) {
                events.emit({
                    action: 'remove_areas',
                    data: { areaIds: ids },
                });
            }

            const updatedAt = new Date();
            setDiagramUpdatedAt(updatedAt);

            await Promise.all([
                ...ids.map((id) => db.deleteArea({ diagramId, id })),
                db.updateDiagram({ id: diagramId, attributes: { updatedAt } }),
            ]);

            if (prevAreas.length > 0 && options.updateHistory) {
                addUndoAction({
                    action: 'removeAreas',
                    redoData: { areaIds: ids },
                    undoData: { areas: prevAreas },
                });
                resetRedoStack();
            }
        },
        [db, diagramId, setAreas, areas, addUndoAction, resetRedoStack, events]
    );

    const removeArea: ChartDBContext['removeArea'] = useCallback(
        async (id: string, options = { updateHistory: true }) => {
            return removeAreas([id], options);
        },
        [removeAreas]
    );

    const updateArea: ChartDBContext['updateArea'] = useCallback(
        async (
            id: string,
            area: Partial<Area>,
            options = { updateHistory: true }
        ) => {
            const prevArea = getArea(id);

            setAreas((areas) =>
                areas.map((a) => (a.id === id ? { ...a, ...area } : a))
            );

            if (Object.keys(area).length > 0) {
                events.emit({
                    action: 'update_area',
                    data: { id, area },
                });
            }

            const updatedAt = new Date();
            setDiagramUpdatedAt(updatedAt);

            await Promise.all([
                db.updateDiagram({ id: diagramId, attributes: { updatedAt } }),
                db.updateArea({ id, attributes: area }),
            ]);

            if (!!prevArea && options.updateHistory) {
                addUndoAction({
                    action: 'updateArea',
                    redoData: { areaId: id, area },
                    undoData: { areaId: id, area: prevArea },
                });
                resetRedoStack();
            }
        },
        [
            db,
            diagramId,
            setAreas,
            getArea,
            addUndoAction,
            resetRedoStack,
            events,
        ]
    );

    // Note operations
    const addNotes: ChartDBContext['addNotes'] = useCallback(
        async (notes: Note[], options = { updateHistory: true }) => {
            setNotes((currentNotes) => [...currentNotes, ...notes]);

            if (notes.length > 0) {
                events.emit({
                    action: 'add_notes',
                    data: { notes },
                });
            }

            const updatedAt = new Date();
            setDiagramUpdatedAt(updatedAt);

            await Promise.all([
                ...notes.map((note) => db.addNote({ diagramId, note })),
                db.updateDiagram({ id: diagramId, attributes: { updatedAt } }),
            ]);

            if (options.updateHistory) {
                addUndoAction({
                    action: 'addNotes',
                    redoData: { notes },
                    undoData: { noteIds: notes.map((n) => n.id) },
                });
                resetRedoStack();
            }
        },
        [db, diagramId, setNotes, addUndoAction, resetRedoStack, events]
    );

    const addNote: ChartDBContext['addNote'] = useCallback(
        async (note: Note, options = { updateHistory: true }) => {
            return addNotes([note], options);
        },
        [addNotes]
    );

    const createNote: ChartDBContext['createNote'] = useCallback(
        async (attributes) => {
            const note: Note = {
                id: generateId(),
                content: '',
                x: 0,
                y: 0,
                width: 200,
                height: 150,
                color: '#ffe374', // Default warm yellow
                ...attributes,
            };

            await addNote(note);

            return note;
        },
        [addNote]
    );

    const getNote: ChartDBContext['getNote'] = useCallback(
        (id: string) => notes.find((note) => note.id === id) ?? null,
        [notes]
    );

    const removeNotes: ChartDBContext['removeNotes'] = useCallback(
        async (ids: string[], options = { updateHistory: true }) => {
            const prevNotes = [
                ...notes.filter((note) => ids.includes(note.id)),
            ];

            setNotes((notes) => notes.filter((note) => !ids.includes(note.id)));

            if (ids.length > 0) {
                events.emit({
                    action: 'remove_notes',
                    data: { noteIds: ids },
                });
            }

            const updatedAt = new Date();
            setDiagramUpdatedAt(updatedAt);

            await Promise.all([
                ...ids.map((id) => db.deleteNote({ diagramId, id })),
                db.updateDiagram({ id: diagramId, attributes: { updatedAt } }),
            ]);

            if (prevNotes.length > 0 && options.updateHistory) {
                addUndoAction({
                    action: 'removeNotes',
                    redoData: { noteIds: ids },
                    undoData: { notes: prevNotes },
                });
                resetRedoStack();
            }
        },
        [db, diagramId, setNotes, notes, addUndoAction, resetRedoStack, events]
    );

    const removeNote: ChartDBContext['removeNote'] = useCallback(
        async (id: string, options = { updateHistory: true }) => {
            return removeNotes([id], options);
        },
        [removeNotes]
    );

    const updateNote: ChartDBContext['updateNote'] = useCallback(
        async (
            id: string,
            note: Partial<Note>,
            options = { updateHistory: true }
        ) => {
            const prevNote = getNote(id);

            setNotes((notes) =>
                notes.map((n) => (n.id === id ? { ...n, ...note } : n))
            );

            if (Object.keys(note).length > 0) {
                events.emit({
                    action: 'update_note',
                    data: { id, note },
                });
            }

            const updatedAt = new Date();
            setDiagramUpdatedAt(updatedAt);

            await Promise.all([
                db.updateDiagram({ id: diagramId, attributes: { updatedAt } }),
                db.updateNote({ id, attributes: note }),
            ]);

            if (!!prevNote && options.updateHistory) {
                addUndoAction({
                    action: 'updateNote',
                    redoData: { noteId: id, note },
                    undoData: { noteId: id, note: prevNote },
                });
                resetRedoStack();
            }
        },
        [
            db,
            diagramId,
            setNotes,
            getNote,
            addUndoAction,
            resetRedoStack,
            events,
        ]
    );

    const highlightCustomTypeId = useCallback(
        (id?: string) => setHighlightedCustomTypeId(id),
        [setHighlightedCustomTypeId]
    );

    const highlightedCustomType = useMemo(() => {
        return highlightedCustomTypeId
            ? customTypes.find((type) => type.id === highlightedCustomTypeId)
            : undefined;
    }, [highlightedCustomTypeId, customTypes]);

    const assignDiagramState = useCallback(
        (diagram: Diagram, resetHistory: boolean) => {
            const loadedTables = diagram.tables ?? [];
            tablesRef.current = loadedTables;
            setDiagramId(diagram.id);
            setDiagramName(diagram.name);
            setDatabaseType(diagram.databaseType);
            setDatabaseEdition(diagram.databaseEdition);
            setTables(loadedTables);
            setRelationships(diagram.relationships ?? []);
            setDependencies(diagram.dependencies ?? []);
            setAreas(diagram.areas ?? []);
            setCustomTypes(diagram.customTypes ?? []);
            setDiagramCreatedAt(diagram.createdAt);
            setDiagramUpdatedAt(diagram.updatedAt);
            setHighlightedCustomTypeId(undefined);
            setNotes(diagram.notes ?? []);
            const canonicalTags = canonicalizeTagAssignments(diagram);
            setTags(canonicalTags.tags ?? []);
            setTagAssignments(canonicalTags.tagAssignments ?? []);
            setSavedFilters(diagram.savedFilters ?? []);

            events.emit({ action: 'load_diagram', data: { diagram } });

            if (resetHistory) {
                resetRedoStack();
                resetUndoStack();
            }
        },
        [
            setDiagramId,
            setDiagramName,
            setDatabaseType,
            setDatabaseEdition,
            setTables,
            setRelationships,
            setDependencies,
            setAreas,
            setCustomTypes,
            setDiagramCreatedAt,
            setDiagramUpdatedAt,
            setHighlightedCustomTypeId,
            events,
            setNotes,
            setTags,
            setTagAssignments,
            setSavedFilters,
            resetRedoStack,
            resetUndoStack,
        ]
    );

    const loadDiagramFromData: ChartDBContext['loadDiagramFromData'] =
        useCallback(
            (diagram) => {
                assignDiagramState(diagram, true);
            },
            [assignDiagramState]
        );

    const replaceDiagram: ChartDBContext['replaceDiagram'] = useCallback(
        async (diagram, options) => {
            const recordHistory = options?.updateHistory === true;
            const authoritative = options?.authoritative === true;
            const resetHistory = options?.resetHistory === true;
            const previous = recordHistory
                ? structuredClone(currentDiagram)
                : null;

            if (authoritative) {
                cancelPendingDiagramAutosave();
            }

            // Online snapshots stay in memory and on the autosave baseline.
            // They must not be copied into Dexie under the backend id.
            const location = locationRef.current;
            const replacesOnlineDiagram =
                isOnlineDiagramLocation(location) &&
                diagram.id === location.diagramId;

            if (!replacesOnlineDiagram) {
                await storageDB.deleteDiagram(diagram.id);
                await storageDB.addDiagram({ diagram });
            }

            if (authoritative) {
                acceptAuthoritativeDiagram(
                    diagram,
                    options?.authoritativeContentHash
                );
            }

            assignDiagramState(diagram, resetHistory);

            if (recordHistory && previous && !resetHistory) {
                addUndoAction({
                    action: 'replaceDiagram',
                    redoData: { diagram: structuredClone(diagram) },
                    undoData: { diagram: previous },
                });
                resetRedoStack();
            }
        },
        [
            addUndoAction,
            assignDiagramState,
            currentDiagram,
            resetRedoStack,
            storageDB,
        ]
    );

    const updateDiagramData: ChartDBContext['updateDiagramData'] = useCallback(
        async (diagram, options) => {
            const location = locationRef.current;

            if (
                isOnlineDiagramLocation(location) &&
                diagram.id === location.diagramId
            ) {
                const {
                    readOnlineOperationActor,
                    getBoundOnlineOperationTable,
                    enqueueOnlineOperation,
                    listOnlineOperations,
                    requestOnlineOperationDrain,
                    flushAuthoritativeOperations,
                } = await import('@/lib/diagram/online-operation-queue');
                const { readOnlineConfirmedDocument } =
                    await import('@/lib/diagram/online-confirmed-document');
                const { notifyDiagramSaveFailure } =
                    await import('@/lib/diagram-autosave/diagram-autosave-controller');
                const { getClientId } =
                    await import('@/lib/realtime/client-id');
                const actor = readOnlineOperationActor();
                const table = getBoundOnlineOperationTable();

                if (!actor || !table || actor.diagramId !== diagram.id) {
                    notifyDiagramSaveFailure();
                    return;
                }

                await flushAuthoritativeOperations(diagram.id);
                const session = readOnlineConfirmedDocument();
                const pending = await listOnlineOperations(table, diagram.id);

                if (
                    !session ||
                    session.diagramId !== diagram.id ||
                    pending.some(
                        (row) =>
                            row.status === 'queued' || row.status === 'inflight'
                    )
                ) {
                    notifyDiagramSaveFailure();
                    return;
                }

                await enqueueOnlineOperation(table, {
                    diagramId: diagram.id,
                    userId: actor.userId,
                    ownerId: getClientId(),
                    coalesceKey: null,
                    actions: [
                        {
                            action: 'replace_document',
                            data: {
                                baseRevision: session.revision,
                                content: JSON.parse(
                                    JSON.stringify(diagram)
                                ) as Record<string, unknown>,
                            },
                        },
                    ],
                    now: Date.now(),
                });
                loadDiagramFromData(diagram);
                await requestOnlineOperationDrain(diagram.id);
                return;
            }

            const st = options?.forceUpdateStorage ? storageDB : db;
            await st.deleteDiagram(diagram.id);
            await st.addDiagram({ diagram });
            loadDiagramFromData(diagram);
        },
        [db, storageDB, loadDiagramFromData]
    );

    const loadDiagram: ChartDBContext['loadDiagram'] = useCallback(
        async (diagramId: string) => {
            const diagram = await storageDB.getDiagram(diagramId, {
                includeRelationships: true,
                includeTables: true,
                includeDependencies: true,
                includeAreas: true,
                includeCustomTypes: true,
                includeNotes: true,
            });

            if (diagram) {
                loadDiagramFromData(diagram);
            }

            return diagram;
        },
        [storageDB, loadDiagramFromData]
    );

    // Custom type operations
    const getCustomType: ChartDBContext['getCustomType'] = useCallback(
        (id: string) => customTypes.find((type) => type.id === id) ?? null,
        [customTypes]
    );

    const addCustomTypes: ChartDBContext['addCustomTypes'] = useCallback(
        async (
            customTypes: DBCustomType[],
            options = { updateHistory: true }
        ) => {
            setCustomTypes((currentTypes) => [...currentTypes, ...customTypes]);
            const updatedAt = new Date();
            setDiagramUpdatedAt(updatedAt);

            await Promise.all([
                db.updateDiagram({ id: diagramId, attributes: { updatedAt } }),
                ...customTypes.map((customType) =>
                    db.addCustomType({ diagramId, customType })
                ),
            ]);

            events.emit({
                action: 'apply_operation_batch',
                data: {
                    coalesceKey: null,
                    actions: [
                        {
                            action: 'add_custom_types',
                            data: { customTypes },
                        },
                    ],
                },
            });

            if (options.updateHistory) {
                addUndoAction({
                    action: 'addCustomTypes',
                    redoData: { customTypes },
                    undoData: { customTypeIds: customTypes.map((t) => t.id) },
                });
                resetRedoStack();
            }
        },
        [db, diagramId, setCustomTypes, addUndoAction, resetRedoStack, events]
    );

    const addCustomType: ChartDBContext['addCustomType'] = useCallback(
        async (customType: DBCustomType, options = { updateHistory: true }) => {
            return addCustomTypes([customType], options);
        },
        [addCustomTypes]
    );

    const createCustomType: ChartDBContext['createCustomType'] = useCallback(
        async (attributes) => {
            const customType: DBCustomType = {
                id: generateId(),
                name: `type_${customTypes.length + 1}`,
                kind: DBCustomTypeKind.enum,
                values: [],
                fields: [],
                ...attributes,
            };

            await addCustomType(customType);
            return customType;
        },
        [addCustomType, customTypes]
    );

    const removeCustomTypes: ChartDBContext['removeCustomTypes'] = useCallback(
        async (ids, options = { updateHistory: true }) => {
            const typesToRemove = ids
                .map((id) => getCustomType(id))
                .filter(Boolean) as DBCustomType[];

            setCustomTypes((types) =>
                types.filter((type) => !ids.includes(type.id))
            );

            const updatedAt = new Date();
            setDiagramUpdatedAt(updatedAt);

            await Promise.all([
                db.updateDiagram({ id: diagramId, attributes: { updatedAt } }),
                ...ids.map((id) => db.deleteCustomType({ diagramId, id })),
            ]);

            events.emit({
                action: 'apply_operation_batch',
                data: {
                    coalesceKey: null,
                    actions: [
                        {
                            action: 'remove_custom_types',
                            data: { customTypeIds: ids },
                        },
                    ],
                },
            });

            if (typesToRemove.length > 0 && options.updateHistory) {
                addUndoAction({
                    action: 'removeCustomTypes',
                    redoData: {
                        customTypeIds: ids,
                    },
                    undoData: {
                        customTypes: typesToRemove,
                    },
                });
                resetRedoStack();
            }
        },
        [
            db,
            diagramId,
            setCustomTypes,
            addUndoAction,
            resetRedoStack,
            getCustomType,
            events,
        ]
    );

    const removeCustomType: ChartDBContext['removeCustomType'] = useCallback(
        async (id: string, options = { updateHistory: true }) => {
            return removeCustomTypes([id], options);
        },
        [removeCustomTypes]
    );

    const updateCustomType: ChartDBContext['updateCustomType'] = useCallback(
        async (
            id: string,
            customType: Partial<DBCustomType>,
            options = { updateHistory: true }
        ) => {
            const prevCustomType = getCustomType(id);
            setCustomTypes((types) =>
                types.map((t) => (t.id === id ? { ...t, ...customType } : t))
            );

            const updatedAt = new Date();
            setDiagramUpdatedAt(updatedAt);

            await Promise.all([
                db.updateDiagram({ id: diagramId, attributes: { updatedAt } }),
                db.updateCustomType({ id, attributes: customType }),
            ]);

            events.emit({
                action: 'apply_operation_batch',
                data: {
                    coalesceKey: `custom-type:${id}`,
                    delayMs: 150,
                    actions: [
                        {
                            action: 'update_custom_type',
                            data: { id, attributes: customType },
                        },
                    ],
                },
            });

            if (!!prevCustomType && options.updateHistory) {
                addUndoAction({
                    action: 'updateCustomType',
                    redoData: { customTypeId: id, customType },
                    undoData: { customTypeId: id, customType: prevCustomType },
                });
                resetRedoStack();
            }
        },
        [
            db,
            setCustomTypes,
            addUndoAction,
            resetRedoStack,
            getCustomType,
            diagramId,
            events,
        ]
    );

    const addTags: ChartDBContext['addTags'] = useCallback(
        async (tagsToAdd, options = { updateHistory: true }) => {
            const accepted = prepareNewTags(tagsToAdd, tagsRef.current);

            if (accepted === null) {
                return false;
            }

            if (accepted.length === 0) {
                return true;
            }

            const updatedAt = new Date();

            try {
                await Promise.all([
                    db.updateDiagram({
                        id: diagramId,
                        attributes: { updatedAt },
                    }),
                    ...accepted.map((tag) => db.addTag({ diagramId, tag })),
                ]);
            } catch {
                return false;
            }

            setTags((current) => [...current, ...accepted]);
            setDiagramUpdatedAt(updatedAt);
            events.emit({
                action: 'add_tags',
                data: { tags: accepted },
            });

            if (options.updateHistory) {
                addUndoAction({
                    action: 'addTags',
                    redoData: { tags: accepted },
                    undoData: { tagIds: accepted.map((tag) => tag.id) },
                });
                resetRedoStack();
            }

            return true;
        },
        [db, diagramId, setTags, events, addUndoAction, resetRedoStack]
    );

    const updateTag: ChartDBContext['updateTag'] = useCallback(
        async (id, attributes, options = { updateHistory: true }) => {
            if (typeof attributes.name !== 'string') {
                return false;
            }

            const validation = validateTagName(
                attributes.name,
                tagsRef.current,
                {
                    excludeTagId: id,
                }
            );

            if (validation.status !== 'valid') {
                return false;
            }

            const previous = tagsRef.current.find((tag) => tag.id === id);

            if (!previous) {
                return false;
            }

            if (previous.name === validation.name) {
                return true;
            }

            const supported: Partial<Pick<DiagramTag, 'name'>> = {
                name: validation.name,
            };

            const updatedAt = new Date();

            try {
                await Promise.all([
                    db.updateDiagram({
                        id: diagramId,
                        attributes: { updatedAt },
                    }),
                    db.updateTag({ id, attributes: supported }),
                ]);
            } catch {
                return false;
            }

            setTags((current) =>
                current.map((tag) =>
                    tag.id === id ? { ...tag, ...supported } : tag
                )
            );
            setDiagramUpdatedAt(updatedAt);
            events.emit({
                action: 'update_tag',
                data: { id, tag: supported },
            });

            if (options.updateHistory) {
                addUndoAction({
                    action: 'updateTag',
                    redoData: { tagId: id, attributes: supported },
                    undoData: {
                        tagId: id,
                        attributes: {
                            name: previous.name,
                        },
                    },
                });
                resetRedoStack();
            }

            return true;
        },
        [db, diagramId, setTags, events, addUndoAction, resetRedoStack]
    );

    const removeTags: ChartDBContext['removeTags'] = useCallback(
        async (tagIds, options = { updateHistory: true }) => {
            const idSet = new Set(tagIds);
            const removedTags = tagsRef.current.filter((tag) =>
                idSet.has(tag.id)
            );

            if (removedTags.length === 0) {
                return;
            }

            const removedIds = new Set(removedTags.map((tag) => tag.id));
            const removedAssignments = tagAssignmentsRef.current.filter(
                (assignment) =>
                    assignmentTargetsRemovedEntity(assignment, {
                        tagIds: removedIds,
                    })
            );

            setTags((current) =>
                current.filter((tag) => !removedIds.has(tag.id))
            );
            setTagAssignments((current) =>
                current.filter(
                    (assignment) => !removedIds.has(assignment.tagId)
                )
            );
            events.emit({
                action: 'remove_tags',
                data: { tagIds: removedTags.map((tag) => tag.id) },
            });

            const updatedAt = new Date();
            setDiagramUpdatedAt(updatedAt);
            await Promise.all([
                db.updateDiagram({ id: diagramId, attributes: { updatedAt } }),
                ...removedTags.map((tag) =>
                    db.deleteTag({ diagramId, id: tag.id })
                ),
                ...removedAssignments.map((assignment) =>
                    db.deleteTagAssignment({
                        diagramId,
                        id: assignment.id,
                    })
                ),
            ]);

            if (options.updateHistory) {
                addUndoAction({
                    action: 'removeTags',
                    redoData: { tagIds: removedTags.map((tag) => tag.id) },
                    undoData: {
                        tags: removedTags,
                        assignments: removedAssignments,
                    },
                });
                resetRedoStack();
            }
        },
        [
            db,
            diagramId,
            setTags,
            setTagAssignments,
            events,
            addUndoAction,
            resetRedoStack,
        ]
    );

    const createTagAndAssign: ChartDBContext['createTagAndAssign'] =
        useCallback(
            async (input, options = { updateHistory: true }) => {
                const accepted = prepareNewTags([input.tag], tagsRef.current);

                if (accepted === null || accepted.length === 0) {
                    return false;
                }

                const tag = accepted[0];
                const assignment: DiagramTagAssignment = {
                    ...input.assignment,
                    tagId: tag.id,
                };

                if (
                    assignment.tagId !== tag.id ||
                    assignment.id.trim().length === 0 ||
                    assignment.targetId.trim().length === 0
                ) {
                    return false;
                }

                if (
                    !tagAssignmentTargetExists(assignment, {
                        tables: tablesRef.current,
                        relationships: relationshipsRef.current,
                    })
                ) {
                    return false;
                }

                const updatedAt = new Date();

                try {
                    await db.createTagAndAssign({
                        diagramId,
                        tag,
                        assignment,
                        updatedAt,
                    });
                } catch {
                    return false;
                }

                setTags((current) => [...current, tag]);
                setTagAssignments((current) => [...current, assignment]);
                setDiagramUpdatedAt(updatedAt);
                events.emit({
                    action: 'apply_operation_batch',
                    data: {
                        coalesceKey: null,
                        actions: [
                            {
                                action: 'add_tags',
                                data: { tags: [tag] },
                            },
                            {
                                action: 'add_tag_assignments',
                                data: { assignments: [assignment] },
                            },
                        ],
                    },
                });

                if (options.updateHistory) {
                    addUndoAction({
                        action: 'createTagAndAssign',
                        redoData: { tag, assignment },
                        undoData: { tagId: tag.id },
                    });
                    resetRedoStack();
                }

                return true;
            },
            [
                db,
                diagramId,
                setTags,
                setTagAssignments,
                events,
                addUndoAction,
                resetRedoStack,
            ]
        );

    const addSavedFilters: ChartDBContext['addSavedFilters'] = useCallback(
        async (filters, options = { updateHistory: true }) => {
            if (readonly || filters.length === 0) {
                return false;
            }

            let existing = savedFiltersRef.current;
            const accepted: DiagramSavedFilter[] = [];

            for (const filter of filters) {
                const parsed = parseSavedFilter(filter, existing);

                if (!parsed) {
                    return false;
                }

                accepted.push(parsed);
                existing = [...existing, parsed];
            }

            const updatedAt = new Date();

            try {
                await db.addSavedFilters({
                    diagramId,
                    filters: accepted,
                    updatedAt,
                });
            } catch {
                return false;
            }

            setSavedFilters(existing);
            setDiagramUpdatedAt(updatedAt);
            events.emit({
                action: 'add_saved_filters',
                data: { filters: accepted },
            });

            if (options.updateHistory) {
                addUndoAction({
                    action: 'addSavedFilters',
                    redoData: { filters: accepted },
                    undoData: {
                        removals: await Promise.all(
                            accepted.map((filter) =>
                                savedFilterDefinitionBaseline(filter)
                            )
                        ),
                    },
                });
                resetRedoStack();
            }

            return true;
        },
        [addUndoAction, db, diagramId, events, readonly, resetRedoStack]
    );

    const updateSavedFilter: ChartDBContext['updateSavedFilter'] = useCallback(
        async (
            filter,
            baseDefinition,
            baseDefinitionHash,
            options = { updateHistory: true }
        ) => {
            if (readonly) {
                return 'invalid';
            }

            const current = savedFiltersRef.current;
            const previous = current.find((item) => item.id === filter.id);

            if (!previous) {
                return 'invalid';
            }

            const previousDefinition = canonicalSavedFilterDefinition(previous);
            const nextDefinition = canonicalSavedFilterDefinition(filter);

            if (previousDefinition !== baseDefinition) {
                return previousDefinition === nextDefinition ? 'ok' : 'stale';
            }

            if (previousDefinition === nextDefinition) {
                return 'ok';
            }

            const others = current.filter((item) => item.id !== filter.id);
            const parsed = parseSavedFilter(filter, others);

            if (!parsed) {
                return validateSavedFilterName(filter.name, others).status ===
                    'duplicate'
                    ? 'duplicate'
                    : 'invalid';
            }

            const updatedAt = new Date();

            try {
                await db.updateSavedFilter({
                    diagramId,
                    filter: parsed,
                    baseDefinition,
                    updatedAt,
                });
            } catch (error: unknown) {
                const message = error instanceof Error ? error.message : '';

                if (message === 'stale_saved_filter') {
                    return 'stale';
                }

                if (message === 'duplicate_saved_filter_name') {
                    return 'duplicate';
                }

                return 'invalid';
            }

            const nextHash = await savedFilterDefinitionHash(parsed);
            setSavedFilters([...others, parsed]);
            setDiagramUpdatedAt(updatedAt);
            events.emit({
                action: 'update_saved_filter',
                data: {
                    id: parsed.id,
                    filter: parsed,
                    baseDefinitionHash,
                },
            });

            if (options.updateHistory) {
                addUndoAction({
                    action: 'updateSavedFilter',
                    redoData: {
                        filter: parsed,
                        baseDefinition,
                        baseDefinitionHash,
                    },
                    undoData: {
                        filter: previous,
                        baseDefinition: nextDefinition,
                        baseDefinitionHash: nextHash,
                    },
                });
                resetRedoStack();
            }

            return 'ok';
        },
        [addUndoAction, db, diagramId, events, readonly, resetRedoStack]
    );

    const removeSavedFilters: ChartDBContext['removeSavedFilters'] =
        useCallback(
            async (savedFilterIds, options = { updateHistory: true }) => {
                if (readonly || savedFilterIds.length === 0) {
                    return 'invalid';
                }

                const idSet = new Set(savedFilterIds);
                const removed = savedFiltersRef.current.filter((filter) =>
                    idSet.has(filter.id)
                );

                if (removed.length !== savedFilterIds.length) {
                    return 'invalid';
                }

                const baselines =
                    options.baselines ??
                    (await Promise.all(
                        removed.map((filter) =>
                            savedFilterDefinitionBaseline(filter)
                        )
                    ));
                const baselineById = new Map(
                    baselines.map((baseline) => [baseline.id, baseline])
                );

                const matched: SavedFilterDefinitionBaseline[] = [];

                for (const filter of removed) {
                    const baseline = baselineById.get(filter.id);

                    if (
                        baseline === undefined ||
                        canonicalSavedFilterDefinition(filter) !==
                            baseline.baseDefinition
                    ) {
                        return 'stale';
                    }

                    matched.push(baseline);
                }

                const updatedAt = new Date();
                const removal = savedFilterRemovalData(matched);

                try {
                    await db.removeSavedFilters({
                        diagramId,
                        savedFilterIds: removal.savedFilterIds,
                        baseDefinitions: removal.baseDefinitions,
                        updatedAt,
                    });
                } catch (error: unknown) {
                    return error instanceof Error &&
                        error.message === 'stale_saved_filter'
                        ? 'stale'
                        : 'invalid';
                }

                setSavedFilters((current) =>
                    current.filter((filter) => !idSet.has(filter.id))
                );
                setDiagramUpdatedAt(updatedAt);
                events.emit({
                    action: 'remove_saved_filters',
                    data: removal,
                });

                if (options.updateHistory) {
                    addUndoAction({
                        action: 'removeSavedFilters',
                        redoData: { removals: matched },
                        undoData: { filters: removed },
                    });
                    resetRedoStack();
                }

                return 'ok';
            },
            [addUndoAction, db, diagramId, events, readonly, resetRedoStack]
        );

    const addTagAssignments: ChartDBContext['addTagAssignments'] = useCallback(
        async (assignments, options = { updateHistory: true }) => {
            if (assignments.length === 0) {
                return;
            }

            setTagAssignments((current) => [...current, ...assignments]);
            events.emit({
                action: 'add_tag_assignments',
                data: { assignments },
            });

            const updatedAt = new Date();
            setDiagramUpdatedAt(updatedAt);
            await Promise.all([
                db.updateDiagram({ id: diagramId, attributes: { updatedAt } }),
                ...assignments.map((assignment) =>
                    db.addTagAssignment({ diagramId, assignment })
                ),
            ]);

            if (options.updateHistory) {
                addUndoAction({
                    action: 'addTagAssignments',
                    redoData: { assignments },
                    undoData: {
                        assignmentIds: assignments.map(
                            (assignment) => assignment.id
                        ),
                    },
                });
                resetRedoStack();
            }
        },
        [db, diagramId, events, addUndoAction, resetRedoStack]
    );

    const removeTagAssignments: ChartDBContext['removeTagAssignments'] =
        useCallback(
            async (assignmentIds, options = { updateHistory: true }) => {
                const idSet = new Set(assignmentIds);
                const removed = tagAssignmentsRef.current.filter((assignment) =>
                    idSet.has(assignment.id)
                );

                if (removed.length === 0) {
                    return;
                }

                const removedIds = new Set(
                    removed.map((assignment) => assignment.id)
                );
                setTagAssignments((current) =>
                    current.filter(
                        (assignment) => !removedIds.has(assignment.id)
                    )
                );
                events.emit({
                    action: 'remove_tag_assignments',
                    data: { assignmentIds: [...removedIds] },
                });

                const updatedAt = new Date();
                setDiagramUpdatedAt(updatedAt);
                await Promise.all([
                    db.updateDiagram({
                        id: diagramId,
                        attributes: { updatedAt },
                    }),
                    ...removed.map((assignment) =>
                        db.deleteTagAssignment({
                            diagramId,
                            id: assignment.id,
                        })
                    ),
                ]);

                if (options.updateHistory) {
                    addUndoAction({
                        action: 'removeTagAssignments',
                        redoData: { assignmentIds: [...removedIds] },
                        undoData: { assignments: removed },
                    });
                    resetRedoStack();
                }
            },
            [
                db,
                diagramId,
                setTagAssignments,
                events,
                addUndoAction,
                resetRedoStack,
            ]
        );

    return (
        <chartDBContext.Provider
            value={{
                diagramId,
                diagramName,
                databaseType,
                tables,
                relationships,
                dependencies,
                areas,
                notes,
                currentDiagram,
                schemas,
                events,
                readonly,
                updateDiagramData,
                replaceDiagram,
                updateDiagramId,
                updateDiagramName,
                loadDiagram,
                loadDiagramFromData,
                updateDatabaseType,
                updateDatabaseEdition,
                clearDiagramData,
                deleteDiagram,
                updateDiagramUpdatedAt,
                createTable,
                addTable,
                addTables,
                getTable,
                removeTable,
                removeTables,
                updateTable,
                updateTablesState,
                updateField,
                removeField,
                createField,
                addField,
                addIndex,
                createIndex,
                removeIndex,
                getField,
                getIndex,
                updateIndex,
                createCheckConstraint,
                addCheckConstraint,
                removeCheckConstraint,
                updateCheckConstraint,
                addRelationship,
                addRelationships,
                createRelationship,
                getRelationship,
                removeRelationship,
                removeRelationships,
                updateRelationship,
                addDependency,
                addDependencies,
                createDependency,
                getDependency,
                removeDependency,
                removeDependencies,
                updateDependency,
                createArea,
                addArea,
                addAreas,
                getArea,
                removeArea,
                removeAreas,
                updateArea,
                customTypes,
                createCustomType,
                addCustomType,
                addCustomTypes,
                getCustomType,
                removeCustomType,
                removeCustomTypes,
                updateCustomType,
                highlightCustomTypeId,
                highlightedCustomType,
                createNote,
                addNote,
                addNotes,
                getNote,
                removeNote,
                removeNotes,
                updateNote,
                tagAssignments,
                addTags,
                updateTag,
                removeTags,
                addTagAssignments,
                removeTagAssignments,
                createTagAndAssign,
                addSavedFilters,
                updateSavedFilter,
                removeSavedFilters,
            }}
        >
            {children}
        </chartDBContext.Provider>
    );
};
