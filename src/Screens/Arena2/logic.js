export function getArenaBattleTypes(arenaBattleTypes, lang) {
    const renderedArr = [];
    arenaBattleTypes.map(battleType => {
        renderedArr.push({
            id: battleType.type,
            type: battleType.type,
            name: battleType[lang + "_name"] ?? battleType["en_name"],
            description: battleType[lang + "_description"] ?? battleType["en_description"],
        });
    });
    return renderedArr;
}

export function getArenaAttackTypes(arenaAttackTypes, lang) {
    const renderedArr = [];
    arenaAttackTypes.map(battleType => {
        renderedArr.push({
            id: battleType.type,
            name: battleType[lang + "_name"] ?? battleType["en_name"],
            description: battleType[lang + "_description"] ?? battleType["en_description"],
        });
    });
    return renderedArr;
}
