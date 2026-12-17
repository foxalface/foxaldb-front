import type {
    AddAreasEvent,
    AddDependenciesEvent,
    AddFieldEvent,
    AddNotesEvent,
    AddRelationshipsEvent,
    CreateTableEvent,
    RemoveAreasEvent,
    RemoveDependenciesEvent,
    RemoveFieldEvent,
    RemoveNotesEvent,
    RemoveRelationshipsEvent,
    RemoveTableEvent,
    UpdateTableEvent,
} from '@/context/chartdb-context/chartdb-context';
import type { Area } from '@/lib/domain/area';
import type { DBDependency } from '@/lib/domain/db-dependency';
import type { DBField } from '@/lib/domain/db-field';
import type { DBRelationship } from '@/lib/domain/db-relationship';
import type { Note } from '@/lib/domain/note';
import type {
    DiagramTag,
    DiagramTagAssignment,
} from '@/lib/domain/diagram-tag';
import type { DiagramSavedFilter } from '@/lib/domain/diagram-saved-filter';

export type DiagramOperationAction =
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
    | 'remove_saved_filters';

export type UpdateFieldOperationData = {
    tableId: string;
    fieldId: string;
    attributes: Partial<DBField>;
};

export type UpdateRelationshipOperationData = {
    id: string;
    attributes: Partial<DBRelationship>;
};

export type UpdateNoteOperationData = {
    id: string;
    attributes: Partial<Note>;
};

export type UpdateAreaOperationData = {
    id: string;
    attributes: Partial<Area>;
};

export type UpdateDependencyOperationData = {
    id: string;
    attributes: Partial<DBDependency>;
};

export type UpdateDiagramNameOperationData = {
    name: string;
};

export type AddTagsOperationData = {
    tags: DiagramTag[];
};

export type UpdateTagOperationData = {
    id: string;
    attributes: Partial<Pick<DiagramTag, 'name'>>;
};

export type RemoveTagsOperationData = {
    tagIds: string[];
};

export type AddTagAssignmentsOperationData = {
    assignments: DiagramTagAssignment[];
};

export type RemoveTagAssignmentsOperationData = {
    assignmentIds: string[];
};

export type AddSavedFiltersOperationData = {
    filters: DiagramSavedFilter[];
};

export type UpdateSavedFilterOperationData = {
    id: string;
    filter: DiagramSavedFilter;
    baseDefinitionHash: string;
};

export type RemoveSavedFiltersOperationData = {
    savedFilterIds: string[];
    baseDefinitionHashes: Record<string, string>;
    baseDefinitions: Record<string, string>;
};

export type DiagramOperationData =
    | UpdateDiagramNameOperationData
    | CreateTableEvent['data']
    | UpdateTableEvent['data']
    | RemoveTableEvent['data']
    | AddFieldEvent['data']
    | RemoveFieldEvent['data']
    | UpdateFieldOperationData
    | AddRelationshipsEvent['data']
    | RemoveRelationshipsEvent['data']
    | UpdateRelationshipOperationData
    | AddNotesEvent['data']
    | RemoveNotesEvent['data']
    | UpdateNoteOperationData
    | AddAreasEvent['data']
    | RemoveAreasEvent['data']
    | UpdateAreaOperationData
    | AddDependenciesEvent['data']
    | RemoveDependenciesEvent['data']
    | UpdateDependencyOperationData
    | AddTagsOperationData
    | UpdateTagOperationData
    | RemoveTagsOperationData
    | AddTagAssignmentsOperationData
    | RemoveTagAssignmentsOperationData
    | AddSavedFiltersOperationData
    | UpdateSavedFilterOperationData
    | RemoveSavedFiltersOperationData;

export interface DiagramOperationRequest {
    action: DiagramOperationAction;
    data: DiagramOperationData;
    clientId: string;
}

const DIAGRAM_OPERATION_ACTIONS: readonly DiagramOperationAction[] = [
    'update_diagram_name',
    'add_tables',
    'update_table',
    'remove_tables',
    'add_field',
    'remove_field',
    'update_field',
    'add_relationships',
    'remove_relationships',
    'update_relationship',
    'add_notes',
    'remove_notes',
    'update_note',
    'add_areas',
    'remove_areas',
    'update_area',
    'add_dependencies',
    'remove_dependencies',
    'update_dependency',
    'add_tags',
    'update_tag',
    'remove_tags',
    'add_tag_assignments',
    'remove_tag_assignments',
    'add_saved_filters',
    'update_saved_filter',
    'remove_saved_filters',
];

export const isDiagramOperationAction = (
    action: string
): action is DiagramOperationAction =>
    (DIAGRAM_OPERATION_ACTIONS as readonly string[]).includes(action);
