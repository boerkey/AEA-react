import {call, delay, put, select, takeLatest} from "redux-saga/effects";
import * as $ from "../Actions/actionTypes";
import {uiActions} from "../Actions";

function* setLayoutValue(action) {
    try {
        yield put(uiActions.setLayoutValueFromSaga(action.key, action.value));
    } catch (e) {}
}

const uiSaga = [takeLatest($.SET_LAYOUT_VALUE, setLayoutValue)];

export default uiSaga;
