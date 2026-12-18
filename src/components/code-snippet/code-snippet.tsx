import { cn } from '@/lib/utils';
import React, { lazy, Suspense, useCallback, useEffect, useMemo } from 'react';
import { Spinner } from '../spinner/spinner';
import { useTheme } from '@/hooks/use-theme';
import type { Monaco } from '@monaco-editor/react';
import { Button } from '../button/button';
import type { LucideIcon } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '../tooltip/tooltip';
import { CodeBlockCopyAction } from './code-block-copy-action';
import { DarkTheme } from './themes/dark';
import { LightTheme } from './themes/light';
import type { editor } from 'monaco-editor';
import { CodeBlockHoverActions } from './code-block-hover-actions';
import type { CodeSnippetLanguage } from './code-snippet-language';
import { setupDBMLLanguage } from './languages/dbml-language';
import { setupPrismaLanguage } from './languages/prisma-language';

export const Editor = lazy(() =>
    import('./code-editor').then((module) => ({
        default: module.Editor,
    }))
);

export const DiffEditor = lazy(() =>
    import('./code-editor').then((module) => ({
        default: module.DiffEditor,
    }))
);

type EditorType = typeof Editor;

/** Matches `.scrollbar-app` (`--scrollbar-size`, 0.5rem / 8px). */
const CODE_SNIPPET_SCROLLBAR_SIZE = 8;

const codeSnippetScrollbarOptions = {
    verticalScrollbarSize: CODE_SNIPPET_SCROLLBAR_SIZE,
    horizontalScrollbarSize: CODE_SNIPPET_SCROLLBAR_SIZE,
    verticalSliderSize: CODE_SNIPPET_SCROLLBAR_SIZE,
    horizontalSliderSize: CODE_SNIPPET_SCROLLBAR_SIZE,
    useShadows: false,
    verticalHasArrows: false,
    horizontalHasArrows: false,
};

export interface CodeSnippetAction {
    label: string;
    icon: LucideIcon;
    onClick: () => void;
    className?: string;
}

export interface CodeSnippetProps {
    className?: string;
    code: string;
    codeToCopy?: string;
    language?: CodeSnippetLanguage;
    loading?: boolean;
    autoScroll?: boolean;
    isComplete?: boolean;
    editorProps?: React.ComponentProps<EditorType>;
    actions?: CodeSnippetAction[];
    actionsTooltipSide?: 'top' | 'right' | 'bottom' | 'left';
    allowCopy?: boolean;
    hoverActionsFooter?: React.ReactNode;
    forceHoverActionsVisible?: boolean;
    hideHoverActions?: boolean;
}

