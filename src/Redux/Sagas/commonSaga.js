import {call, delay, put, select, takeLatest} from "redux-saga/effects";

import {commonApis} from "../../Apis";
import * as $ from "../Actions/actionTypes";
import {authActions, commonActions} from "../Actions";
import {showToast} from "../../Helpers/globalFunctions";
import {changeMap} from "../../Apis/authApis";

function* getArenaBattles() {
    try {
        const res = yield call(commonApis.getArenaBattles);
        const {battles, attendees, battle_types, arena_attack_types} = res.data;
        yield put(
            commonActions.setArenaBattles(battles, attendees, battle_types, arena_attack_types),
        );
    } catch (e) {}
}

function* getArenaBattleDetail(action) {
    try {
        const battle_id = action.payload;
        const res = yield call(commonApis.getArenaBattleDetail, battle_id);
        const {battle_messages, heroes, battle, bets, my_hero} = res.data;

        yield put(
            commonActions.setArenaBattleDetail(battle_messages, heroes, battle, bets, my_hero),
        );
        yield put(commonActions.setArenaMessagesLoading(false));

        if (battle.status === 1) {
            yield triggerArenaTimer();
        }
    } catch (e) {}
}

function* triggerArenaTimer() {
    try {
        const arenaTimer = yield select(state => state.commonReducer.arenaTimer);
        if (arenaTimer && arenaTimer > 0) {
            yield put(commonActions.setArenaTimer(arenaTimer - 1));
            yield delay(1100);
            yield call(triggerArenaTimer);
        } else if (arenaTimer < 1) {
            const arenaBattle = yield select(state => state.commonReducer.arenaBattle);
            yield put(commonActions.setArenaTimer(null));
            yield put(commonActions.setArenaMessagesLoading(true));
            yield put(commonActions.getArenaBattleDetail(arenaBattle.id));
        } else {
        }
    } catch (e) {}
}

function* joinArena(action) {
    try {
        const type = action.payload;
        const res = yield call(commonApis.joinArena, type);
        const {result} = res.data;
        showToast(result);
    } catch (e) {}
}

function* getAnnouncements() {
    try {
        const res = yield call(commonApis.getAnnouncements);
        yield put(commonActions.setAnnouncements(res.data));
    } catch (e) {}
}

function* viewAnnouncement(action) {
    try {
        const announcementId = action.payload;
        yield call(commonApis.viewAnnouncement, announcementId);
    } catch (e) {}
}

function* voteAnnouncement(action) {
    try {
        const {announcementId, vote} = action;
        yield call(commonApis.voteAnnouncement, announcementId, vote);
        yield getAnnouncements;
    } catch (e) {}
}

function* getEmbargoes() {
    try {
        const {data} = yield call(commonApis.getEmbargoes);
        yield put(commonActions.setEmbargoes(data));
    } catch (e) {}
}

function* startEmbargo(action) {
    try {
        const {target_id, duration, price} = action;
        const {data} = yield call(commonApis.startEmbargo, target_id, duration, price);
        if (data.message) {
            showToast(data.message);
        } else {
            showToast(data.result);
            yield put(authActions.refresh());
            yield call(getEmbargoes);
        }
    } catch (e) {}
}

function* cancelEmbargo(action) {
    try {
        const embargo_id = action.payload;
        const {data} = yield call(commonApis.cancelEmbargo, embargo_id);
        if (data.message) {
            yield put(authActions.showHomeAlert("", data.message));
        } else {
            yield put(authActions.showHomeAlert("", data.result));
            yield call(getEmbargoes);
        }
    } catch (e) {}
}

function* convertCoinToEcoInfluence(action) {
    try {
        const amount = action.payload;
        const {data} = yield call(commonApis.convertCoinToEcoInfluence, amount);
        if (data.message) {
            yield put(authActions.showHomeAlert("", data.message));
        } else {
            yield put(authActions.showHomeAlert("", data.result));
            yield put(authActions.refresh());
            yield delay(500);
            yield call(getEmbargoes);
        }
    } catch (e) {}
}

function* cancelTraining(action) {
    try {
        const {id, amount} = action;
        const {data} = yield call(commonApis.cancelUnitTraining, id, amount);
        if (data.message) {
            yield put(authActions.showHomeAlert("", data.message));
        } else {
            yield put(authActions.showHomeAlert("", data.result));
            yield put(authActions.refresh());
        }
    } catch (e) {}
}

function* finishUnitTraining(action) {
    try {
        const id = action.payload;
        const {data} = yield call(commonApis.finishUnitTraining, id);
        if (data.message) {
            yield put(authActions.showHomeAlert("", data.message));
        } else {
            yield put(authActions.showHomeAlert("", data.result));
            yield put(authActions.refresh());
        }
    } catch (e) {}
}

function* finishResearch(action) {
    try {
        const id = action.payload;
        const {data} = yield call(commonApis.finishResearch, id);
        if (data.message) {
            yield put(authActions.showHomeAlert("", data.message));
        } else {
            yield put(authActions.showHomeAlert("", data.result));
            yield put(authActions.refresh());
        }
    } catch (e) {}
}

function* callAllUnitsBackFromCityDeployment(action) {
    try {
        const city_id = action.payload;
        yield call(commonApis.callAllUnitsBackFromCityDeployment, city_id);
        yield put(authActions.refresh());
    } catch (e) {}
}

