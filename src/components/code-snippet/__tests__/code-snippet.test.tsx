import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import * as monaco from 'monaco-editor';
import { TooltipProvider } from '@/components/tooltip/tooltip';
import { LocalConfigProvider } from '@/context/local-config-context/local-config-provider';
import { ThemeProvider } from '@/context/theme-context/theme-provider';
import { CodeSnippet } from '../code-snippet';

const createCanvasContextStub = (): CanvasRenderingContext2D =>
    ({
        canvas: document.createElement('canvas'),
        fillStyle: '',
        font: '',
        textAlign: 'left',
        textBaseline: 'alphabetic',
        webkitBackingStorePixelRatio: 1,
        measureText: (text: string) =>
            ({
                width: text.length * 7,
                actualBoundingBoxAscent: 8,
                actualBoundingBoxDescent: 2,
            }) as TextMetrics,
        fillRect: () => undefined,
        clearRect: () => undefined,
        getImageData: () =>
            ({
                data: new Uint8ClampedArray(4),
                width: 1,
                height: 1,
            }) as ImageData,
        putImageData: () => undefined,
        createImageData: () =>
            ({
                data: new Uint8ClampedArray(4),
                width: 1,
                height: 1,
            }) as ImageData,
        setTransform: () => undefined,
        drawImage: () => undefined,
        save: () => undefined,
        restore: () => undefined,
        beginPath: () => undefined,
        moveTo: () => undefined,
        lineTo: () => undefined,
        closePath: () => undefined,
        stroke: () => undefined,
        fill: () => undefined,
        translate: () => undefined,
        scale: () => undefined,
        rotate: () => undefined,
        arc: () => undefined,
        fillText: () => undefined,
        strokeText: () => undefined,
        clip: () => undefined,
        rect: () => undefined,
    }) as unknown as CanvasRenderingContext2D;

class TestWorker {
    public onmessage: ((event: MessageEvent) => void) | null = null;

    public postMessage(): void {
        return undefined;
    }

    public terminate(): void {
        return undefined;
    }

    public addEventListener(): void {
        return undefined;
    }

    public removeEventListener(): void {
        return undefined;
    }
}

vi.mock('react-i18next', () => ({
    useTranslation: () => ({
        t: (key: string) => key,
    }),
}));

const renderSnippet = (
    props: Partial<React.ComponentProps<typeof CodeSnippet>> = {}
) =>
    render(
        <LocalConfigProvider>
            <ThemeProvider>
                <TooltipProvider>
                    <CodeSnippet
                        code={props.code ?? 'SELECT 1;'}
                        language={props.language ?? 'sql'}
                        {...props}
                    />
                </TooltipProvider>
            </ThemeProvider>
        </LocalConfigProvider>
    );

const modelValues = (): string[] =>
    monaco.editor.getModels().map((model) => model.getValue());

