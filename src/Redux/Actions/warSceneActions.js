import * as $ from "./actionTypes";

export function setCombatUnitsAndPopulations(values) {
    return {
        type: $.SET_COMBAT_UNITS_AND_POPULATIONS,
        payload: values,
    };
}
