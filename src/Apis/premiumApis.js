import {aeaAxios} from "../Helpers";

export function getBoosts() {
    return aeaAxios.get("get_boosts");
}
