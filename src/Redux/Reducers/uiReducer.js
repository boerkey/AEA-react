import AsyncStorage from "@react-native-community/async-storage";
import * as $ from "../Actions/actionTypes";
import {constants} from "../../Helpers";

const initialState = {
    homeBlocks: [true, true, true, true, true, true, true, true, true],
    keyboardOpen: false,
    theme: "dark",
};

const uiReducer = (state = initialState, action) => {
    const {payload} = action;
    switch (action.type) {
        case $.SET_HOME_UI_BLOCKS:
            const newBlocks = state.homeBlocks;
            newBlocks[payload] = !newBlocks[payload];
            AsyncStorage.setItem("@homeUIBlocks", JSON.stringify(newBlocks));
            return {...state, homeBlocks: [...newBlocks]};
        case $.SET_ALL_HOME_UI_BLOCKS:
            return {...state, homeBlocks: payload};
        case $.SET_KEYBOARD: {
            return {
                ...state,
                keyboardOpen: payload,
            };
        }
        case $.SET_LAYOUT_VALUE_FROM_SAGA: {
            return {
                ...state,
                [action.key]: action.value,
            };
        }
        case $.SWITCH_THEME: {
            return {
                ...state,
                theme: state.theme === "dark" ? "light" : "dark",
            };
        }
        default:
            return state;
    }
};

export default uiReducer;
