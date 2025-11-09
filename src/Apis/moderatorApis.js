import {aeaAxios} from "../Helpers";

export function assignRole(name, role) {
    return aeaAxios.post("assign_role", {
        name,
        role,
    });
}

export function resetUserDetails(name, reset_name, reset_pp, reset_city_names) {
    return aeaAxios.post("reset_user_details", {
        name,
        reset_pp,
        reset_name,
        reset_city_names,
    });
}

export function resetHeroDetails(name, reset_name, reset_pp) {
    return aeaAxios.post("reset_hero_details", {
        name,
        reset_pp,
        reset_name,
    });
}

export function unmuteUser(name) {
    return aeaAxios.post("unmute_user", {
        name,
    });
}
