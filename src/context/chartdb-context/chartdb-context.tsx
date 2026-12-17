import { createContext } from 'react';
import type { DBTable } from '@/lib/domain/db-table';
import { emptyFn } from '@/lib/utils';
import { DatabaseType } from '@/lib/domain/database-type';
import type { DBField } from '@/lib/domain/db-field';
import type { DBIndex } from '@/lib/domain/db-index';
import type { DBCheckConstraint } from '@/lib/domain/db-check-constraint';
import type { DBRelationship } from '@/lib/domain/db-relationship';
import type { Diagram } from '@/lib/domain/diagram';
import type { DatabaseEdition } from '@/lib/domain/database-edition';
import type { DBSchema } from '@/lib/domain/db-schema';
import type { DBDependency } from '@/lib/domain/db-dependency';
import { EventEmitter } from 'ahooks/lib/useEventEmitter';
import type { Area } from '@/lib/domain/area';
import type { DBCustomType } from '@/lib/domain/db-custom-type';
import type { Note } from '@/lib/domain/note';
import type {
    DiagramTag,
    DiagramTagAssignment,
} from '@/lib/domain/diagram-tag';
import type {
    DiagramSavedFilter,
    SavedFilterDefinitionBaseline,
} from '@/lib/domain/diagram-saved-filter';

export type ChartDBEventType =
    | 'update_diagram_name'
    | 'add_tables'
    | 'update_table'
    | 'remove_tables'
    | 'add_field'
    | 'remove_field'
    | 'update_field'
    | 'add_relationships'
    | 'remove_relationships'
    | 'update_relationship'
    | 'add_notes'
    | 'remove_notes'
    | 'update_note'
    | 'add_areas'
    | 'remove_areas'
    | 'update_area'
    | 'add_dependencies'
    | 'remove_dependencies'
    | 'update_dependency'
    | 'add_tags'
    | 'update_tag'
    | 'remove_tags'
    | 'add_tag_assignments'
    | 'remove_tag_assignments'
    | 'add_saved_filters'
    | 'update_saved_filter'
    | 'remove_saved_filters'
    | 'apply_operation_batch'
    | 'load_diagram';

export type ChartDBEventBase<T extends ChartDBEventType, D> = {
    action: T;
    data: D;
};

export type CreateTableEvent = ChartDBEventBase<
    'add_tables',
    { tables: DBTable[] }
>;

export type UpdateTableEvent = ChartDBEventBase<
    'update_table',
    { id: string; table: Partial<DBTable> }
>;

export type RemoveTableEvent = ChartDBEventBase<
    'remove_tables',
    {
        tableIds: string[];
        fieldIds: string[];
        relationshipIds: string[];
    }
>;

export type AddFieldEvent = ChartDBEventBase<
    'add_field',
    { tableId: string; field: DBField; fields: DBField[] }
>;

export type RemoveFieldEvent = ChartDBEventBase<
    'remove_field',
    { tableId: string; fieldId: string; fields: DBField[] }
>;

export type UpdateFieldEvent = ChartDBEventBase<
    'update_field',
    { tableId: string; fieldId: string; field: Partial<DBField> }
>;

export type AddRelationshipsEvent = ChartDBEventBase<
    'add_relationships',
    { relationships: DBRelationship[] }
>;

export type RemoveRelationshipsEvent = ChartDBEventBase<
    'remove_relationships',
    { relationshipIds: string[] }
>;

export type UpdateRelationshipEvent = ChartDBEventBase<
    'update_relationship',
    { id: string; relationship: Partial<DBRelationship> }
>;

export type AddNotesEvent = ChartDBEventBase<'add_notes', { notes: Note[] }>;

export type RemoveNotesEvent = ChartDBEventBase<
    'remove_notes',
    { noteIds: string[] }
>;

export type UpdateNoteEvent = ChartDBEventBase<
    'update_note',
    { id: string; note: Partial<Note> }
>;

export type AddAreasEvent = ChartDBEventBase<'add_areas', { areas: Area[] }>;

export type RemoveAreasEvent = ChartDBEventBase<
    'remove_areas',
    { areaIds: string[] }
>;

export type UpdateAreaEvent = ChartDBEventBase<
    'update_area',
    { id: string; area: Partial<Area> }
>;

export type AddDependenciesEvent = ChartDBEventBase<
    'add_dependencies',
    { dependencies: DBDependency[] }
>;

export type RemoveDependenciesEvent = ChartDBEventBase<
    'remove_dependencies',
    { dependencyIds: string[] }
>;

export type UpdateDependencyEvent = ChartDBEventBase<
    'update_dependency',
    { id: string; dependency: Partial<DBDependency> }
>;

