import {aeaAxios} from "../Helpers";

export function getCraftingData() {
    return aeaAxios.get("get_crafting_data");
}

export function chooseCrafting(type) {
    return aeaAxios.post("choose_crafting", {
        type,
    });
}

export function changeCrafting(type) {
    return aeaAxios.post("change_crafting", {
        type,
    });
}

export function craft() {
    return aeaAxios.post("craft");
}
