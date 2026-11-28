import { describe, expect, it } from 'vitest';
import { isDiagramOperationAction } from '../diagram-operations';

describe('diagram operation contract', () => {
    it('recognizes outbound sync actions', () => {
        expect(isDiagramOperationAction('update_diagram_name')).toBe(true);
        expect(isDiagramOperationAction('update_field')).toBe(true);
        expect(isDiagramOperationAction('add_tags')).toBe(true);
        expect(isDiagramOperationAction('update_tag')).toBe(true);
        expect(isDiagramOperationAction('remove_tags')).toBe(true);
        expect(isDiagramOperationAction('add_tag_assignments')).toBe(true);
        expect(isDiagramOperationAction('remove_tag_assignments')).toBe(true);
    });

    it('rejects unrelated realtime events', () => {
        expect(isDiagramOperationAction('apply_schema_merge')).toBe(false);
        expect(isDiagramOperationAction('replace_document')).toBe(false);
        expect(isDiagramOperationAction('selected_tags')).toBe(false);
    });
});
