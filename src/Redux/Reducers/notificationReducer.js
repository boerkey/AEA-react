import * as $ from "../Actions/actionTypes";

const initialState = {
    messages: [],
    epigraphs: [],
    epigraphsRefreshing: false,
    epigraphsLoading: true,
    blockedUserList: [],
    adsLoaded: false,
};

const notificationReducer = (state = initialState, action) => {
    const {type, payload} = action;

    switch (type) {
        case $.SET_MESSAGES:
            return {...state, messages: action.payload};
        case $.SET_EPIGRAPHS_LOADING:
            return {...state, epigraphsRefreshing: true};
        case $.GET_EPIGRAPHS_SUCCESS:
            return {
                ...state,
                epigraphs: action.payload,
                epigraphsRefreshing: false,
                epigraphsLoading: false,
            };
        case $.SET_BLOCKED_USER_LIST: {
            return {
                ...state,
                blockedUserList: payload,
            };
        }
        case $.SET_ADS_LOADED: {
            return {...state, adsLoaded: payload};
        }

        default:
            return state;
    }
};

export default notificationReducer;
