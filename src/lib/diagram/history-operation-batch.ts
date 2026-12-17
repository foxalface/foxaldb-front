import type { RedoUndoAction } from '@/context/history-context/redo-undo-action';
import type { DBTable } from '@/lib/domain/db-table';
import { savedFilterRemovalData } from '@/lib/domain/diagram-saved-filter';
import type { CommittedAction } from './apply-committed-actions';

const action = (
    name: string,
    data: Record<string, unknown>
): CommittedAction => ({ action: name, data });

const whenPresent = (
    items: readonly unknown[],
    name: string,
    data: Record<string, unknown>
): CommittedAction[] => (items.length > 0 ? [action(name, data)] : []);

const changedTableAttributes = (
    previous: DBTable,
    next: DBTable | undefined
): Record<string, unknown> => {
    if (!next) {
        return {};
    }

    const keys = ['x', 'y', 'width', 'parentAreaId', 'color'] as const;
    const patch: Record<string, unknown> = {};

    for (const key of keys) {
        if (previous[key] !== next[key]) {
            patch[key] = previous[key] ?? null;
        }
    }

    return patch;
};

/**
 * The inverse of one history entry, as one atomic operation batch.
 * Update inverses carry only the attributes that history recorded.
 */
export const historyActionToBatch = (
    direction: 'undo' | 'redo',
    entry: RedoUndoAction
): CommittedAction[] => {
    switch (entry.action) {
        case 'updateDiagramName':
            return [
                action('update_diagram_name', {
                    name:
                        direction === 'undo'
                            ? entry.undoData.name
                            : entry.redoData.name,
                }),
            ];
        case 'addTables':
            return direction === 'undo'
                ? whenPresent(entry.undoData.tableIds, 'remove_tables', {
                      tableIds: entry.undoData.tableIds,
                  })
                : whenPresent(entry.redoData.tables, 'add_tables', {
                      tables: entry.redoData.tables,
                  });
        case 'removeTables':
            return direction === 'undo'
                ? [
                      ...whenPresent(entry.undoData.tables, 'add_tables', {
                          tables: entry.undoData.tables,
                      }),
                      ...whenPresent(
                          entry.undoData.relationships,
                          'add_relationships',
                          { relationships: entry.undoData.relationships }
                      ),
                      ...whenPresent(
                          entry.undoData.dependencies,
                          'add_dependencies',
                          { dependencies: entry.undoData.dependencies }
                      ),
                      ...whenPresent(
                          entry.undoData.tagAssignments,
                          'add_tag_assignments',
                          { assignments: entry.undoData.tagAssignments }
                      ),
                  ]
                : whenPresent(entry.redoData.tableIds, 'remove_tables', {
                      tableIds: entry.redoData.tableIds,
                  });
        case 'updateTable':
            return [
                action('update_table', {
                    id: entry.redoData.tableId,
                    table:
                        direction === 'undo'
                            ? entry.undoData.table
                            : entry.redoData.table,
                }),
            ];
        case 'updateTablesState': {
            const source =
                direction === 'undo'
                    ? entry.undoData.tables
                    : entry.redoData.tables;
            const other =
                direction === 'undo'
                    ? entry.redoData.tables
                    : entry.undoData.tables;
            const updates = source.flatMap((table) => {
                const patch = changedTableAttributes(
                    table,
                    other.find((candidate) => candidate.id === table.id)
                );

                if (Object.keys(patch).length === 0) {
                    return [];
                }

                return [
                    action('update_table', {
                        id: table.id,
                        table: patch,
                    }),
                ];
            });

            if (direction === 'redo') {
                return updates;
            }

            return [
                ...updates,
                ...whenPresent(
                    entry.undoData.relationships,
                    'add_relationships',
                    { relationships: entry.undoData.relationships }
                ),
                ...whenPresent(
                    entry.undoData.dependencies,
                    'add_dependencies',
                    {
                        dependencies: entry.undoData.dependencies,
                    }
                ),
            ];
        }
        case 'addField':
            return direction === 'undo'
                ? [
                      action('remove_field', {
                          tableId: entry.undoData.tableId,
                          fieldId: entry.undoData.fieldId,
                      }),
                  ]
                : [
                      action('add_field', {
                          tableId: entry.redoData.tableId,
                          field: entry.redoData.field,
                      }),
                  ];
        case 'removeField':
            return direction === 'undo'
                ? [
                      action('add_field', {
                          tableId: entry.undoData.tableId,
                          field: entry.undoData.field,
                      }),
                      ...whenPresent(
                          entry.undoData.relationships,
                          'add_relationships',
                          { relationships: entry.undoData.relationships }
                      ),
                      ...whenPresent(
                          entry.undoData.tagAssignments,
                          'add_tag_assignments',
                          { assignments: entry.undoData.tagAssignments }
                      ),
                  ]
                : [
                      action('remove_field', {
                          tableId: entry.redoData.tableId,
                          fieldId: entry.redoData.fieldId,
                      }),
                  ];
        case 'updateField':
            return [
                action('update_field', {
                    tableId: entry.redoData.tableId,
                    fieldId: entry.redoData.fieldId,
                    attributes:
                        direction === 'undo'
                            ? entry.undoData.field
                            : entry.redoData.field,
                }),
            ];
        case 'addIndex':
            return direction === 'undo'
                ? [
                      action('remove_index', {
                          tableId: entry.undoData.tableId,
                          indexId: entry.undoData.indexId,
                      }),
                  ]
                : [
                      action('add_index', {
                          tableId: entry.redoData.tableId,
                          index: entry.redoData.index,
                      }),
                  ];
        case 'removeIndex':
            return direction === 'undo'
                ? [
                      action('add_index', {
                          tableId: entry.undoData.tableId,
                          index: entry.undoData.index,
                      }),
                  ]
                : [
                      action('remove_index', {
                          tableId: entry.redoData.tableId,
                          indexId: entry.redoData.indexId,
                      }),
                  ];
        case 'updateIndex':
            return [
                action('update_index', {
                    tableId: entry.redoData.tableId,
                    id: entry.redoData.indexId,
                    attributes:
                        direction === 'undo'
                            ? entry.undoData.index
                            : entry.redoData.index,
                }),
            ];
        case 'addCheckConstraint':
            return direction === 'undo'
                ? [
                      action('remove_check_constraint', {
                          tableId: entry.undoData.tableId,
                          constraintId: entry.undoData.constraintId,
                      }),
                  ]
                : [
                      action('add_check_constraint', {
                          tableId: entry.redoData.tableId,
                          constraint: entry.redoData.constraint,
                      }),
                  ];
        case 'removeCheckConstraint':
            return direction === 'undo'
                ? [
                      action('add_check_constraint', {
                          tableId: entry.undoData.tableId,
                          constraint: entry.undoData.constraint,
                      }),
                  ]
                : [
                      action('remove_check_constraint', {
                          tableId: entry.redoData.tableId,
                          constraintId: entry.redoData.constraintId,
                      }),
                  ];
        case 'updateCheckConstraint':
            return [
                action('update_check_constraint', {
                    tableId: entry.redoData.tableId,
                    id: entry.redoData.constraintId,
                    attributes:
                        direction === 'undo'
                            ? entry.undoData.constraint
                            : entry.redoData.constraint,
                }),
            ];
        case 'addRelationships':
            return direction === 'undo'
                ? whenPresent(
                      entry.undoData.relationshipIds,
                      'remove_relationships',
                      { relationshipIds: entry.undoData.relationshipIds }
                  )
                : whenPresent(
                      entry.redoData.relationships,
                      'add_relationships',
                      { relationships: entry.redoData.relationships }
                  );
        case 'removeRelationships':
            return direction === 'undo'
                ? [
                      ...whenPresent(
                          entry.undoData.relationships,
                          'add_relationships',
                          { relationships: entry.undoData.relationships }
                      ),
                      ...whenPresent(
                          entry.undoData.tagAssignments,
                          'add_tag_assignments',
                          { assignments: entry.undoData.tagAssignments }
                      ),
                  ]
                : whenPresent(
                      entry.redoData.relationshipsIds,
                      'remove_relationships',
                      { relationshipIds: entry.redoData.relationshipsIds }
                  );
        case 'updateRelationship':
            return [
                action('update_relationship', {
                    id: entry.redoData.relationshipId,
                    attributes:
                        direction === 'undo'
                            ? entry.undoData.relationship
                            : entry.redoData.relationship,
                }),
            ];
        case 'addDependencies':
            return direction === 'undo'
                ? whenPresent(
                      entry.undoData.dependenciesIds,
                      'remove_dependencies',
                      { dependencyIds: entry.undoData.dependenciesIds }
                  )
                : whenPresent(entry.redoData.dependencies, 'add_dependencies', {
                      dependencies: entry.redoData.dependencies,
                  });
        case 'removeDependencies':
            return direction === 'undo'
                ? whenPresent(entry.undoData.dependencies, 'add_dependencies', {
                      dependencies: entry.undoData.dependencies,
                  })
                : whenPresent(
                      entry.redoData.dependenciesIds,
                      'remove_dependencies',
                      { dependencyIds: entry.redoData.dependenciesIds }
                  );
        case 'updateDependency':
            return [
                action('update_dependency', {
                    id: entry.redoData.dependencyId,
                    attributes:
                        direction === 'undo'
                            ? entry.undoData.dependency
                            : entry.redoData.dependency,
                }),
            ];
        case 'addAreas':
            return direction === 'undo'
                ? whenPresent(entry.undoData.areaIds, 'remove_areas', {
                      areaIds: entry.undoData.areaIds,
                  })
                : whenPresent(entry.redoData.areas, 'add_areas', {
                      areas: entry.redoData.areas,
                  });
        case 'removeAreas':
            return direction === 'undo'
                ? whenPresent(entry.undoData.areas, 'add_areas', {
                      areas: entry.undoData.areas,
                  })
                : whenPresent(entry.redoData.areaIds, 'remove_areas', {
                      areaIds: entry.redoData.areaIds,
                  });
        case 'updateArea':
            return [
                action('update_area', {
                    id: entry.redoData.areaId,
                    attributes:
                        direction === 'undo'
                            ? entry.undoData.area
                            : entry.redoData.area,
                }),
            ];
        case 'addNotes':
            return direction === 'undo'
                ? whenPresent(entry.undoData.noteIds, 'remove_notes', {
                      noteIds: entry.undoData.noteIds,
                  })
                : whenPresent(entry.redoData.notes, 'add_notes', {
                      notes: entry.redoData.notes,
                  });
        case 'removeNotes':
            return direction === 'undo'
                ? whenPresent(entry.undoData.notes, 'add_notes', {
                      notes: entry.undoData.notes,
                  })
                : whenPresent(entry.redoData.noteIds, 'remove_notes', {
                      noteIds: entry.redoData.noteIds,
                  });
        case 'updateNote':
            return [
                action('update_note', {
                    id: entry.redoData.noteId,
                    attributes:
                        direction === 'undo'
                            ? entry.undoData.note
                            : entry.redoData.note,
                }),
            ];
        case 'addCustomTypes':
            return direction === 'undo'
                ? whenPresent(
                      entry.undoData.customTypeIds,
                      'remove_custom_types',
                      { customTypeIds: entry.undoData.customTypeIds }
                  )
                : whenPresent(entry.redoData.customTypes, 'add_custom_types', {
                      customTypes: entry.redoData.customTypes,
                  });
        case 'removeCustomTypes':
            return direction === 'undo'
                ? whenPresent(entry.undoData.customTypes, 'add_custom_types', {
                      customTypes: entry.undoData.customTypes,
                  })
                : whenPresent(
                      entry.redoData.customTypeIds,
                      'remove_custom_types',
                      { customTypeIds: entry.redoData.customTypeIds }
                  );
        case 'updateCustomType':
            return [
                action('update_custom_type', {
                    id: entry.redoData.customTypeId,
                    attributes:
                        direction === 'undo'
                            ? entry.undoData.customType
                            : entry.redoData.customType,
                }),
            ];
        case 'addTags':
            return direction === 'undo'
                ? whenPresent(entry.undoData.tagIds, 'remove_tags', {
                      tagIds: entry.undoData.tagIds,
                  })
                : whenPresent(entry.redoData.tags, 'add_tags', {
                      tags: entry.redoData.tags,
                  });
        case 'removeTags':
            return direction === 'undo'
                ? [
                      ...whenPresent(entry.undoData.tags, 'add_tags', {
                          tags: entry.undoData.tags,
                      }),
                      ...whenPresent(
                          entry.undoData.assignments,
                          'add_tag_assignments',
                          { assignments: entry.undoData.assignments }
                      ),
                  ]
                : whenPresent(entry.redoData.tagIds, 'remove_tags', {
                      tagIds: entry.redoData.tagIds,
                  });
        case 'updateTag':
            return [
                action('update_tag', {
                    id: entry.redoData.tagId,
                    attributes:
                        direction === 'undo'
                            ? entry.undoData.attributes
                            : entry.redoData.attributes,
                }),
            ];
        case 'addTagAssignments':
            return direction === 'undo'
                ? whenPresent(
                      entry.undoData.assignmentIds,
                      'remove_tag_assignments',
                      { assignmentIds: entry.undoData.assignmentIds }
                  )
                : whenPresent(
                      entry.redoData.assignments,
                      'add_tag_assignments',
                      { assignments: entry.redoData.assignments }
                  );
        case 'createTagAndAssign':
            return direction === 'undo'
                ? whenPresent([entry.undoData.tagId], 'remove_tags', {
                      tagIds: [entry.undoData.tagId],
                  })
                : [
                      ...whenPresent([entry.redoData.tag], 'add_tags', {
                          tags: [entry.redoData.tag],
                      }),
                      ...whenPresent(
                          [entry.redoData.assignment],
                          'add_tag_assignments',
                          {
                              assignments: [entry.redoData.assignment],
                          }
                      ),
                  ];
        case 'removeTagAssignments':
            return direction === 'undo'
                ? whenPresent(
                      entry.undoData.assignments,
                      'add_tag_assignments',
                      { assignments: entry.undoData.assignments }
                  )
                : whenPresent(
                      entry.redoData.assignmentIds,
                      'remove_tag_assignments',
                      { assignmentIds: entry.redoData.assignmentIds }
                  );
        case 'addSavedFilters':
            return direction === 'undo'
                ? whenPresent(
                      entry.undoData.removals,
                      'remove_saved_filters',
                      savedFilterRemovalData(entry.undoData.removals)
                  )
                : whenPresent(entry.redoData.filters, 'add_saved_filters', {
                      filters: entry.redoData.filters,
                  });
        case 'removeSavedFilters':
            return direction === 'undo'
                ? whenPresent(entry.undoData.filters, 'add_saved_filters', {
                      filters: entry.undoData.filters,
                  })
                : whenPresent(
                      entry.redoData.removals,
                      'remove_saved_filters',
                      savedFilterRemovalData(entry.redoData.removals)
                  );
        case 'updateSavedFilter':
            return [
                action('update_saved_filter', {
                    id: entry.redoData.filter.id,
                    filter:
                        direction === 'undo'
                            ? entry.undoData.filter
                            : entry.redoData.filter,
                    baseDefinitionHash:
                        direction === 'undo'
                            ? entry.undoData.baseDefinitionHash
                            : entry.redoData.baseDefinitionHash,
                }),
            ];
        case 'replaceDiagram':
            return [
                action('replace_document', {
                    baseRevision: 0,
                    content:
                        direction === 'undo'
                            ? entry.undoData.diagram
                            : entry.redoData.diagram,
                }),
            ];
        default:
            return [];
    }
};