export type AddTagsEvent = ChartDBEventBase<'add_tags', { tags: DiagramTag[] }>;

export type UpdateTagEvent = ChartDBEventBase<
    'update_tag',
    { id: string; tag: Partial<Pick<DiagramTag, 'name'>> }
>;

export type RemoveTagsEvent = ChartDBEventBase<
    'remove_tags',
    { tagIds: string[] }
>;

export type AddTagAssignmentsEvent = ChartDBEventBase<
    'add_tag_assignments',
    { assignments: DiagramTagAssignment[] }
>;

export type RemoveTagAssignmentsEvent = ChartDBEventBase<
    'remove_tag_assignments',
    { assignmentIds: string[] }
>;

export type AddSavedFiltersEvent = ChartDBEventBase<
    'add_saved_filters',
    { filters: DiagramSavedFilter[] }
>;

export type UpdateSavedFilterEvent = ChartDBEventBase<
    'update_saved_filter',
    {
        id: string;
        filter: DiagramSavedFilter;
        baseDefinitionHash: string;
    }
>;

export type RemoveSavedFiltersEvent = ChartDBEventBase<
    'remove_saved_filters',
    {
        savedFilterIds: string[];
        baseDefinitionHashes: Record<string, string>;
        baseDefinitions: Record<string, string>;
    }
>;

export type ApplyOperationBatchEvent = ChartDBEventBase<
    'apply_operation_batch',
    {
        coalesceKey: string | null;
        delayMs?: number;
        actions: { action: string; data: Record<string, unknown> }[];
    }
>;

export type LoadDiagramEvent = ChartDBEventBase<
    'load_diagram',
    { diagram: Diagram }
>;

export type UpdateDiagramNameEvent = ChartDBEventBase<
    'update_diagram_name',
    { name: string }
>;

export type ChartDBEvent =
    | UpdateDiagramNameEvent
    | CreateTableEvent
    | UpdateTableEvent
    | RemoveTableEvent
    | AddFieldEvent
    | RemoveFieldEvent
    | UpdateFieldEvent
    | AddRelationshipsEvent
    | RemoveRelationshipsEvent
    | UpdateRelationshipEvent
    | AddNotesEvent
    | RemoveNotesEvent
    | UpdateNoteEvent
    | AddAreasEvent
    | RemoveAreasEvent
    | UpdateAreaEvent
    | AddDependenciesEvent
    | RemoveDependenciesEvent
    | UpdateDependencyEvent
    | AddTagsEvent
    | UpdateTagEvent
    | RemoveTagsEvent
    | AddTagAssignmentsEvent
    | RemoveTagAssignmentsEvent
    | AddSavedFiltersEvent
    | UpdateSavedFilterEvent
    | RemoveSavedFiltersEvent
    | ApplyOperationBatchEvent
    | LoadDiagramEvent;

export interface ChartDBContext {
    diagramId: string;
    diagramName: string;
    databaseType: DatabaseType;
    tables: DBTable[];
    schemas: DBSchema[];
    relationships: DBRelationship[];
    dependencies: DBDependency[];
    areas: Area[];
    customTypes: DBCustomType[];
    notes: Note[];
    tagAssignments: DiagramTagAssignment[];
    currentDiagram: Diagram;
    events: EventEmitter<ChartDBEvent>;
    readonly?: boolean;

    highlightedCustomType?: DBCustomType;
    highlightCustomTypeId: (id?: string) => void;