function* callAllUnitsBackFromSpot(action) {
    try {
        const city_id = action.payload;
        yield call(commonApis.callAllUnitsBackFromSpot, city_id);
        yield put(authActions.refresh());
    } catch (e) {}
}

function* searchUser(action) {
    try {
        const name = yield select(state => state.commonReducer.searchUserText);
        const {data} = yield call(commonApis.searchUser, action.payload ? action.payload : name);
        yield put(commonActions.setSearchedUsers(data));
    } catch (e) {
        console.warn(e);
    }
}

function* getEmeraldAfterSurvey(action) {
    try {
        const {points} = action;
        yield delay(500);
        yield call(commonApis.getEmeraldAfterSurvey, points);
    } catch (e) {}
}

function* setArenaNextMove(action) {
    try {
        const {moveType, battleId} = action;
        const {data} = yield call(commonApis.setArenaNextMove, moveType, battleId);
        const {result, message} = data;
        const lastMessage = result ? result : message;
        yield put(commonActions.showArenaDetailAlert(true, lastMessage));
        if (result) {
            yield call(getArenaBattleDetail, {
                payload: battleId,
            });
        }
    } catch (e) {}
}

function* putBetOnArena(action) {
    try {
        const {winnerId, battleId, betAmount} = action;
        const {data} = yield call(commonApis.putBetOnArenaBattle, winnerId, battleId, betAmount);
        const {result, message} = data;
        const lastMessage = result ? result : message;
        showToast(lastMessage);
        if (result) {
            yield call(getArenaBattleDetail, {
                payload: battleId,
            });
        }
    } catch (e) {}
}

function* switchItemProduction(action) {
    try {
        const {city_id, item_id} = action;
        const {data} = yield call(commonApis.switchItemProduction, city_id, item_id);
        if (data.result) {
            yield put(authActions.showHomeAlert("", data.result));
        }
        yield put(authActions.refresh());
    } catch (e) {}
}

function* getOverviewMaps() {
    try {
        const {data} = yield call(commonApis.getOverviewMaps);
        yield put(commonActions.setOverviewMaps(data));
    } catch (e) {}
}

function* getSeasonWinners() {
    try {
        const {data} = yield call(commonApis.getSeasonWinners);
        yield put(commonActions.setSeasonWinners(data));
        if (data.length > 0) {
            const timers = [...data.map(each => each.end_date_as_seconds)];
            yield put(commonActions.setSeasonTimers(timers));
            yield call(startTimers);
        }
    } catch (e) {}
}

function* startTimers() {
    try {
        const seasonTimeouts = yield select(state => state.commonReducer.seasonTimeouts);
        yield delay(1000);
        const newTimers = [...seasonTimeouts];
        let repeatTimer = 0;
        newTimers.forEach((timer, i) => {
            let newTime = timer - 1;
            newTime = newTime < 1 ? 0 : newTime;
            newTimers[i] = newTime;
            if (newTime > 0) {
                repeatTimer++;
            }
        });
        yield put(commonActions.setSeasonTimers(newTimers));
        if (repeatTimer > 0) {
            yield call(startTimers);
        }
    } catch (e) {}
}

const commonSaga = [
    takeLatest($.GET_ARENA_BATTLES, getArenaBattles),
    takeLatest($.GET_ARENA_BATTLE_DETAIL, getArenaBattleDetail),
    takeLatest($.JOIN_ARENA, joinArena),
    takeLatest($.GET_ANNOUNCEMENTS, getAnnouncements),
    takeLatest($.VOTE_ANNOUNCEMENT, voteAnnouncement),
    takeLatest($.VIEW_ANNOUNCEMENT, viewAnnouncement),
    takeLatest($.GET_EMBARGOES, getEmbargoes),
    takeLatest($.START_EMBARGO, startEmbargo),
    takeLatest($.CANCEL_EMBARGO, cancelEmbargo),
    takeLatest($.CONVERT_COIN_TO_ECO_INFLUENCE, convertCoinToEcoInfluence),
    takeLatest($.CANCEL_UNIT_TRAINING, cancelTraining),
    takeLatest($.FINISH_UNIT_TRAINING, finishUnitTraining),
    takeLatest($.FINISH_RESEARCH, finishResearch),
    takeLatest($.CALL_ALL_UNITS_BACK_FROM_CITY_DEPLOYMENT, callAllUnitsBackFromCityDeployment),
    takeLatest($.CALL_ALL_UNITS_BACK_FROM_SPOT, callAllUnitsBackFromSpot),
    takeLatest($.SEARCH_USER, searchUser),
    takeLatest($.GET_EMERALD_AFTER_SURVEY, getEmeraldAfterSurvey),
    takeLatest($.SET_ARENA_NEXT_MOVE, setArenaNextMove),
    takeLatest($.PUT_BET_ON_ARENA, putBetOnArena),
    takeLatest($.SWITCH_ITEM_PRODUCTION, switchItemProduction),
    takeLatest($.GET_OVERVIEW_MAPS, getOverviewMaps),
    takeLatest($.GET_SEASON_WINNERS, getSeasonWinners),
];

export default commonSaga;
