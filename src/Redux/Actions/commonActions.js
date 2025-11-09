import * as $ from "../Actions/actionTypes";
import {
    PUT_BET_ON_ARENA,
    SET_ARENA_BATTLE_DETAIL_LOADING,
    SET_ARENA_NEXT_MOVE,
    SET_ARENA_TIMER,
    SHOW_ARENA_DETAIL_ALERT,
} from "./actionTypes";

export function setCreateHeroLoading(bool) {
    return {
        type: $.SET_CREATE_HERO_LOADING,
        payload: bool,
    };
}

export function setCreateHeroAlert(text, bool, prompt = false) {
    return {
        type: $.SET_CREATE_HERO_ALERT,
        text,
        bool,
        prompt,
    };
}

export function joinArena(type) {
    return {
        type: $.JOIN_ARENA,
        payload: type,
    };
}

export function showArenaAlert(show, message = "") {
    return {
        type: $.SHOW_ARENA_ALERT,
        show,
        message,
    };
}
export function showArenaDetailAlert(show, message = "") {
    return {
        type: $.SHOW_ARENA_DETAIL_ALERT,
        show,
        message,
    };
}

export function getArenaBattles() {
    return {
        type: $.GET_ARENA_BATTLES,
    };
}

export function setArenaBattles(battles, attendees, arenaBattleTypes, arenaAttackTypes) {
    return {
        type: $.SET_ARENA_BATTLES,
        battles,
        attendees,
        arenaBattleTypes,
        arenaAttackTypes,
    };
}

export function getArenaBattleDetail(battle_id) {
    return {
        type: $.GET_ARENA_BATTLE_DETAIL,
        payload: battle_id,
    };
}
export function setArenaBattleDetail(battleMessages, heroes, battle, bets, myHero) {
    return {
        type: $.SET_ARENA_BATTLE_DETAIL,
        battleMessages,
        heroes,
        battle,
        bets,
        myHero,
    };
}

export function setArenaMessagesLoading(bool) {
    return {
        type: $.SET_ARENA_MESSAGES_LOADING,
        payload: bool,
    };
}

export function renewHeroStats(renewType) {
    return {
        type: $.RENEW_HERO_STATS,
        payload: renewType,
    };
}

export function getAnnouncements() {
    return {
        type: $.GET_ANNOUNCEMENTS,
    };
}

export function viewAnnouncement(announcementId) {
    return {
        type: $.VIEW_ANNOUNCEMENT,
        payload: announcementId,
    };
}

export function setAnnouncements(announcements) {
    return {
        type: $.SET_ANNOUNCEMENTS,
        payload: announcements,
    };
}

export function voteAnnouncement(announcementId, vote) {
    return {
        type: $.VOTE_ANNOUNCEMENT,
        announcementId,
        vote,
    };
}

export function getEmbargoes() {
    return {
        type: $.GET_EMBARGOES,
    };
}

export function startEmbargo(target_id, duration, price) {
    return {
        type: $.START_EMBARGO,
        target_id,
        duration,
        price,
    };
}

export function cancelEmbargo(embargo_id) {
    return {
        type: $.CANCEL_EMBARGO,
        payload: embargo_id,
    };
}

export function setEmbargoes(data) {
    return {
        type: $.SET_EMBARGOES,
        payload: data,
    };
}

export function convertCoinToEcoInfluence(amount) {
    return {
        type: $.CONVERT_COIN_TO_ECO_INFLUENCE,
        payload: amount,
    };
}

export function cancelUnitTraining(id, amount) {
    return {
        type: $.CANCEL_UNIT_TRAINING,
        id,
        amount,
    };
}

export function finishUnitTraining(id) {
    return {
        type: $.FINISH_UNIT_TRAINING,
        payload: id,
    };
}

export function finishResearch(id) {
    return {
        type: $.FINISH_RESEARCH,
        payload: id,
    };
}

export function callAllUnitsBackFromSpot(city_id) {
    return {
        type: $.CALL_ALL_UNITS_BACK_FROM_SPOT,
        payload: city_id,
    };
}

export function callAllUnitsBackFromCityDeployment(city_id) {
    return {
        type: $.CALL_ALL_UNITS_BACK_FROM_CITY_DEPLOYMENT,
        payload: city_id,
    };
}

export function searchUser(name) {
    return {
        type: $.SEARCH_USER,
        payload: name,
    };
}

export function setSearchedUsers(users) {
    return {
        type: $.SET_SEARCHED_USERS,
        payload: users,
    };
}

export function setSearchText(text) {
    return {
        type: $.SET_SEARCH_TEXT,
        payload: text,
    };
}

export function getEmeraldAfterSurvey(points) {
    return {
        type: $.GET_EMERALD_AFTER_SURVEY,
        points,
    };
}

export function setEventTimers(eventTimers) {
    return {
        type: $.SET_EVENT_TIMERS,
        payload: eventTimers,
    };
}

export function setArenaNextMove(moveType, battleId) {
    return {
        type: SET_ARENA_NEXT_MOVE,
        moveType,
        battleId,
    };
}

export function setArenaTimer(timer) {
    return {
        type: SET_ARENA_TIMER,
        payload: timer,
    };
}

export function putBetOnArena(winnerId, battleId, betAmount) {
    return {
        type: PUT_BET_ON_ARENA,
        winnerId,
        battleId,
        betAmount,
    };
}

export function setArenaBattleDetailLoading(isLoading) {
    return {
        type: SET_ARENA_BATTLE_DETAIL_LOADING,
        payload: isLoading,
    };
}

export function switchItemProduction(city_id, item_id, selectedCityIndex) {
    return {
        type: $.SWITCH_ITEM_PRODUCTION,
        city_id,
        item_id,
        selectedCityIndex,
    };
}

export function getOverviewMaps() {
    return {
        type: $.GET_OVERVIEW_MAPS,
    };
}

export function setOverviewMaps(maps) {
    return {
        type: $.SET_OVERVIEW_MAPS,
        payload: maps,
    };
}

export function showWarsModal(show) {
    return {
        type: $.SHOW_WARS_MODAL,
        payload: show,
    };
}

export function getSeasonWinners() {
    return {
        type: $.GET_SEASON_WINNERS,
    };
}

export function setSeasonWinners(winners) {
    return {
        type: $.SET_SEASON_WINNERS,
        payload: winners,
    };
}

export function setSeasonTimers(timers) {
    return {
        type: $.SET_SEASON_TIMERS,
        payload: timers,
    };
}
