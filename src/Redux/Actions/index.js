import * as authActions from "./authActions";
import * as notificationActions from "./notificationActions";
import * as commonActions from "./commonActions";
import * as uiActions from "./uiActions";
import * as warSceneActions from "./warSceneActions";

export default function mapDispatchToProps(dispatch) {
    return {
        // AUTH //
        refresh: (
            title = null,
            text = null,
            combatLoading = null,
            registering = null,
            navigation = null,
        ) => dispatch({type: "REFRESH", title, text, combatLoading, registering, navigation}),

        showHomeAlert: (title, text) => dispatch(authActions.showHomeAlert(title, text)),

        setHomePageLoading: bool => dispatch(authActions.setHomePageLoading(bool)),

        changeHomeView: (view, bool = true) => dispatch(authActions.changeHomeView(view, bool)),

        hideHomeAlert: () => dispatch(authActions.hideHomeAlert()),

        saveUser: (user, details, gameDetails) =>
            dispatch({type: "SAVE_USER", payload: user, details: details, gameDetails}),

        saveGameData: (buildings, researches, population_data) =>
            dispatch({
                type: "SAVE_GAME_DATA",
                payload: buildings,
                researches: researches,
                population_data: population_data,
            }),

        firstRegister: (user, location_data, gameDetails) =>
            dispatch({
                type: "FIRST_REGISTER",
                payload: user,
                location_data: location_data,
                gameDetails,
            }),

        setMaps: maps => dispatch({type: "SET_MAPS", payload: maps}),

        setLocationData: (location_data, servers_info) =>
            dispatch({
                type: "SET_LOCATION_DATA",
                payload: location_data,
                servers_info: servers_info,
            }),

        setLanguage: lang => dispatch({type: "SET_LANGUAGE", payload: lang}),

        setOverviewMap: map => dispatch({type: "SET_OVERVIEW_MAP", payload: map}),

        reset: () => dispatch({type: "RESET"}),

        changeHomeData: (name, value) => dispatch(authActions.changeHomeData(name, value)),

        setRegistering: bool => dispatch(authActions.setRegistering(bool)),

        setAds: (iosAds, androidAds) => dispatch(authActions.setAds(iosAds, androidAds)),

        // WAR SCENE //

        setV2: v2 => dispatch({type: "SET_V2", payload: v2}),

        setV22: v22 => dispatch({type: "SET_V22", payload: v22}),

        setView2Values: (v2, v22, combatgoal, cor_x, cor_y, cor_z) =>
            dispatch({
                type: "SET_VIEW_2_VALUES",
                v2: v2,
                v22: v22,
                combatgoal: combatgoal,
                cor_x: cor_x,
                cor_y: cor_y,
                cor_z: cor_z,
            }),

        setCombatGoal: combat_goal => dispatch({type: "SET_COMBAT_GOAL", payload: combat_goal}),

        setCorX: x => dispatch({type: "SET_COR_X", payload: x}),

        setCorY: y => dispatch({type: "SET_COR_Y", payload: y}),

        setCorZ: z => dispatch({type: "SET_COR_Z", payload: z}),

        setCombatLoading: boolean => dispatch({type: "SET_COMBAT_LOADING", payload: boolean}),

        // EPIGRAPH SCENE //

        setEpigraphs: epigraphs => dispatch({type: "SET_EPIGRAPHS", payload: epigraphs}),

        setText: text => dispatch({type: "SET_TEXT", payload: text}),

        setTitle: title => dispatch({type: "SET_TITLE", payload: title}),

        // NOTIFICATION //

        getEpigraphs: () => dispatch(notificationActions.getEpigraphs()),

        sendNewbieHelpNotification: user =>
            dispatch(notificationActions.sendNewbieHelpNotification(user)),

        getBlockedUserList: () => dispatch(notificationActions.getBlockedUserList()),
        switchBlockingUser: (blockedUserId, blockedUserName) =>
            dispatch(notificationActions.switchBlockingUser(blockedUserId, blockedUserName)),

        // MODERATOR STUFF //

        deleteContent: (type, content_id, content, owner_id) =>
            dispatch(notificationActions.deleteContent(type, content_id, content, owner_id)),

        setGameValues: data => dispatch({type: "SET_GAME_VALUES", payload: data}),

        // COMMON //

        getEmbargoes: () => dispatch(commonActions.getEmbargoes()),

        convertCoinToEcoInfluence: amount =>
            dispatch(commonActions.convertCoinToEcoInfluence(amount)),

        cancelUnitTraining: (id, amount) => dispatch(commonActions.cancelUnitTraining(id, amount)),

        finishUnitTraining: id => dispatch(commonActions.finishUnitTraining(id)),

        finishResearch: id => dispatch(commonActions.finishResearch(id)),

        callAllUnitsBackFromSpot: city_id =>
            dispatch(commonActions.callAllUnitsBackFromSpot(city_id)),

        callAllUnitsBackFromCityDeployment: city_id =>
            dispatch(commonActions.callAllUnitsBackFromCityDeployment(city_id)),

        getEmeraldAfterSurvey: points => dispatch(commonActions.getEmeraldAfterSurvey(points)),

        // UI //

        setHomeUIBlocks: index => dispatch(uiActions.setHomeUIBlocks(index)),

        setAllHomeUIBlocks: list => dispatch(uiActions.setAllHomeUIBlocks(list)),

        // WAR //

        setCombatUnitsAndPopulations: values =>
            dispatch(warSceneActions.setCombatUnitsAndPopulations(values)),

        setKeyboard: bool => dispatch(uiActions.setKeyboard(bool)),
        setLayoutValue: (key, value) => dispatch(uiActions.setLayoutValue(key, value)),
    };
}

export {authActions, notificationActions, commonActions, uiActions, warSceneActions};
