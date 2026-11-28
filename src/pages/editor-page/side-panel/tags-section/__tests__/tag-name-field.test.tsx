import React, { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { en } from '@/i18n/locales/en';
import { TAG_NAME_MAX_LENGTH } from '@/lib/domain/tag-name';
import { TagNameField } from '../tag-name-field';

vi.mock('react-i18next', () => ({
    useTranslation: () => ({
        t: (key: string) => {
            const parts = key.split('.');
            let current: unknown = en.translation;
            for (const part of parts) {
                if (
                    typeof current !== 'object' ||
                    current === null ||
                    !(part in current)
                ) {
                    return key;
                }
                current = (current as Record<string, unknown>)[part];
            }

            return typeof current === 'string' ? current : key;
        },
    }),
}));

const FieldHarness: React.FC<{
    initial?: string;
    onCommit?: (name: string) => void;
}> = ({ initial = '', onCommit = vi.fn() }) => {
    const [value, setValue] = useState(initial);

    return (
        <TagNameField
            inputId="tag-name"
            value={value}
            tags={[]}
            onChange={setValue}
            onCommit={onCommit}
            onCancel={vi.fn()}
        />
    );
};

describe('TagNameField length contract', () => {
    const glyph = '\u{1F600}';

    it('does not impose a UTF-16 maxLength on the input', () => {
        render(<FieldHarness />);

        expect(screen.getByRole('textbox')).not.toHaveAttribute('maxLength');
    });

    it('accepts exactly 255 supplementary Unicode scalars', async () => {
        const user = userEvent.setup();
        const onCommit = vi.fn();
        const maxName = glyph.repeat(TAG_NAME_MAX_LENGTH);

        render(<FieldHarness initial={maxName} onCommit={onCommit} />);

        const save = screen.getByRole('button', {
            name: en.translation.side_panel.tags_section.save_name,
        });

        expect(save).toBeEnabled();

        await user.click(save);

        expect(onCommit).toHaveBeenCalledWith(maxName);
    });

    it('rejects 256 supplementary scalars with too_long and blocks commit', async () => {
        const user = userEvent.setup();
        const onCommit = vi.fn();
        const overlong = glyph.repeat(TAG_NAME_MAX_LENGTH + 1);

        render(<FieldHarness initial={overlong} onCommit={onCommit} />);

        const save = screen.getByRole('button', {
            name: en.translation.side_panel.tags_section.save_name,
        });

        expect(save).toBeDisabled();

        await user.click(save);

        expect(onCommit).not.toHaveBeenCalled();
        expect(
            screen.getByText(
                en.translation.side_panel.tags_section.name_too_long
            )
        ).toBeInTheDocument();
    });
});
