import React, { useEffect, useState } from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { DiagramSavedFilter } from '@/lib/domain/diagram-saved-filter';
import { createFilterGroup } from '@/lib/domain/filter-expression';
import { SavedFilterNameDialog } from '../saved-filter-name-dialog';

vi.mock('react-i18next', () => ({
    useTranslation: () => ({
        t: (key: string) => key,
    }),
}));

const filter = (id: string, name: string): DiagramSavedFilter => ({
    id,
    name,
    expression: createFilterGroup(
        'and',
        [
            {
                kind: 'condition',
                id: `${id}-name`,
                target: 'table',
                property: 'name',
                operator: 'is',
                value: 'users',
            },
        ],
        `${id}-root`
    ),
});

const Harness: React.FC<{
    existing: readonly DiagramSavedFilter[];
    excludeId?: string;
    onSubmit: (name: string) => Promise<boolean>;
}> = ({ existing, excludeId, onSubmit }) => {
    const [open, setOpen] = useState(true);

    return (
        <SavedFilterNameDialog
            open={open}
            title="title"
            description="description"
            initialName=""
            existing={existing}
            excludeId={excludeId}
            onOpenChange={setOpen}
            onSubmit={onSubmit}
        />
    );
};

describe('SavedFilterNameDialog', () => {
    it('accepts a valid unique name when the saved filter list is empty', async () => {
        const user = userEvent.setup();
        const onSubmit = vi.fn(async () => true);

        render(<Harness existing={[]} onSubmit={onSubmit} />);

        const input = screen.getByRole('textbox');

        expect(
            screen.queryByText(
                'side_panel.filters_section.saved.duplicate_name'
            )
        ).not.toBeInTheDocument();

        await user.type(input, 'Orders');
        await user.click(
            screen.getByRole('button', {
                name: 'side_panel.filters_section.saved.save',
            })
        );

        await waitFor(() => {
            expect(onSubmit).toHaveBeenCalledWith('Orders');
        });
    });

    it('does not treat a live list update after submit as a duplicate before close', async () => {
        const user = userEvent.setup();
        let existing: DiagramSavedFilter[] = [];

        const LiveList: React.FC = () => {
            const [open, setOpen] = useState(true);

            return (
                <SavedFilterNameDialog
                    open={open}
                    title="title"
                    description="description"
                    initialName=""
                    existing={existing}
                    onOpenChange={setOpen}
                    onSubmit={async (name) => {
                        existing = [filter('filter-1', name)];
                        return true;
                    }}
                />
            );
        };

        const { rerender } = render(<LiveList />);
        const input = screen.getByRole('textbox');

        await user.type(input, 'Orders');

        await user.click(
            screen.getByRole('button', {
                name: 'side_panel.filters_section.saved.save',
            })
        );

        rerender(<LiveList />);

        await waitFor(() => {
            expect(
                screen.queryByText(
                    'side_panel.filters_section.saved.duplicate_name'
                )
            ).not.toBeInTheDocument();
        });
    });

    it('rejects a genuine normalized duplicate and keeps pristine input clean', async () => {
        const user = userEvent.setup();

        render(
            <Harness
                existing={[filter('filter-1', 'Orders')]}
                onSubmit={vi.fn(async () => true)}
            />
        );

        expect(
            screen.queryByText(
                'side_panel.filters_section.saved.duplicate_name'
            )
        ).not.toBeInTheDocument();

        const input = screen.getByRole('textbox');
        await user.type(input, ' orders ');

        expect(
            screen.getByText('side_panel.filters_section.saved.duplicate_name')
        ).toBeInTheDocument();
        expect(
            screen.getByRole('button', {
                name: 'side_panel.filters_section.saved.save',
            })
        ).toBeDisabled();
    });

    it('shows the standard dialog close control', () => {
        render(<Harness existing={[]} onSubmit={vi.fn(async () => true)} />);

        expect(screen.getByText('Close')).toBeInTheDocument();
    });

    it('allows rename to keep the current name while rejecting another filter name', async () => {
        const user = userEvent.setup();

        render(
            <Harness
                existing={[
                    filter('filter-a', 'Alpha'),
                    filter('filter-b', 'Beta'),
                ]}
                excludeId="filter-a"
                onSubmit={vi.fn(async () => true)}
            />
        );

        const input = screen.getByRole('textbox');
        await user.clear(input);
        await user.type(input, 'Alpha');
        expect(
            screen.getByRole('button', {
                name: 'side_panel.filters_section.saved.save',
            })
        ).not.toBeDisabled();

        await user.clear(input);
        await user.type(input, ' beta ');
        expect(
            screen.getByText('side_panel.filters_section.saved.duplicate_name')
        ).toBeInTheDocument();
    });
});

describe('SavedFilterNameDialog integration', () => {
    it('creates exactly one filter and cancel does not submit', async () => {
        const user = userEvent.setup();
        const submits: string[] = [];
        let existing: DiagramSavedFilter[] = [];

        const Integration: React.FC<{ requestOpen: boolean }> = ({
            requestOpen,
        }) => {
            const [open, setOpen] = useState(requestOpen);

            useEffect(() => {
                setOpen(requestOpen);
            }, [requestOpen]);

            return (
                <SavedFilterNameDialog
                    open={open}
                    title="title"
                    description="description"
                    initialName=""
                    existing={existing}
                    onOpenChange={setOpen}
                    onSubmit={async (name) => {
                        submits.push(name);
                        existing = [filter('filter-1', name)];
                        return true;
                    }}
                />
            );
        };

        const { rerender } = render(<Integration requestOpen />);

        await user.type(screen.getByRole('textbox'), 'Customers');
        await user.click(
            screen.getByRole('button', {
                name: 'side_panel.filters_section.saved.save',
            })
        );

        rerender(<Integration requestOpen={false} />);

        expect(submits).toEqual(['Customers']);

        rerender(<Integration requestOpen />);

        await user.type(screen.getByRole('textbox'), 'Other');
        await user.click(
            screen.getByRole('button', {
                name: 'side_panel.filters_section.saved.cancel',
            })
        );

        rerender(<Integration requestOpen={false} />);

        expect(submits).toEqual(['Customers']);
    });
});
