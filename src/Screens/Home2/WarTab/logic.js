export const getPowerDiffRate = (me, enemy, maxDiffRate, number = false, toFixed = 2) => {
    let myPower = me.eco_influence;
    let enemyPower = enemy.eco_influence === 0 ? 1 : enemy.eco_influence;

    let diffRate = (myPower / enemyPower).toFixed(toFixed);
    if (!number) {
        diffRate = diffRate > maxDiffRate ? `+${maxDiffRate}x` : diffRate + "x";
        return diffRate;
    }
    return diffRate;
};

export function getPressureRate(user, enemy, gameValues, powerDiff = null, toFixed = 2) {
    let pressureRate;

    const reqRateForMaxEmbargo = gameValues.req_rate_for_max_embargo;

    const midEmbargoDropEffectRate = gameValues.mid_embargo_drop_effect_rate;
    const maxEmbargoDropEffectRate = gameValues.max_embargo_drop_effect_rate;
    const ratePerOneAboveMid =
        (maxEmbargoDropEffectRate - midEmbargoDropEffectRate) / (reqRateForMaxEmbargo - 1);
    const ratePerOneBelowMid = midEmbargoDropEffectRate;

    const powerDiffRate = powerDiff
        ? powerDiff
        : getPowerDiffRate(user, enemy, gameValues.req_rate_for_max_embargo, true, toFixed);

    if (powerDiffRate >= gameValues.req_rate_for_max_embargo) {
        pressureRate = gameValues.max_embargo_drop_effect_rate;
    } else if (powerDiffRate > 1 && powerDiffRate < reqRateForMaxEmbargo) {
        pressureRate = (powerDiffRate - 1) * ratePerOneAboveMid + midEmbargoDropEffectRate;
    } else {
        pressureRate = ratePerOneBelowMid * powerDiffRate;
    }

    return pressureRate.toFixed(toFixed);
}

export function getReqCoinToStartEmbargo(user_1, user_2, gameValues) {
    return (
        (user_1.eco_influence + user_2.eco_influence) /
        2 /
        gameValues.req_coin_divider_for_embargo
    ).toFixed(0);
}
