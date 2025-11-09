export const UPGRADE_TYPES = {
    BUILDING: 1,
    RESEARCH: 2,
    UNIT_TRAINING: 3,
    PATIENCE: 4,
};

export function getOperations(upgActions, type) {
    return upgActions.filter(upgAction => upgAction.type === type);
}
