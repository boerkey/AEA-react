import * as $ from "../Actions/actionTypes";

export function setRegistering(bool) {
    return {
        type: $.SET_REGISTERING,
        payload: bool,
    };
}

export function refresh() {
    return {
        type: $.REFRESH,
    };
}

export function saveUser(data) {
    return {
        type: $.SAVE_USER,
        payload: data.user,
        details: data.details,
        gameDetails: data.game_details,
        populationData: data.population_data,
        buildings: data.buildings,
        researches: data.researches,
    };
}

export function setHomePageRefreshing(bool) {
    return {
        type: $.SET_HOME_PAGE_REFRESHING,
        payload: bool,
    };
}

export function setHomePageLoading(bool) {
    return {
        type: $.SET_HOME_PAGE_LOADING,
        payload: bool,
    };
}

export function changeHomeView(view, change) {
    return {
        type: $.CHANGE_HOME_VIEW,
        payload: view,
        change,
    };
}

export function setCombatLoading(bool) {
    return {
        type: $.SET_COMBAT_LOADING,
        payload: bool,
    };
}

export function showHomeAlert(title, text) {
    return {
        type: $.SHOW_HOME_ALERT,
        title,
        text,
    };
}

export function hideHomeAlert() {
    return {
        type: $.HIDE_HOME_ALERT,
    };
}

export function changeHomeData(name, value) {
    return {
        type: $.CHANGE_HOME_DATA,
        name,
        value,
    };
}

export function setMessages(messages) {
    return {
        type: $.SET_MESSAGES,
        payload: messages,
    };
}

export function getHero() {
    return {
        type: $.GET_HERO,
    };
}

export function changeHeroImage(img_url) {
    return {
        type: $.CHANGE_HERO_IMAGE,
        payload: img_url,
    };
}

export function setHero(hero) {
    return {
        type: $.SET_HERO,
        payload: hero,
    };
}

export function createHero(name, perk, image) {
    return {
        type: $.CREATE_HERO,
        name,
        perk,
        image,
    };
}

export function saveHeroSkills(skills, usedSkillPoints, usedEmpireSkillPoints) {
    return {
        type: $.SAVE_SKILL_POINTS,
        skills,
        usedSkillPoints,
        usedEmpireSkillPoints,
    };
}

export function setDetails(details) {
    return {
        type: $.SET_DETAILS,
        payload: details,
    };
}
export function setAds(iosAdIDs, androidAdIDs) {
    return {
        type: $.SET_AD_IDS,
        iosAdIDs,
        androidAdIDs,
    };
}

export function setCraftCounter(payload) {
    return {
        type: $.SET_CRAFT_COUNTER,
        payload,
    };
}

export function getDataFromApi(payload) {
    return {
        type: $.GET_DATA_FROM_API,
        payload,
    };
}

export function setStockMarket(payload) {
    return {
        type: $.SET_STOCK_MARKET,
        payload,
    };
}

export function setBuildings(payload) {
    return {
        type: $.SET_BUILDINGS,
        payload,
    };
}

export function setResearches(payload) {
    return {
        type: $.SET_RESEARCHES,
        payload,
    };
}

export function setPopulationData(payload) {
    return {
        type: $.SET_POPULATION_DATA,
        payload,
    };
}

export function getProduction(cityId) {
    return {
        type: $.GET_PRODUCTION,
        payload: cityId,
    };
}

export function setProduction(payload) {
    return {
        type: $.SET_PRODUCTION,
        payload,
    };
}

export function setHomeTab(tabName, tabIndex) {
    return {
        type: $.SET_HOME_TAB,
        tabName,
        tabIndex,
    };
}

export function getCurrentMap(cor_x = null, cor_y = null) {
    return {
        type: $.GET_CURRENT_MAP,
        cor_x,
        cor_y,
    };
}

export function setMaps(maps) {
    return {
        type: $.SET_MAP,
        payload: maps,
    };
}

export function changeMap(direction, cor_x, cor_y) {
    return {
        type: $.CHANGE_MAP,
        direction,
        cor_x,
        cor_y,
    };
}

export function setNewOperations(payload) {
    return {
        type: $.SET_NEW_OPERATIONS,
        payload,
    };
}
