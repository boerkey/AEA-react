import {aeaAxios} from "../Helpers";

export function reviewApp() {
    return aeaAxios.post("review_app");
}

export function getGameValues() {
    return aeaAxios.get("get_game_values");
}

export function getArenaBattles() {
    return aeaAxios.get("get_arena_battles");
}

export function getArenaBattleDetail(battle_id) {
    return aeaAxios.get("get_arena_battle_detail", {params: {battle_id}});
}

export function joinArena(type) {
    return aeaAxios.post("join_arena", {
        type,
    });
}

export function getAnnouncements() {
    return aeaAxios.get("get_announcements");
}

export function viewAnnouncement(announcement_id) {
    return aeaAxios.post("view_announcement", {
        announcement_id,
    });
}

export function voteAnnouncement(announcement_id, vote) {
    return aeaAxios.post("vote_announcement", {
        announcement_id,
        vote,
    });
}

export function getEmbargoes() {
    return aeaAxios.get("get_embargoes");
}

export function convertCoinToEcoInfluence(amount) {
    return aeaAxios.post("convert_coin_to_eco_influence", {
        amount,
    });
}

export function cancelUnitTraining(id, amount) {
    return aeaAxios.post("cancel_unit_training", {
        id,
        amount,
    });
}

export function finishUnitTraining(id) {
    return aeaAxios.post("finish_unit_training", {
        id,
    });
}

export function finishResearch(id) {
    return aeaAxios.post("finish_research", {
        id,
    });
}

export function callAllUnitsBackFromCityDeployment(city_id) {
    return aeaAxios.post("call_all_units_back_from_city_deployment", {
        city_id,
    });
}

export function callAllUnitsBackFromSpot(city_id) {
    return aeaAxios.post("call_all_units_back_from_spot", {
        city_id,
    });
}

export function searchUser(name) {
    return aeaAxios.post("search_user", {
        name,
    });
}

export function startEmbargo(target_id, duration, price) {
    return aeaAxios.post("start_embargo", {
        target_id,
        duration,
        price,
    });
}

export function cancelEmbargo(embargo_id) {
    return aeaAxios.post("cancel_embargo", {
        embargo_id,
    });
}

export function getEvents() {
    return aeaAxios.get("get_events");
}

export function joinEvent(event_id) {
    return aeaAxios.post("join_event", {
        event_id,
    });
}

export function getEmeraldAfterSurvey(points) {
    return aeaAxios.post("get_emerald_after_survey", {
        points,
    });
}

export function setArenaNextMove(type, battle_id) {
    return aeaAxios.post("set_arena_next_move", {
        type,
        battle_id,
    });
}

export function putBetOnArenaBattle(winner_id, battle_id, bet_amount) {
    return aeaAxios.post("put_bet_on_arena_battle", {
        winner_id,
        battle_id,
        bet_amount,
    });
}

export function switchItemProduction(city_id, item_id) {
    return aeaAxios.post("switch_item_production", {
        city_id,
        item_id,
    });
}

export function getOverviewMaps() {
    return aeaAxios.get("get_overview_maps");
}

export function getHeroes(sort_by = "level") {
    return aeaAxios.get("get_heroes", {
        params: {sort_by},
    });
}

export function getSeasonWinners() {
    return aeaAxios.get("get_season_winners");
}
