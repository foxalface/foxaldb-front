import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Separator } from '@/components/separator/separator';
import type { ExportCheckOmissionDetail } from '@/lib/domain/check-analysis/export-check-omission-presentation';
import { checkOmissionDetailReasonMessage } from './export-check-omission-copy';
import {
    buildExportCheckOmissionTableGroups,
    exportCheckOmissionTableTotals,
} from './export-check-omission-detail-groups';

const DETAIL_BATCH_SIZE = 120;

export const ExportCheckOmissionDetailsList: React.FC<{
    readonly details: readonly ExportCheckOmissionDetail[];
}> = ({ details }) => {
    const { t } = useTranslation();
    const tableGroups = useMemo(
        () => buildExportCheckOmissionTableGroups(details),
        [details]
    );
    const tableTotals = useMemo(
        () => exportCheckOmissionTableTotals(tableGroups),
        [tableGroups]
    );
    const [visibleCount, setVisibleCount] = useState(() =>
        Math.min(DETAIL_BATCH_SIZE, details.length)
    );
    const sentinelRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        setVisibleCount(Math.min(DETAIL_BATCH_SIZE, details.length));
    }, [details]);

    useEffect(() => {
        if (visibleCount >= details.length) {
            return;
        }

        if (typeof IntersectionObserver === 'undefined') {
            setVisibleCount(details.length);
            return;
        }

        const sentinel = sentinelRef.current;

        if (!sentinel) {
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    setVisibleCount((current) =>
                        Math.min(current + DETAIL_BATCH_SIZE, details.length)
                    );
                }
            },
            { root: sentinel.parentElement, rootMargin: '120px' }
        );

        observer.observe(sentinel);

        return () => {
            observer.disconnect();
        };
    }, [details.length, visibleCount]);

    const slice = details.slice(0, visibleCount);
    const headersRendered = new Set<string>();

    return (
        <div className="flex flex-col">
            {slice.map((detail, index) => {
                const showGroupHeader = !headersRendered.has(detail.tableId);
                if (showGroupHeader) {
                    headersRendered.add(detail.tableId);
                }

                const tableTotal = tableTotals.get(detail.tableId) ?? 0;

                return (
                    <React.Fragment key={detail.detailId}>
                        {index > 0 ? <Separator /> : null}
                        {showGroupHeader ? (
                            <h3
                                className="sticky top-0 z-[1] border-b border-border/60 bg-popover p-2 text-sm leading-5"
                                data-testid={`export-check-omission-table-group-${detail.tableId}`}
                            >
                                <span className="font-semibold text-foreground">
                                    {detail.qualifiedTableName}
                                </span>
                                <span className="font-normal text-muted-foreground">
                                    {' '}
                                    ({tableTotal})
                                </span>
                            </h3>
                        ) : null}
                        <article
                            className="flex flex-col gap-1 px-2 py-2.5"
                            data-testid={`export-check-omission-detail-${detail.detailId}`}
                        >
                            <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-5 text-foreground">
                                {detail.expression}
                            </pre>
                            <p className="text-xs leading-5 text-muted-foreground">
                                {checkOmissionDetailReasonMessage(
                                    t,
                                    detail.reason,
                                    detail.missingFieldNames
                                )}
                            </p>
                        </article>
                    </React.Fragment>
                );
            })}
            {visibleCount < details.length ? (
                <div ref={sentinelRef} className="h-px shrink-0" aria-hidden />
            ) : null}
        </div>
    );
};
