import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent, {
    PointerEventsCheckLevel,
} from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { TagChip } from '../tag-chip';

describe('TagChip', () => {
    it('exposes checkbox semantics and checked state', () => {
        const { rerender } = render(
            <TagChip
                label="Backend"
                checked={false}
                onCheckedChange={vi.fn()}
            />
        );

        const control = screen.getByRole('checkbox', { name: 'Backend' });
        expect(control).not.toBeChecked();

        rerender(<TagChip label="Backend" checked onCheckedChange={vi.fn()} />);
        expect(screen.getByRole('checkbox', { name: 'Backend' })).toBeChecked();
    });

    it('toggles once when the chip is clicked', async () => {
        const user = userEvent.setup();
        const onCheckedChange = vi.fn();

        render(
            <TagChip
                label="PII"
                checked={false}
                onCheckedChange={onCheckedChange}
            />
        );

        await user.click(screen.getByRole('checkbox', { name: 'PII' }));

        expect(onCheckedChange).toHaveBeenCalledTimes(1);
        expect(onCheckedChange).toHaveBeenCalledWith(true);
    });

    it('activates with Space and Enter', async () => {
        const user = userEvent.setup();
        const onCheckedChange = vi.fn();

        render(
            <TagChip
                label="Ops"
                checked={false}
                onCheckedChange={onCheckedChange}
            />
        );

        const control = screen.getByRole('checkbox', { name: 'Ops' });
        control.focus();
        await user.keyboard(' ');

        expect(onCheckedChange).toHaveBeenCalledWith(true);

        onCheckedChange.mockClear();
        await user.keyboard('{Enter}');

        expect(onCheckedChange).toHaveBeenCalledWith(true);
    });

    it('does not toggle when disabled', async () => {
        const user = userEvent.setup({
            pointerEventsCheck: PointerEventsCheckLevel.Never,
        });
        const onCheckedChange = vi.fn();

        render(
            <TagChip
                label="API"
                checked={false}
                disabled
                onCheckedChange={onCheckedChange}
            />
        );

        await user.click(screen.getByRole('checkbox', { name: 'API' }));

        expect(onCheckedChange).not.toHaveBeenCalled();
    });
});
