import { useCallback, useEffect, useMemo } from 'react';
import { tagTargetTypes, type TagTargetType } from '@/lib/domain/diagram-tag';
import { useCanvas } from '@/hooks/use-canvas';
import { useChartDB } from '@/hooks/use-chartdb';
import type { DBTable } from '@/lib/domain/db-table';
import type { DBRelationship } from '@/lib/domain/db-relationship';

export const canvasTagSelectorTargetKey = (
    targetType: TagTargetType,
    targetId: string
): string => `${targetType}:${targetId}`;

export const isCanvasTagSelectorTargetKey = (
    value: string
): value is `${TagTargetType}:${string}` => {
    const separatorIndex = value.indexOf(':');
    if (separatorIndex <= 0) {
        return false;
    }

    const targetType = value.slice(0, separatorIndex);
    return (tagTargetTypes as readonly string[]).includes(targetType);
};

const isCanvasTagTargetValid = (
    targetType: TagTargetType,
    targetId: string,
    tables: DBTable[],
    relationships: DBRelationship[]
): boolean => {
    if (targetType === 'table') {
        return tables.some((table) => table.id === targetId);
    }

    if (targetType === 'field') {
        return tables.some((table) =>
            table.fields.some((field) => field.id === targetId)
        );
    }

    return relationships.some((relationship) => relationship.id === targetId);
};

export const useCanvasTagSelectorTarget = (
    targetType: TagTargetType,
    targetId: string
) => {
    const { activeCanvasTagSelector, setActiveCanvasTagSelector } = useCanvas();
    const { tables, relationships } = useChartDB();

    const targetKey = useMemo(
        () => canvasTagSelectorTargetKey(targetType, targetId),
        [targetType, targetId]
    );
    const open = activeCanvasTagSelector === targetKey;

    const setOpen = useCallback(
        (nextOpen: boolean) => {
            if (nextOpen) {
                setActiveCanvasTagSelector(targetKey);
                return;
            }

            setActiveCanvasTagSelector((current) =>
                current === targetKey ? null : current
            );
        },
        [setActiveCanvasTagSelector, targetKey]
    );

    const toggle = useCallback(() => {
        setActiveCanvasTagSelector((current) =>
            current === targetKey ? null : targetKey
        );
    }, [setActiveCanvasTagSelector, targetKey]);

    useEffect(() => {
        if (activeCanvasTagSelector !== targetKey) {
            return;
        }

        const valid = isCanvasTagTargetValid(
            targetType,
            targetId,
            tables,
            relationships
        );

        if (!valid) {
            setActiveCanvasTagSelector((current) =>
                current === targetKey ? null : current
            );
        }
    }, [
        activeCanvasTagSelector,
        relationships,
        setActiveCanvasTagSelector,
        tables,
        targetId,
        targetKey,
        targetType,
    ]);

    return { open, setOpen, toggle, targetKey };
};
