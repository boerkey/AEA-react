import {call, delay, put, select, takeLatest} from "redux-saga/effects";
import {notificationApis} from "../../Apis";
import * as $ from "../Actions/actionTypes";
import {authActions, notificationActions} from "../Actions";
import {showToast} from "../../Helpers/globalFunctions";
import {lang} from "../../Assets";

function* sendNewbieHelpNotification(action) {
    try {
        let user = action.payload;
        yield call(notificationApis.sendNewbieHelpNotification, user.id);
        yield delay(10000);
    } catch (e) {}
}

function* deleteMessage(action) {
    try {
        const messages = yield select(state => state.notificationReducer.messages);
        const messageId = action.payload;
        let foundMessage = messages.find(message => message.info.id === messageId),
            newMessages = [];

        if (foundMessage) {
            let foundMessageIndex = messages.indexOf(foundMessage);
            messages.splice(foundMessageIndex, 1);
            newMessages = [...messages];
            yield put(authActions.setMessages(newMessages));
            yield delay(250);
            yield call(notificationApis.deleteMessage, messageId);
        }
    } catch (e) {}
}

function* getEpigraphs() {
    try {
        yield put(notificationActions.setEpigraphsLoading(true));
        let result = yield call(notificationApis.getEpigraphs);
        let epigraphs = result.data;
        yield delay(500);
        yield put(notificationActions.getEpigraphsSuccess(epigraphs));
    } catch (e) {
        console.warn(e);
    }
}

function* deleteContent(action) {
    try {
        const {content_type, content_id, content, owner_id} = action;
        yield call(notificationApis.deleteContent, content_type, content_id, content, owner_id);
        showToast("Content deleted, refresh to check");
        if (content_type === 1) {
            yield getEpigraphs();
        }
    } catch (e) {
        console.warn(e);
    }
}

function* getBlockedUserList() {
    try {
        const {data} = yield call(notificationApis.getBlockedUsersList);
        yield put(notificationActions.setBlockedUserList(data));
    } catch (e) {}
}

function* switchBlockingUser(action) {
    try {
        const blockedUserList = yield select(state => state.notificationReducer.blockedUserList);
        let newBlockedUserList = [...blockedUserList];
        const {blockedUserId, blockedUserName} = action;
        const {
            data: {message},
        } = yield call(notificationApis.switchBlockingUser, blockedUserId);

        const hasUser = blockedUserList.find(
            eachUser => eachUser.blocked_user_id === blockedUserId,
        );

        if (hasUser) {
            newBlockedUserList = newBlockedUserList.filter(
                eachUser => eachUser.blocked_user_id !== blockedUserId,
            );
        } else {
            newBlockedUserList.push({
                blocked_user_id: blockedUserId,
                blocked_user_name: blockedUserName,
            });
        }
        yield put(notificationActions.setBlockedUserList(newBlockedUserList));
        yield delay(500);
        showToast(message);
    } catch (e) {
        alert(e);
    }
}

function* sendPrivateMessage(action) {
    try {
        const user = yield select(state => state.authReducer.user);

        if (user.speech_ban > 0) {
            let banMessage = lang[user.lang].notificationModel.speechBan;
            banMessage =
                user.lang === "tr"
                    ? banMessage + " " + user.speech_ban + " saat"
                    : banMessage + " " + user.speech_ban + " hours";
            return showToast(banMessage);
        }

        const {receiverName, message, title} = action;
        const {data} = yield call(
            notificationApis.sendPrivateMessage,
            user,
            receiverName,
            message,
            title,
        );
        showToast(data.result ? data.result : data.message);
    } catch (e) {
        console.log(e);
    }
}

const notificationSaga = [
    takeLatest($.SEND_NEWBIE_HELP_NOTIFICATION, sendNewbieHelpNotification),
    takeLatest($.DELETE_MESSAGE, deleteMessage),
    takeLatest($.GET_EPIGRAPHS, getEpigraphs),
    takeLatest($.DELETE_CONTENT, deleteContent),
    takeLatest($.GET_BLOCKED_USER_LIST, getBlockedUserList),
    takeLatest($.SWITCH_BLOCKING_USER, switchBlockingUser),
    takeLatest($.SEND_PRIVATE_MESSAGE, sendPrivateMessage),
];

export default notificationSaga;
