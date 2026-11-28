import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SplitButton } from '../split-button';

describe('SplitButton', () => {
    it('runs primary and menu actions independently', async () => {
        const user = userEvent.setup();
        const onPrimary = vi.fn();
        const onMenu = vi.fn();

        render(
            <SplitButton
                primaryLabel="Create and assign"
                onPrimaryClick={onPrimary}
                menuAriaLabel="More create options"
                menuItems={[{ label: 'Create', onSelect: onMenu }]}
            />
        );

        await user.click(
            screen.getByRole('button', { name: 'Create and assign' })
        );
        expect(onPrimary).toHaveBeenCalledTimes(1);
        expect(onMenu).not.toHaveBeenCalled();

        await user.click(
            screen.getByRole('button', { name: 'More create options' })
        );
        await user.click(screen.getByRole('menuitem', { name: 'Create' }));

        expect(onMenu).toHaveBeenCalledTimes(1);
    });

    it('disables both actions together', () => {
        render(
            <SplitButton
                primaryLabel="Create and assign"
                onPrimaryClick={vi.fn()}
                disabled
                menuAriaLabel="More create options"
                menuItems={[{ label: 'Create', onSelect: vi.fn() }]}
            />
        );

        expect(
            screen.getByRole('button', { name: 'Create and assign' })
        ).toBeDisabled();
        expect(
            screen.getByRole('button', { name: 'More create options' })
        ).toBeDisabled();
    });
});
