export const queueableOperationIds = (
    ids: readonly string[],
    userEditedIds: ReadonlySet<string>,
    remoteSyncActive: boolean
): string[] => {
    if (!remoteSyncActive) {
        return [...ids];
    }

    return ids.filter((id) => userEditedIds.has(id));
};
