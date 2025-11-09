import {aeaAxios} from "../Helpers";

export function getConstantWars(cor_x, cor_y) {
    return aeaAxios.get("get_constant_wars", {params: {cor_x, cor_y}});
}

export function startConstantWar(details) {
    return aeaAxios.post("start_constant_war", details);
}

export function sendUnitsToWar(details) {
    return aeaAxios.post("send_units_to_constant_war", details);
}

export function callUnitsBack(war_id, ids) {
    return aeaAxios.post("call_units_back_from_constant_war", {
        war_id,
        ids,
    });
}

export function startPopulationCombat(populations, combat_goal, city_id, cor_x, cor_y, cor_z) {
    return aeaAxios.post("population_combat", {
        populations,
        combat_goal,
        city_id,
        cor_x,
        cor_y,
        cor_z,
    });
}

export function startUnitCombat(units, combat_goal, city_id, cor_x, cor_y, cor_z) {
    return aeaAxios.post("unit_combat", {
        units,
        combat_goal,
        city_id,
        cor_x,
        cor_y,
        cor_z,
    });
}
