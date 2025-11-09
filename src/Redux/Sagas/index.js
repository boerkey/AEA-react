import {all} from "redux-saga/effects";

import authSaga from "./authSaga";
import notificationSaga from "./notificationSaga";
import commonSaga from "./commonSaga";
import uiSaga from "./uiSaga";

export default function* rootSaga() {
    yield all([...authSaga, ...notificationSaga, ...commonSaga, ...uiSaga]);
}
