import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const here = dirname(fileURLToPath(import.meta.url));
const configSource = readFileSync(join(here, '../config.ts'), 'utf8');
const editorSource = readFileSync(join(here, '../code-editor.ts'), 'utf8');
const snippetSource = readFileSync(join(here, '../code-snippet.tsx'), 'utf8');

const workerSpecifiers = [
    ...configSource.matchAll(/from '([^']+\?worker)'/g),
].map((match) => match[1]?.replace(/\?worker$/, '') ?? '');

describe('Monaco worker and loader configuration', () => {
    it('loads Monaco from the local package rather than a CDN', () => {
        expect(configSource).toContain(
            "import * as monaco from 'monaco-editor'"
        );
        expect(configSource).toContain('loader.config({ monaco })');
        expect(configSource).not.toMatch(
            /cdn\.jsdelivr|unpkg\.com|https?:\/\//
        );
        expect(editorSource).toContain("import './config.ts'");
        expect(snippetSource).toContain("import('./code-editor')");
    });

    it('resolves every configured worker to a local monaco-editor module', async () => {
        expect(workerSpecifiers).toHaveLength(5);

        for (const specifier of workerSpecifiers) {
            expect(specifier.startsWith('monaco-editor/')).toBe(true);
            const resolved = await import.meta.resolve(specifier);
            expect(resolved).toContain('/monaco-editor/');
            expect(resolved).toContain('/esm/vs/');
            expect(resolved).not.toContain('/esm/vs/esm/vs/');
            expect(resolved).not.toMatch(/^https?:/);
            expect(existsSync(fileURLToPath(resolved))).toBe(true);
        }
    });

    it('registers a local MonacoEnvironment worker factory', () => {
        expect(configSource).toContain('self.MonacoEnvironment');
        expect(configSource).toContain("label === 'json'");
        expect(configSource).toContain("label === 'typescript'");
        expect(configSource).toContain('return new editorWorker()');
    });
});