export const CodeSnippet: React.FC<CodeSnippetProps> = React.memo(
    ({
        className,
        code,
        codeToCopy,
        loading,
        language = 'sql',
        autoScroll = false,
        isComplete = true,
        editorProps,
        actions,
        actionsTooltipSide,
        allowCopy = true,
        hoverActionsFooter,
        forceHoverActionsVisible = false,
        hideHoverActions = false,
    }) => {
        const { effectiveTheme } = useTheme();
        const [copyInteractionActive, setCopyInteractionActive] =
            React.useState(false);
        const monacoRef = React.useRef<Monaco | null>(null);
        const textToCopy = codeToCopy ?? code;

        const editorTheme = useMemo(() => {
            if (language === 'dbml') {
                return effectiveTheme === 'dark' ? 'dbml-dark' : 'dbml-light';
            }

            if (language === 'prisma') {
                return effectiveTheme === 'dark'
                    ? 'prisma-dark'
                    : 'prisma-light';
            }

            return effectiveTheme;
        }, [effectiveTheme, language]);

        const handleBeforeMount = useCallback(
            (monaco: Monaco) => {
                monacoRef.current = monaco;
                monaco.editor.defineTheme('dark', DarkTheme);
                monaco.editor.defineTheme('light', LightTheme);
                setupDBMLLanguage(monaco);
                setupPrismaLanguage(monaco);
                monaco.editor.setTheme(editorTheme);
                editorProps?.beforeMount?.(monaco);
            },
            [editorProps, editorTheme]
        );

        useEffect(() => {
            monacoRef.current?.editor.setTheme(editorTheme);
        }, [editorTheme]);

        const handleMount = useCallback(
            (editorInstance: editor.IStandaloneCodeEditor, monaco: Monaco) => {
                if (autoScroll) {
                    const model = editorInstance.getModel();
                    if (model) {
                        editorInstance.revealLine(model.getLineCount());
                    }
                }
                editorProps?.onMount?.(editorInstance, monaco);
            },
            [autoScroll, editorProps]
        );

        const mergedEditorProps = useMemo(
            () => ({
                ...editorProps,
                beforeMount: handleBeforeMount,
                onMount: handleMount,
            }),
            [editorProps, handleBeforeMount, handleMount]
        );

        return (
            <div
                className={cn(
                    'code-snippet-root group flex relative flex-1 justify-center border rounded-md overflow-hidden',
                    className
                )}
            >
                {loading ? (
                    <Spinner />
                ) : (
                    <Suspense fallback={<Spinner />}>
                        {isComplete && !hideHoverActions ? (
                            <CodeBlockHoverActions
                                forceVisible={
                                    forceHoverActionsVisible ||
                                    copyInteractionActive
                                }
                            >
                                <CodeBlockCopyAction
                                    textToCopy={textToCopy}
                                    allowCopy={allowCopy}
                                    reserveSlotWhenUnavailable={Boolean(
                                        hoverActionsFooter
                                    )}
                                    actionsTooltipSide={actionsTooltipSide}
                                    onInteractionActiveChange={
                                        setCopyInteractionActive
                                    }
                                />

                                {hoverActionsFooter}

                                {actions &&
                                    actions.length > 0 &&
                                    actions.map((action, index) => (
                                        <Tooltip key={index}>
                                            <TooltipTrigger asChild>
                                                <span>
                                                    <Button
                                                        className={cn(
                                                            'h-fit p-1.5',
                                                            action.className
                                                        )}
                                                        variant="outline"
                                                        onClick={action.onClick}
                                                    >
                                                        <action.icon
                                                            size={16}
                                                        />
                                                    </Button>
                                                </span>
                                            </TooltipTrigger>
                                            <TooltipContent
                                                side={actionsTooltipSide}
                                            >
                                                {action.label}
                                            </TooltipContent>
                                        </Tooltip>
                                    ))}
                            </CodeBlockHoverActions>
                        ) : null}

                        <Editor
                            value={code}
                            language={language}
                            loading={<Spinner />}
                            theme={editorTheme}
                            {...mergedEditorProps}
                            options={{
                                editContext: false,
                                readOnly: true,
                                automaticLayout: true,
                                scrollBeyondLastLine: false,
                                renderValidationDecorations: 'off',
                                lineDecorationsWidth: 0,
                                overviewRulerBorder: false,
                                overviewRulerLanes: 0,
                                hideCursorInOverviewRuler: true,
                                contextmenu: false,
                                ...editorProps?.options,
                                guides: {
                                    indentation: false,
                                    ...editorProps?.options?.guides,
                                },
                                scrollbar: {
                                    ...codeSnippetScrollbarOptions,
                                    vertical: 'hidden',
                                    horizontal: 'hidden',
                                    alwaysConsumeMouseWheel: false,
                                    ...editorProps?.options?.scrollbar,
                                },
                                minimap: {
                                    enabled: false,
                                    ...editorProps?.options?.minimap,
                                },
                            }}
                        />
                        {!isComplete ? (
                            <div className="absolute bottom-2 right-2 size-2 animate-blink rounded-full bg-pink-600" />
                        ) : null}
                    </Suspense>
                )}
            </div>
        );
    }
);

CodeSnippet.displayName = 'CodeSnippet';
