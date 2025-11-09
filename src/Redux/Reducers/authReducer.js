import * as $ from "../Actions/actionTypes";
import {globalFunctions} from "../../Helpers";

const initialState = {
    lang: globalFunctions.getDeviceLanguage(),
    user: null,
    city: null,
    cityDetails: [],
    hero: null,
    heroLoading: true,
    gameDetails: null,
    buildings: [],
    details: [],
    researches: [],
    mapsLoading: false,
    maps: [],
    population_data: [],
    stockMarket: [],
    location_data: {},
    overviewMap: [],
    serversInfo: [],

    homeView: 1,
    homeFirstTab: 0,
    homeSecondTab: 0,
    homeFourthTab: 0,
    homeLastTab: 0,
    selectedCity: 0,
    homePageLoading: false,
    homePageRefreshing: false,
    homeAlertVisible: false,
    homeAlertTitle: "",
    homeAlertText: "",

    productionView: 1,
    productionInnerView: 1,
    iosAdIds: [],
    androidAdIds: [],
    craftCounter: 0,
    production: {},
    newOperations: false,
};

const authReducer = (state = initialState, action) => {
    switch (action.type) {
        case "SET_LANGUAGE":
            return {...state, lang: action.payload};

        case "FIRST_REGISTER":
            return {
                ...state,
                user: action.payload,
                location_data: action.location_data,
                gameDetails: action.gameDetails,
            };

        case "SAVE_USER":
            return {
                ...state,
                user: action.payload,
                details: action.details,
                gameDetails: action.gameDetails,
                city: action.payload.cities[state.selectedCity],
                cityDetails: action.details[state.selectedCity],
                homePageRefreshing: false,
            };
        case "RESET_USER":
            return {
                ...state,
                user: null,
                details: null,
                gameDetails: null,
                city: null,
                cityDetails: [],
                homePageRefreshing: false,
            };

        case "SAVE_GAME_DATA":
            return {
                ...state,
                buildings: action.payload,
                researches: action.researches,
                population_data: action.population_data,
            };

        case "SAVE_PRODUCTION":
            return {...state, user: action.payload};

        case "SET_LOCATION_DATA":
            return {...state, location_data: action.payload, serversInfo: action.servers_info};

        case $.SET_MAP:
            return {...state, maps: action.payload, mapsLoading: false};

        case "SET_OVERVIEW_MAP":
            return {...state, overviewMap: action.payload};

        case "RESET":
            return {...state, user: null, details: []};

        case $.SET_HOME_PAGE_LOADING:
            return {...state, homePageLoading: action.payload};

        case $.SET_HOME_PAGE_REFRESHING:
            return {...state, homePageRefreshing: action.payload};

        case $.SHOW_HOME_ALERT:
            return {
                ...state,
                homeAlertVisible: true,
                homeAlertTitle: action.title,
                homeAlertText: action.text,
            };

        case $.HIDE_HOME_ALERT:
            return {...state, homeAlertVisible: false};

        case $.CHANGE_HOME_DATA:
            return {...state, [action.name]: action.value};

        case $.SET_REGISTERING:
            return {...state, registering: action.payload};

        case $.CHANGE_HOME_VIEW:
            return {...state, homeView: action.payload, homePageLoading: action.change};

        case $.SET_HERO:
            return {...state, hero: action.payload, heroLoading: false};

        case $.SET_DETAILS: {
            return {...state, details: action.payload};
        }
        case $.SET_AD_IDS: {
            return {...state, iosAdIds: action.iosAdIDs, androidAdIds: action.androidAdIDs};
        }

        case $.SET_CRAFT_COUNTER: {
            return {
                ...state,
                craftCounter: action.payload,
            };
        }

        case $.SET_STOCK_MARKET: {
            return {...state, stockMarket: action.payload};
        }

        case $.SET_BUILDINGS: {
            return {...state, buildings: action.payload};
        }

        case $.SET_RESEARCHES: {
            return {...state, researches: action.payload};
        }

        case $.SET_POPULATION_DATA: {
            return {...state, population_data: action.payload};
        }

        case $.SET_PRODUCTION: {
            return {
                ...state,
                production: action.payload,
            };
        }

        case $.SET_HOME_TAB: {
            return {
                ...state,
                city:
                    action.tabName === "selectedCity"
                        ? state.user.cities[action.tabIndex]
                        : state.city,
                [action.tabName]: action.tabIndex,
                cityDetails:
                    action.tabName === "selectedCity"
                        ? state.details[action.tabIndex]
                        : state.cityDetails,
            };
        }
        case $.GET_CURRENT_MAP: {
            return {...state, mapsLoading: true};
        }
        case $.CHANGE_MAP: {
            return {...state, mapsLoading: true};
        }

        case $.SET_NEW_OPERATIONS: {
            return {
                ...state,
                newOperations: action.payload,
            };
        }

        default:
            return state;
    }
};

export default authReducer;
