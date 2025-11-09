import {call, delay, put, select, takeLatest, takeEvery} from "redux-saga/effects";
import * as $ from "../Actions/actionTypes";

import {authApis} from "../../Apis";
import {authActions, commonActions} from "../Actions";
import {globalFunctions} from "../../Helpers";
import {navigate} from "../../Helpers/navigator";
import {showToast} from "../../Helpers/globalFunctions";

function* refresh(action) {
    try {
        const {title, text, combatLoading, registering, navigation} = action;
        if (title || text) {
            yield put(authActions.setHomePageLoading(true));
        }
        yield put(authActions.setHomePageRefreshing(true));
        let res = yield call(authApis.refresh);
        let data = res.data;

        if (data.user) {
            if (registering) {
                yield put(authActions.setRegistering(false));
            }
            yield put(authActions.saveUser(data));
            yield put(authActions.setMessages(data.user.notifications.my_notifications));
            if (combatLoading) {
                yield put(authActions.setCombatLoading(false));
            }

            yield delay(200);
            if (title || text) {
                yield put(authActions.setHomePageLoading(false));
                yield put(authActions.showHomeAlert(title, text));
            }
            navigation && navigate("Home");
            if (data.user?.crafting) {
                yield put(
                    authActions.setCraftCounter(data.user.crafting.left_seconds_til_next_craft),
                );
            }
            yield call(triggerCraftCounter);
        } else {
            yield put({
                type: "RESET_USER",
            });
            navigate("Login");
        }
    } catch (e) {
        navigate("Login");
    }
}

function* triggerCraftCounter() {
    try {
        const user = yield select(state => state.authReducer.user);
        const craftCounter = yield select(state => state.authReducer.craftCounter);
        if (user.crafting) {
            if (craftCounter > 0) {
                yield put(authActions.setCraftCounter(craftCounter - 1));
                yield delay(1005);
                yield call(triggerCraftCounter);
            } else {
            }
        }
    } catch (e) {}
}

function* getHero() {
    try {
        let result = yield call(authApis.getHero);
        yield put(authActions.setHero(result.data));
    } catch (e) {}
}

function* changeHeroImage(action) {
    try {
        const uri = action.payload;
        const img_url = yield call(globalFunctions.uploadImageToFirebase, uri);
        yield call(authApis.changeHeroImage, img_url);
        yield getHero();
    } catch (e) {}
}

function* createHero(action) {
    try {
        yield put(commonActions.setCreateHeroLoading(true));
        const {name, perk, image} = action;
        let firebaseImage = null;
        if (image !== "") {
            firebaseImage = yield call(globalFunctions.uploadImageToFirebase, image);
        }
        const res = yield call(authApis.createHero, name, perk, firebaseImage);
        const data = res.data;
        if (data.message) {
            showToast(data.message);
        } else {
            showToast(data.result);
            yield delay(1000);
            yield call(getHero);
        }
        yield put(commonActions.setCreateHeroLoading(false));
    } catch (e) {
        yield put(commonActions.setCreateHeroLoading(false));
    }
}

function* saveSkillPoints(action) {
    try {
        const {skills, usedSkillPoints, usedEmpireSkillPoints} = action;
        yield delay(1000);
        const result = yield call(
            authApis.saveHeroSkills,
            skills,
            usedSkillPoints,
            usedEmpireSkillPoints,
        );
        const data = result.data;
        showToast(data.result);
        yield call(getHero);
    } catch (e) {}
}

function* renewStats(action) {
    try {
        const renewType = action.payload;
        const res = yield call(authApis.renewHeroStats, renewType);
        const {message, result, hero} = res.data;
        if (message) {
            showToast(message);
        }
        if (result) {
            showToast(result);
            yield put(authActions.setHero(hero));
        }
    } catch (e) {}
}

function* getDataFromApi(action) {
    try {
        const apiUrl = action.payload;
        const {data} = yield call(authApis.getApi, apiUrl);

        switch (apiUrl) {
            case "get_stock_market":
                {
                    yield put(authActions.setStockMarket(data));
                }
                break;
            case "get_buildings":
                {
                    yield put(authActions.setBuildings(data));
                }
                break;
            case "get_researches":
                {
                    yield put(authActions.setResearches(data));
                }
                break;
            case "get_population_data":
                {
                    yield put(authActions.setPopulationData(data));
                }
                break;
        }
    } catch (error) {
        console.error(error);
    }
}

function* getProduction(action) {
    try {
        const cityId = action.payload;
        const {data} = yield call(authApis.getProduction, cityId);
        yield put(authActions.setProduction(data));
    } catch (e) {
        console.error(e);
    }
}

function* getCurrentMap(action) {
    try {
        const {cor_x, cor_y} = action;
        const {user, selectedCity} = yield select(state => state.authReducer);
        const {data} = yield call(
            authApis.getCurrentMap,
            cor_x ? cor_x : user.cities[selectedCity].cor_x,
            cor_y ? cor_y : user.cities[selectedCity].cor_y,
        );
        yield put(authActions.setMaps(data));
    } catch (e) {
        console.log(e);
    }
}

function* changeMap(action) {
    try {
        const {direction, cor_x, cor_y} = action;
        const {data} = yield call(authApis.changeMap, direction, cor_x, cor_y);
        yield put(authActions.setMaps(data));
    } catch (e) {}
}

const authSaga = [
    takeLatest("REFRESH", refresh),
    takeLatest($.GET_HERO, getHero),
    takeLatest($.CREATE_HERO, createHero),
    takeLatest($.SAVE_SKILL_POINTS, saveSkillPoints),
    takeLatest($.CHANGE_HERO_IMAGE, changeHeroImage),
    takeLatest($.RENEW_HERO_STATS, renewStats),
    takeEvery($.GET_DATA_FROM_API, getDataFromApi),
    takeLatest($.GET_PRODUCTION, getProduction),
    takeLatest($.GET_CURRENT_MAP, getCurrentMap),
    takeLatest($.CHANGE_MAP, changeMap),
];

export default authSaga;
