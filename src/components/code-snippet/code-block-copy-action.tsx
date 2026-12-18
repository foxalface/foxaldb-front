import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Copy, CopyCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/button/button';
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from '@/components/tooltip/tooltip';
import { copyTextToClipboard } from '@/lib/copy-text-to-clipboard';
import { useToast } from '@/components/toast/use-toast';
import { cn } from '@/lib/utils';

export interface CodeBlockCopyActionProps {
    readonly textToCopy: string;
    readonly allowCopy?: boolean;
    /** Keeps layout stable when copy is temporarily unavailable. */
    readonly reserveSlotWhenUnavailable?: boolean;
    readonly actionsTooltipSide?: 'top' | 'right' | 'bottom' | 'left';
    readonly onInteractionActiveChange?: (active: boolean) => void;
}

export const CodeBlockCopyAction: React.FC<CodeBlockCopyActionProps> = ({
    textToCopy,
    allowCopy = true,
    reserveSlotWhenUnavailable = false,
    actionsTooltipSide,
    onInteractionActiveChange,
}) => {
    const { t } = useTranslation();
    const { toast } = useToast();
    const [isCopied, setIsCopied] = useState(false);
    const [tooltipOpen, setTooltipOpen] = useState(false);
    const hiddenCopyTextareaRef = useRef<HTMLTextAreaElement>(null);
    const showCopy = allowCopy;

    useEffect(() => {
        if (!isCopied) {
            return;
        }

        const timer = window.setTimeout(() => {
            setIsCopied(false);
        }, 1500);

        return () => window.clearTimeout(timer);
    }, [isCopied]);

    useEffect(() => {
        onInteractionActiveChange?.(showCopy && (isCopied || tooltipOpen));
    }, [isCopied, onInteractionActiveChange, showCopy, tooltipOpen]);

    const copyToClipboard = useCallback(async () => {
        const copied = await copyTextToClipboard(textToCopy, {
            fallbackElement: hiddenCopyTextareaRef.current,
        });

        if (copied) {
            setIsCopied(true);
            return;
        }

        setIsCopied(false);
        toast({
            title: t('copy_to_clipboard_toast.failed.title'),
            variant: 'danger',
            description: t('copy_to_clipboard_toast.failed.description'),
            dedupeKey: 'clipboard:copy-failed',
        });
    }, [textToCopy, t, toast]);

    if (!allowCopy && !reserveSlotWhenUnavailable) {
        return null;
    }

    return (
        <>
            <textarea
                ref={hiddenCopyTextareaRef}
                readOnly
                tabIndex={-1}
                aria-hidden
                value={textToCopy}
                className="pointer-events-none fixed left-0 top-0 size-px opacity-0"
            />
            <Tooltip
                onOpenChange={setTooltipOpen}
                open={showCopy && (isCopied || tooltipOpen)}
            >
                <TooltipTrigger asChild>
                    <span
                        className={cn(
                            !showCopy &&
                                reserveSlotWhenUnavailable &&
                                'pointer-events-none'
                        )}
                    >
                        <Button
                            type="button"
                            className={cn(
                                'h-fit p-1.5',
                                !showCopy &&
                                    reserveSlotWhenUnavailable &&
                                    'invisible'
                            )}
                            variant="outline"
                            data-testid="code-snippet-copy"
                            disabled={!showCopy}
                            tabIndex={showCopy ? 0 : -1}
                            aria-hidden={!showCopy}
                            onMouseDown={(event) => {
                                event.preventDefault();
                            }}
                            onClick={() => {
                                void copyToClipboard();
                            }}
                        >
                            {isCopied ? (
                                <CopyCheck size={16} />
                            ) : (
                                <Copy size={16} />
                            )}
                        </Button>
                    </span>
                </TooltipTrigger>
                {showCopy ? (
                    <TooltipContent side={actionsTooltipSide}>
                        {t(isCopied ? 'copied' : 'copy_to_clipboard')}
                    </TooltipContent>
                ) : null}
            </Tooltip>
        </>
    );
};
