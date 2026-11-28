import { describe, expect, it } from 'vitest';
import type { DBField } from '../db-field';
import type { DBRelationship } from '../db-relationship';
import type { DBTable } from '../db-table';
import type { DiagramTag, DiagramTagAssignment } from '../diagram-tag';
import { indexTagAssignments } from '../tag-assignment-index';

const field = (id: string, name: string): DBField =>
    ({
        id,
        name,
        type: { id: 'text', name: 'text' },
        primaryKey: false,
        unique: false,
        nullable: true,
        createdAt: 1,
    }) as DBField;

const table = (overrides: Partial<DBTable>): DBTable =>
    ({
        id: 'table-users',
        name: 'users',
        x: 0,
        y: 0,
        fields: [field('field-id', 'id'), field('field-email', 'email')],
        indexes: [],
        color: '#fff',
        isView: false,
        createdAt: 1,
        ...overrides,
    }) as DBTable;

const relationship = (
    overrides: Partial<DBRelationship> = {}
): DBRelationship =>
    ({
        id: 'rel-orders-user',
        name: 'orders_user',
        sourceTableId: 'table-orders',
        targetTableId: 'table-users',
        sourceFieldId: 'field-user-id',
        targetFieldId: 'field-id',
        sourceCardinality: 'many',
        targetCardinality: 'one',
        createdAt: 1,
        ...overrides,
    }) as DBRelationship;

const backend: DiagramTag = { id: 'tag-backend', name: 'Backend' };

describe('indexTagAssignments', () => {
    const users = table({ id: 'table-users', name: 'users' });
    const orders = table({
        id: 'table-orders',
        name: 'orders',
        fields: [
            field('field-order-id', 'id'),
            field('field-user-id', 'user_id'),
            field('field-total', 'total'),
        ],
    });
    const activeUsers = table({
        id: 'table-active-users',
        name: 'active_users',
        isView: true,
        fields: [field('field-active-id', 'id')],
    });

    const assignments: DiagramTagAssignment[] = [
        {
            id: 'as-users',
            tagId: 'tag-backend',
            targetType: 'table',
            targetId: 'table-users',
        },
        {
            id: 'as-view',
            tagId: 'tag-backend',
            targetType: 'table',
            targetId: 'table-active-users',
        },
        {
            id: 'as-email',
            tagId: 'tag-backend',
            targetType: 'field',
            targetId: 'field-email',
        },
        {
            id: 'as-email-dup',
            tagId: 'tag-backend',
            targetType: 'field',
            targetId: 'field-email',
        },
        {
            id: 'as-rel',
            tagId: 'tag-backend',
            targetType: 'relationship',
            targetId: 'rel-orders-user',
        },
        {
            id: 'as-missing',
            tagId: 'tag-backend',
            targetType: 'table',
            targetId: 'table-missing',
        },
    ];

    const indexed = indexTagAssignments({
        tags: [backend],
        tagAssignments: assignments,
        tables: [orders, users, activeUsers],
        relationships: [relationship()],
    });

    it('counts each logical target once and drops dangling rows', () => {
        expect(indexed.countByTagId.get('tag-backend')).toBe(4);
    });

    it('groups tables, views, fields, and relationships with live labels', () => {
        const groups = indexed.groupsByTagId.get('tag-backend') ?? [];

        expect(groups.map((group) => group.kind)).toEqual([
            'table',
            'view',
            'field',
            'relationship',
        ]);
        expect(groups[0]?.targets.map((target) => target.label)).toEqual([
            'users',
        ]);
        expect(groups[1]?.targets.map((target) => target.label)).toEqual([
            'active_users',
        ]);
        expect(groups[2]?.targets.map((target) => target.label)).toEqual([
            'users.email',
        ]);
        expect(groups[2]?.targets[0]?.assignmentIds.sort()).toEqual([
            'as-email',
            'as-email-dup',
        ]);
        expect(groups[3]?.targets.map((target) => target.label)).toEqual([
            'orders.user_id -> users.id',
        ]);
    });

    it('follows an entity rename without storing the label on the assignment', () => {
        const renamed = indexTagAssignments({
            tags: [backend],
            tagAssignments: assignments,
            tables: [
                orders,
                table({ id: 'table-users', name: 'accounts' }),
                activeUsers,
            ],
            relationships: [relationship()],
        });
        const fieldGroup = renamed.groupsByTagId
            .get('tag-backend')
            ?.find((group) => group.kind === 'field');

        expect(fieldGroup?.targets[0]?.label).toBe('accounts.email');
    });
});