    // General operations
    updateDiagramId: (id: string) => Promise<void>;
    updateDiagramName: (
        name: string,
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    loadDiagram: (diagramId: string) => Promise<Diagram | undefined>;
    loadDiagramFromData: (diagram: Diagram) => void;
    updateDiagramUpdatedAt: () => Promise<void>;
    clearDiagramData: () => Promise<void>;
    deleteDiagram: () => Promise<void>;
    updateDiagramData: (
        diagram: Diagram,
        options?: { forceUpdateStorage?: boolean }
    ) => Promise<void>;
    /**
     * Replaces the open diagram in one step.
     * `updateHistory` records one undo entry. `authoritative` marks the
     * snapshot as already persisted. `resetHistory` clears local undo.
     */
    replaceDiagram: (
        diagram: Diagram,
        options?: {
            updateHistory?: boolean;
            authoritative?: boolean;
            resetHistory?: boolean;
            authoritativeContentHash?: string;
        }
    ) => Promise<void>;

    // Database type operations
    updateDatabaseType: (databaseType: DatabaseType) => Promise<void>;
    updateDatabaseEdition: (databaseEdition?: DatabaseEdition) => Promise<void>;

    // Table operations
    createTable: (
        attributes?: Partial<Omit<DBTable, 'id'>>
    ) => Promise<DBTable>;
    addTable: (
        table: DBTable,
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    addTables: (
        tables: DBTable[],
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    getTable: (id: string) => DBTable | null;
    removeTable: (
        id: string,
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    removeTables: (
        ids: string[],
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    updateTable: (
        id: string,
        table: Partial<DBTable>,
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    updateTablesState: (
        updateFn: (tables: DBTable[]) => PartialExcept<DBTable, 'id'>[],
        options?: { updateHistory: boolean; forceOverride?: boolean }
    ) => Promise<void>;

    // Field operations
    getField: (tableId: string, fieldId: string) => DBField | null;
    updateField: (
        tableId: string,
        fieldId: string,
        field: Partial<DBField>,
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    removeField: (
        tableId: string,
        fieldId: string,
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    createField: (tableId: string) => Promise<DBField>;
    addField: (
        tableId: string,
        field: DBField,
        options?: { updateHistory: boolean }
    ) => Promise<void>;

    // Index operations
    createIndex: (tableId: string) => Promise<DBIndex>;
    addIndex: (
        tableId: string,
        index: DBIndex,
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    getIndex: (tableId: string, indexId: string) => DBIndex | null;
    removeIndex: (
        tableId: string,
        indexId: string,
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    updateIndex: (
        tableId: string,
        indexId: string,
        index: Partial<DBIndex>,
        options?: { updateHistory: boolean }
    ) => Promise<void>;

    // Check constraint operations
    createCheckConstraint: (tableId: string) => Promise<DBCheckConstraint>;
    addCheckConstraint: (
        tableId: string,
        constraint: DBCheckConstraint,
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    removeCheckConstraint: (
        tableId: string,
        constraintId: string,
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    updateCheckConstraint: (
        tableId: string,
        constraintId: string,
        constraint: Partial<DBCheckConstraint>,
        options?: { updateHistory: boolean }
    ) => Promise<void>;

    // Relationship operations
    createRelationship: (params: {
        sourceTableId: string;
        targetTableId: string;
        sourceFieldId: string;
        targetFieldId: string;
    }) => Promise<DBRelationship>;
    addRelationship: (
        relationship: DBRelationship,
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    addRelationships: (
        relationships: DBRelationship[],
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    getRelationship: (id: string) => DBRelationship | null;
    removeRelationship: (
        id: string,
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    removeRelationships: (
        ids: string[],
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    updateRelationship: (
        id: string,
        relationship: Partial<DBRelationship>,
        options?: { updateHistory: boolean }
    ) => Promise<void>;

    // Dependency operations
    createDependency: (params: {
        tableId: string;
        dependentTableId: string;
    }) => Promise<DBDependency>;
    addDependency: (
        dependency: DBDependency,
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    addDependencies: (
        dependencies: DBDependency[],
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    getDependency: (id: string) => DBDependency | null;
    removeDependency: (
        id: string,
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    removeDependencies: (
        ids: string[],
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    updateDependency: (
        id: string,
        dependency: Partial<DBDependency>,
        options?: { updateHistory: boolean }
    ) => Promise<void>;

    // Area operations
    createArea: (attributes?: Partial<Omit<Area, 'id'>>) => Promise<Area>;
    addArea: (
        area: Area,
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    addAreas: (
        areas: Area[],
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    getArea: (id: string) => Area | null;
    removeArea: (
        id: string,
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    removeAreas: (
        ids: string[],
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    updateArea: (
        id: string,
        area: Partial<Area>,
        options?: { updateHistory: boolean }
    ) => Promise<void>;

    // Note operations
    createNote: (attributes?: Partial<Omit<Note, 'id'>>) => Promise<Note>;
    addNote: (
        note: Note,
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    addNotes: (
        notes: Note[],
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    getNote: (id: string) => Note | null;
    removeNote: (
        id: string,
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    removeNotes: (
        ids: string[],
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    updateNote: (
        id: string,
        note: Partial<Note>,
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    addTags: (
        tags: DiagramTag[],
        options?: { updateHistory: boolean }
    ) => Promise<boolean>;
    updateTag: (
        id: string,
        attributes: Partial<Pick<DiagramTag, 'name'>>,
        options?: { updateHistory: boolean }
    ) => Promise<boolean>;
    removeTags: (
        tagIds: string[],
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    addTagAssignments: (
        assignments: DiagramTagAssignment[],
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    removeTagAssignments: (
        assignmentIds: string[],
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    createTagAndAssign: (
        input: {
            tag: DiagramTag;
            assignment: DiagramTagAssignment;
        },
        options?: { updateHistory: boolean }
    ) => Promise<boolean>;
    addSavedFilters: (
        filters: DiagramSavedFilter[],
        options?: { updateHistory: boolean }
    ) => Promise<boolean>;
    updateSavedFilter: (
        filter: DiagramSavedFilter,
        baseDefinition: string,
        baseDefinitionHash: string,
        options?: { updateHistory: boolean }
    ) => Promise<'ok' | 'stale' | 'duplicate' | 'invalid'>;
    removeSavedFilters: (
        savedFilterIds: string[],
        options?: {
            updateHistory?: boolean;
            baselines?: readonly SavedFilterDefinitionBaseline[];
        }
    ) => Promise<'ok' | 'stale' | 'invalid'>;

    // Custom type operations
    createCustomType: (
        attributes?: Partial<Omit<DBCustomType, 'id'>>
    ) => Promise<DBCustomType>;
    addCustomType: (
        customType: DBCustomType,
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    addCustomTypes: (
        customTypes: DBCustomType[],
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    getCustomType: (id: string) => DBCustomType | null;
    removeCustomType: (
        id: string,
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    removeCustomTypes: (
        ids: string[],
        options?: { updateHistory: boolean }
    ) => Promise<void>;
    updateCustomType: (
        id: string,
        customType: Partial<DBCustomType>,
        options?: { updateHistory: boolean }
    ) => Promise<void>;
}

export const chartDBContext = createContext<ChartDBContext>({
    databaseType: DatabaseType.GENERIC,
    diagramName: '',
    diagramId: '',
    tables: [],
    relationships: [],
    dependencies: [],
    areas: [],
    customTypes: [],
    notes: [],
    tagAssignments: [],
    schemas: [],
    highlightCustomTypeId: emptyFn,
    currentDiagram: {
        id: '',
        name: '',
        databaseType: DatabaseType.GENERIC,
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    events: new EventEmitter(),

    // General operations
    updateDiagramId: emptyFn,
    updateDiagramName: emptyFn,
    updateDiagramUpdatedAt: emptyFn,
    loadDiagram: emptyFn,
    loadDiagramFromData: emptyFn,
    clearDiagramData: emptyFn,
    deleteDiagram: emptyFn,
    updateDiagramData: emptyFn,
    replaceDiagram: emptyFn,

    // Database type operations
    updateDatabaseType: emptyFn,
    updateDatabaseEdition: emptyFn,

    // Table operations
    createTable: emptyFn,
    getTable: emptyFn,
    addTable: emptyFn,
    addTables: emptyFn,
    removeTable: emptyFn,
    removeTables: emptyFn,
    updateTable: emptyFn,
    updateTablesState: emptyFn,

    // Field operations
    updateField: emptyFn,
    removeField: emptyFn,
    createField: emptyFn,
    addField: emptyFn,
    getField: emptyFn,

    // Index operations
    createIndex: emptyFn,
    addIndex: emptyFn,
    getIndex: emptyFn,
    removeIndex: emptyFn,
    updateIndex: emptyFn,

    // Check constraint operations
    createCheckConstraint: emptyFn,
    addCheckConstraint: emptyFn,
    removeCheckConstraint: emptyFn,
    updateCheckConstraint: emptyFn,

    // Relationship operations
    createRelationship: emptyFn,
    addRelationship: emptyFn,
    getRelationship: emptyFn,
    removeRelationship: emptyFn,
    updateRelationship: emptyFn,
    removeRelationships: emptyFn,
    addRelationships: emptyFn,

    // Dependency operations
    createDependency: emptyFn,
    addDependency: emptyFn,
    getDependency: emptyFn,
    removeDependency: emptyFn,
    removeDependencies: emptyFn,
    addDependencies: emptyFn,
    updateDependency: emptyFn,

    // Area operations
    createArea: emptyFn,
    addArea: emptyFn,
    addAreas: emptyFn,
    getArea: emptyFn,
    removeArea: emptyFn,
    removeAreas: emptyFn,
    updateArea: emptyFn,

    // Note operations
    createNote: emptyFn,
    addNote: emptyFn,
    addNotes: emptyFn,
    getNote: emptyFn,
    removeNote: emptyFn,
    removeNotes: emptyFn,
    updateNote: emptyFn,
    addTags: emptyFn,
    updateTag: emptyFn,
    removeTags: emptyFn,
    addTagAssignments: emptyFn,
    removeTagAssignments: emptyFn,
    createTagAndAssign: emptyFn,
    addSavedFilters: emptyFn,
    updateSavedFilter: emptyFn,
    removeSavedFilters: emptyFn,

    // Custom type operations
    createCustomType: emptyFn,
    addCustomType: emptyFn,
    addCustomTypes: emptyFn,
    getCustomType: emptyFn,
    removeCustomType: emptyFn,
    removeCustomTypes: emptyFn,
    updateCustomType: emptyFn,
});