describe('CodeSnippet Monaco integration', () => {
    beforeAll(async () => {
        HTMLCanvasElement.prototype.getContext = function getContext(
            contextId: string
        ) {
            if (contextId === '2d') {
                return createCanvasContextStub();
            }
            return null;
        } as typeof HTMLCanvasElement.prototype.getContext;
        vi.stubGlobal('Worker', TestWorker);
        // Monaco rejects delayed word-highlight work with Canceled on dispose.
        process.prependListener('unhandledRejection', (reason) => {
            const canceled = reason as { name?: string; message?: string };
            if (
                canceled?.name === 'Canceled' ||
                canceled?.message === 'Canceled'
            ) {
                return;
            }
        });
        await import('../code-editor');
    });

    it('mounts a read-only SQL preview and keeps copy available', async () => {
        renderSnippet({
            code: 'CREATE TABLE "用户" (\n  id INT\n);',
        });

        await waitFor(() => {
            expect(screen.getByTestId('code-snippet-copy')).toBeInTheDocument();
        });
        await waitFor(() => {
            expect(document.querySelector('.monaco-editor')).not.toBeNull();
        });
        expect(modelValues()).toContain('CREATE TABLE "用户" (\n  id INT\n);');
        expect(
            monaco.editor
                .getEditors()
                .some((editor) => editor.getRawOptions().readOnly)
        ).toBe(true);
    });

    it('updates displayed content without keeping the previous SQL', async () => {
        const view = renderSnippet({ code: 'SELECT 1;' });

        await waitFor(() => {
            expect(modelValues()).toContain('SELECT 1;');
        });

        view.rerender(
            <LocalConfigProvider>
                <ThemeProvider>
                    <TooltipProvider>
                        <CodeSnippet
                            code={'SELECT 2;\nSELECT 3;'}
                            language="sql"
                        />
                    </TooltipProvider>
                </ThemeProvider>
            </LocalConfigProvider>
        );

        await waitFor(() => {
            expect(modelValues()).toContain('SELECT 2;\nSELECT 3;');
        });
        expect(modelValues()).not.toContain('SELECT 1;');
    });

    it('renders empty and multiline JSON across remounts', async () => {
        const first = renderSnippet({
            code: '',
            language: 'json',
        });

        await waitFor(() => {
            expect(document.querySelectorAll('.monaco-editor')).toHaveLength(1);
        });
        expect(modelValues()).toContain('');
        first.unmount();

        renderSnippet({
            code: '{\n  "name": "café"\n}',
            language: 'json',
        });

        await waitFor(() => {
            expect(modelValues()).toContain('{\n  "name": "café"\n}');
        });
        expect(document.querySelectorAll('.monaco-editor')).toHaveLength(1);
    });

    it('forwards editable changes from the Monaco editor', async () => {
        const onChange = vi.fn();
        let mountedEditor: monaco.editor.IStandaloneCodeEditor | undefined;

        renderSnippet({
            code: 'Table users {}',
            language: 'dbml',
            editorProps: {
                options: { readOnly: false },
                onChange,
                onMount: (editor) => {
                    mountedEditor = editor;
                },
            },
        });

        await waitFor(() => {
            expect(mountedEditor).toBeDefined();
        });
        mountedEditor?.setValue('Table posts {}');

        await waitFor(() => {
            expect(onChange).toHaveBeenCalled();
        });
        expect(modelValues()).toContain('Table posts {}');
        expect(mountedEditor?.getRawOptions().readOnly).toBe(false);
    });

    it('keeps two editor instances on separate models', async () => {
        render(
            <LocalConfigProvider>
                <ThemeProvider>
                    <TooltipProvider>
                        <CodeSnippet code="SELECT 'a';" language="sql" />
                        <CodeSnippet
                            code={'{\n  "ok": true\n}'}
                            language="json"
                        />
                    </TooltipProvider>
                </ThemeProvider>
            </LocalConfigProvider>
        );

        await waitFor(() => {
            expect(document.querySelectorAll('.monaco-editor')).toHaveLength(2);
        });
        expect(modelValues()).toEqual(
            expect.arrayContaining(["SELECT 'a';", '{\n  "ok": true\n}'])
        );
    });

    it('loads large generated SQL without truncating the model', async () => {
        const largeSql = Array.from(
            { length: 400 },
            (_, index) => `CREATE TABLE t${index} (id INT);`
        ).join('\n');

        renderSnippet({ code: largeSql, language: 'sql' });

        await waitFor(() => {
            expect(modelValues()).toContain(largeSql);
        });
        const model = monaco.editor
            .getModels()
            .find((candidate) => candidate.getValue() === largeSql);
        expect(model?.getLineCount()).toBe(400);
    });

    it('applies the current light or dark editor theme', async () => {
        renderSnippet({ code: 'SELECT 1;', language: 'sql' });

        await waitFor(() => {
            expect(document.querySelector('.monaco-editor')).not.toBeNull();
        });

        const editorNode = document.querySelector('.monaco-editor');
        expect(
            editorNode?.classList.contains('vs') ||
                editorNode?.classList.contains('vs-dark')
        ).toBe(true);
    });

    it('cleans up the editor after unmount, including an immediate unmount', async () => {
        const pending = renderSnippet({ code: 'SELECT pending;' });
        pending.unmount();

        const mounted = renderSnippet({ code: 'SELECT mounted;' });
        await waitFor(() => {
            expect(modelValues()).toContain('SELECT mounted;');
        });
        mounted.unmount();

        await waitFor(() => {
            expect(document.querySelectorAll('.monaco-editor')).toHaveLength(0);
        });
        expect(
            monaco.editor
                .getModels()
                .some((model) => model.getValue() === 'SELECT mounted;')
        ).toBe(false);
    });

    it('shows the loading state instead of an editor', () => {
        renderSnippet({ loading: true, code: 'SELECT 1;' });

        expect(document.querySelector('.monaco-editor')).toBeNull();
        expect(screen.queryByTestId('code-snippet-copy')).toBeNull();
    });
});
