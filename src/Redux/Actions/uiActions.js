import * as $ from "./actionTypes";

export function setHomeUIBlocks(index) {
    return {
        type: $.SET_HOME_UI_BLOCKS,
        payload: index,
    };
}
export function setAllHomeUIBlocks(list) {
    return {
        type: $.SET_ALL_HOME_UI_BLOCKS,
        payload: list,
    };
}

export function setKeyboard(bool) {
    return {
        type: $.SET_KEYBOARD,
        payload: bool,
    };
}

export function setLayoutValue(key, value) {
    return {
        type: $.SET_LAYOUT_VALUE,
        key,
        value,
    };
}

export function setLayoutValueFromSaga(key, value) {
    return {
        type: $.SET_LAYOUT_VALUE_FROM_SAGA,
        key,
        value,
    };
}

export function switchTheme() {
    return {
        type: $.SWITCH_THEME,
    };
}
