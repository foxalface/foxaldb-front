import { describe, expect, it } from 'vitest';
import * as monaco from 'monaco-editor';
import type { Monaco } from '@monaco-editor/react';
import { setupDBMLLanguage } from '../languages/dbml-language';
import { setupPrismaLanguage } from '../languages/prisma-language';

const monacoApi = monaco as unknown as Monaco;

describe('Monaco custom language registration', () => {
    it('registers DBML and Prisma once against the installed Monaco API', () => {
        setupDBMLLanguage(monacoApi);
        setupPrismaLanguage(monacoApi);
        setupDBMLLanguage(monacoApi);
        setupPrismaLanguage(monacoApi);

        const languageIds = monaco.languages
            .getLanguages()
            .map((language) => language.id);

        expect(languageIds).toContain('dbml');
        expect(languageIds).toContain('prisma');
        expect(languageIds.filter((id) => id === 'dbml')).toHaveLength(1);
        expect(languageIds.filter((id) => id === 'prisma')).toHaveLength(1);
    });

    it('keeps built-in SQL and JSON languages available', () => {
        const languageIds = monaco.languages
            .getLanguages()
            .map((language) => language.id);

        expect(languageIds).toContain('sql');
        expect(languageIds).toContain('json');
        expect(monaco.editor).toBeDefined();
    });
});
