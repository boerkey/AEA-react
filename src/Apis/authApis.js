import {aeaAxios} from "../Helpers";

export function refresh() {
    return aeaAxios.post("refresh");
}

export function getHero() {
    return aeaAxios.get("get_hero");
}

export function changeHeroImage(img_url) {
    return aeaAxios.post("change_hero_image", {
        img_url,
    });
}

export function createHero(name, perk, image) {
    return aeaAxios.post("create_hero", {
        name,
        perk,
        img_url: image,
    });
}

export function saveHeroSkills(skills, usedSkillPoints, usedEmpireSkillPoints) {
    return aeaAxios.post("save_hero_skills", {
        health_lvl: skills[0],
        damage_lvl: skills[1],
        armor_lvl: skills[2],
        hit_rate_lvl: skills[3],
        crit_rate_lvl: skills[4],
        dodge_rate_lvl: skills[5],
        empire_atk_lvl: skills[6],
        empire_def_lvl: skills[7],
        empire_prod_lvl: skills[8],
        used_empire_skill_points: usedEmpireSkillPoints,
        used_skill_points: usedSkillPoints,
    });
}

export function renewHeroStats(renew_type) {
    return aeaAxios.post("renew_hero_stats", {
        renew_type,
    });
}

export function getApi(url) {
    return aeaAxios.get(url);
}

export function getProduction(city_id) {
    return aeaAxios.post("get_production", {city_id});
}

export function getCurrentMap(cor_x, cor_y) {
    return aeaAxios.post("get_current_map", {
        cor_x,
        cor_y,
    });
}

export function changeMap(direction, cor_x, cor_y) {
    return aeaAxios.post("get_map", {
        direction,
        cor_x,
        cor_y,
    });
}
