import * as $ from "../Actions/actionTypes";

const initialState = {
    gameValues: {},
    navigation: {},
    createHeroAlertText: "",
    createHeroVisibility: false,
    createHeroLoading: false,
    createHeroAlertPrompt: false,
    arenaBattles: null,
    arenaAttendees: [],
    arenaBattleTypes: [],
    arenaAttackTypes: [],
    arenaTimer: null,
    arenaBattlesLoading: false,
    arenaBattleDetailLoading: true,
    arenaBattleMessages: [],
    arenaBattleHeroes: [],
    arenaBets: [],
    myHero: null,
    arenaBattle: null,
    arenaMessagesLoading: false,
    showArenaAlert: false,
    showArenaDetailAlert: false,
    arenaDetailAlertMessage: "",
    arenaAlertMessage: "",
    announcements: [],
    embargoes: null,
    searchedUsers: [],
    searchUserText: "",
    eventTimers: [],
    overviewMaps: [],
    seasonWinners: [],
    seasonTimeouts: [],

    showWarsModal: false,
};

const commonReducer = (state = initialState, action) => {
    switch (action.type) {
        case "SET_GAME_VALUES":
            return {...state, gameValues: action.payload};

        case $.SET_NAVIGATION: {
            return {...state, navigation: action.payload};
        }

        case $.SET_CREATE_HERO_LOADING: {
            return {...state, createHeroLoading: action.payload};
        }

        case $.SET_CREATE_HERO_ALERT: {
            return {
                ...state,
                createHeroAlertText: action.text,
                createHeroVisibility: action.bool,
                createHeroAlertPrompt: action.prompt,
            };
        }

        case $.SHOW_ARENA_ALERT: {
            return {
                ...state,
                showArenaAlert: action.show,
                arenaAlertMessage: action.message,
            };
        }

        case $.SHOW_ARENA_DETAIL_ALERT: {
            return {
                ...state,
                showArenaDetailAlert: action.show,
                arenaDetailAlertMessage: action.message,
            };
        }

        case $.GET_ARENA_BATTLES: {
            return {
                ...state,
                arenaBattlesLoading: true,
            };
        }

        case $.SET_ARENA_BATTLES: {
            return {
                ...state,
                arenaBattles: action.battles,
                arenaAttendees: action.attendees,
                arenaBattleTypes: action.arenaBattleTypes,
                arenaAttackTypes: action.arenaAttackTypes,
                arenaBattlesLoading: false,
            };
        }

        case $.GET_ARENA_BATTLE_DETAIL: {
            return {
                ...state,
                arenaBattleDetailLoading: true,
                arenaTimer: null,
            };
        }

        case $.SET_ARENA_BATTLE_DETAIL: {
            return {
                ...state,
                arenaBattleMessages: action.battleMessages,
                arenaBattleHeroes: action.heroes,
                arenaBattle: action.battle,
                arenaTimer: action.battle.left_seconds,
                arenaBets: action.bets,
                myHero: action.myHero,
                arenaBattleDetailLoading: false,
            };
        }

        case $.SET_ARENA_BATTLE_DETAIL_LOADING: {
            return {
                ...state,
                arenaBattleDetailLoading: action.payload,
            };
        }

        case $.SET_ARENA_MESSAGES_LOADING: {
            return {...state, arenaMessagesLoading: action.payload};
        }

        case $.SET_ANNOUNCEMENTS: {
            return {
                ...state,
                announcements: action.payload,
            };
        }

        case $.SET_EMBARGOES: {
            return {
                ...state,
                embargoes: action.payload,
            };
        }

        case $.SET_SEARCHED_USERS: {
            return {
                ...state,
                searchedUsers: action.payload,
            };
        }

        case $.SET_SEARCH_TEXT: {
            return {
                ...state,
                searchUserText: action.payload,
            };
        }

        case $.SET_EVENT_TIMERS: {
            return {
                ...state,
                eventTimers: action.payload,
            };
        }

        case $.SET_ARENA_TIMER: {
            return {
                ...state,
                arenaTimer: action.payload,
            };
        }

        case $.SET_OVERVIEW_MAPS: {
            return {
                ...state,
                overviewMaps: action.payload,
            };
        }

        case $.SHOW_WARS_MODAL: {
            return {
                ...state,
                showWarsModal: action.payload,
            };
        }

        case $.SET_SEASON_WINNERS: {
            return {...state, seasonWinners: action.payload};
        }

        case $.SET_SEASON_TIMERS: {
            return {...state, seasonTimeouts: action.payload};
        }

        default:
            return state;
    }
};

export default commonReducer;
