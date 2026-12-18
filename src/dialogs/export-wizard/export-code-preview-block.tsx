import React, { useCallback, useEffect, useState } from 'react';
import type { Monaco } from '@monaco-editor/react';
import type { editor } from 'monaco-editor';
import {
    CodeSnippet,
    type CodeSnippetProps,
} from '@/components/code-snippet/code-snippet';
import { CodeBlockCopyAction } from '@/components/code-snippet/code-block-copy-action';
import { CodeBlockHoverActions } from '@/components/code-snippet/code-block-hover-actions';
import { TooltipProvider } from '@/components/tooltip/tooltip';
import { Spinner } from '@/components/spinner/spinner';
import { cn } from '@/lib/utils';
import { ExportCodePreviewSkeleton } from './export-code-preview-skeleton';

const PREVIEW_AREA_CLASS_NAME =
    'group relative h-96 min-h-72 w-full min-w-0 shrink-0 overflow-hidden';

export interface ExportCodePreviewBlockProps {
    code?: string;
    isLoading: boolean;
    isInitialLoad?: boolean;
    isContentStale?: boolean;
    allowCopy?: boolean;
    language: NonNullable<CodeSnippetProps['language']>;
    loadingAriaLabel: string;
    loadingTestId?: string;
    containerTestId?: string;
    header?: React.ReactNode;
    editorProps?: CodeSnippetProps['editorProps'];
    codeSnippetClassName?: string;
    filterAction?: React.ReactNode;
    filterPopoverOpen?: boolean;
    statusMessage?: React.ReactNode;
}

export const ExportCodePreviewBlock: React.FC<ExportCodePreviewBlockProps> = ({
    code,
    isLoading,
    isInitialLoad,
    isContentStale = false,
    allowCopy = true,
    language,
    loadingAriaLabel,
    loadingTestId,
    containerTestId,
    header,
    editorProps,
    codeSnippetClassName,
    filterAction,
    filterPopoverOpen = false,
    statusMessage,
}) => {
    const [displayCode, setDisplayCode] = useState<string | undefined>(
        undefined
    );
    const [copyInteractionActive, setCopyInteractionActive] = useState(false);

    const hasCode = code !== undefined && code.length > 0;
    const showInitialSkeleton =
        (isInitialLoad ?? !displayCode) && isLoading && !hasCode;
    const showRegenerationOverlay =
        isLoading && hasCode && !showInitialSkeleton;
    const canRenderEditor = hasCode && !showInitialSkeleton;

    useEffect(() => {
        if (code !== undefined && code.length > 0) {
            setDisplayCode(code);
        }
    }, [code]);

    const handleEditorMount = useCallback(
        (editorInstance: editor.IStandaloneCodeEditor, monaco: Monaco) => {
            editorProps?.onMount?.(editorInstance, monaco);
        },
        [editorProps]
    );

    const copyAllowed =
        allowCopy && !isContentStale && !isLoading && canRenderEditor;
    const textToCopy = code ?? displayCode ?? '';
    const showPreviewActions = Boolean(filterAction) || canRenderEditor;
    const previewActionsForceVisible =
        filterPopoverOpen ||
        isLoading ||
        isContentStale ||
        Boolean(statusMessage) ||
        copyInteractionActive;

    return (
        <div className="flex min-h-0 w-full flex-1 flex-col gap-4">
            {header}

            {statusMessage}

            <div
                className={PREVIEW_AREA_CLASS_NAME}
                data-testid={containerTestId}
            >
                {showPreviewActions ? (
                    <TooltipProvider>
                        <CodeBlockHoverActions
                            forceVisible={previewActionsForceVisible}
                            className="z-20"
                        >
                            <CodeBlockCopyAction
                                textToCopy={textToCopy}
                                allowCopy={copyAllowed}
                                reserveSlotWhenUnavailable
                                onInteractionActiveChange={
                                    setCopyInteractionActive
                                }
                            />
                            {filterAction}
                        </CodeBlockHoverActions>
                    </TooltipProvider>
                ) : null}

                {showInitialSkeleton ? (
                    <ExportCodePreviewSkeleton
                        testId={loadingTestId}
                        ariaLabel={loadingAriaLabel}
                    />
                ) : null}

                {canRenderEditor ? (
                    <div
                        className={cn(
                            'absolute inset-0 overflow-hidden',
                            showRegenerationOverlay && 'opacity-60'
                        )}
                    >
                        <CodeSnippet
                            className={cn(
                                'size-full flex-none',
                                codeSnippetClassName
                            )}
                            code={code ?? displayCode ?? ''}
                            language={language}
                            allowCopy={false}
                            hideHoverActions
                            editorProps={{
                                ...editorProps,
                                onMount: handleEditorMount,
                                options: {
                                    scrollbar: {
                                        vertical: 'auto',
                                        horizontal: 'auto',
                                    },
                                    ...editorProps?.options,
                                },
                            }}
                        />
                    </div>
                ) : null}

                {showRegenerationOverlay ? (
                    <div
                        className="pointer-events-none absolute right-1 top-11 z-10"
                        aria-hidden
                    >
                        <Spinner className="size-4" />
                    </div>
                ) : null}

                {!showInitialSkeleton &&
                !canRenderEditor &&
                !isLoading &&
                code !== undefined &&
                code.length === 0 ? (
                    <div className="flex size-full items-center px-4">
                        <p
                            className="text-sm text-muted-foreground"
                            role="status"
                        >
                            {loadingAriaLabel}
                        </p>
                    </div>
                ) : null}
            </div>
        </div>
    );
};
