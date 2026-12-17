import { z } from 'zod';
import { DatabaseEdition } from './database-edition';
import { DatabaseType } from './database-type';
import type { DBDependency } from './db-dependency';
import { dbDependencySchema } from './db-dependency';
import type { DBRelationship } from './db-relationship';
import { dbRelationshipSchema } from './db-relationship';
import type { DBTable } from './db-table';
import { dbTableSchema } from './db-table';
import { areaSchema, type Area } from './area';
import type { DBCustomType } from './db-custom-type';
import { dbCustomTypeSchema } from './db-custom-type';
import type { Note } from './note';
import { noteSchema } from './note';
import type { DiagramTag, DiagramTagAssignment } from './diagram-tag';
import { diagramTagAssignmentSchema, diagramTagSchema } from './diagram-tag';
import type { DiagramSavedFilter } from './diagram-saved-filter';
import { parseSavedFilters } from './diagram-saved-filter';

export interface Diagram {
    id: string;
    name: string;
    databaseType: DatabaseType;
    databaseEdition?: DatabaseEdition;
    tables?: DBTable[];
    relationships?: DBRelationship[];
    dependencies?: DBDependency[];
    areas?: Area[];
    customTypes?: DBCustomType[];
    notes?: Note[];
    tags?: DiagramTag[];
    tagAssignments?: DiagramTagAssignment[];
    savedFilters?: DiagramSavedFilter[];
    createdAt: Date;
    updatedAt: Date;
}

export const diagramSchema: z.ZodType<Diagram> = z.object({
    id: z.string(),
    name: z.string(),
    databaseType: z.nativeEnum(DatabaseType),
    databaseEdition: z.nativeEnum(DatabaseEdition).optional(),
    tables: z.array(dbTableSchema).optional(),
    relationships: z.array(dbRelationshipSchema).optional(),
    dependencies: z.array(dbDependencySchema).optional(),
    areas: z.array(areaSchema).optional(),
    customTypes: z.array(dbCustomTypeSchema).optional(),
    notes: z.array(noteSchema).optional(),
    tags: z.array(diagramTagSchema).optional().default([]),
    tagAssignments: z.array(diagramTagAssignmentSchema).optional().default([]),
    savedFilters: z
        .unknown()
        .optional()
        .transform((value, context) => {
            const parsed = parseSavedFilters(value);

            if (!parsed) {
                context.addIssue({
                    code: z.ZodIssueCode.custom,
                    message: 'invalid_saved_filter',
                });

                return z.NEVER;
            }

            return parsed;
        }),
    createdAt: z.date(),
    updatedAt: z.date(),
});
