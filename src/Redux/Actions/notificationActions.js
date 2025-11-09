import * as $ from "./actionTypes";

export function sendNewbieHelpNotification(user) {
    return {
        type: $.SEND_NEWBIE_HELP_NOTIFICATION,
        payload: user,
    };
}

export function deleteMessage(messageId) {
    return {
        type: $.DELETE_MESSAGE,
        payload: messageId,
    };
}

export function getEpigraphs() {
    return {
        type: $.GET_EPIGRAPHS,
    };
}

export function getEpigraphsSuccess(epigraphs) {
    return {
        type: $.GET_EPIGRAPHS_SUCCESS,
        payload: epigraphs,
    };
}

export function setEpigraphsLoading(bool) {
    return {
        type: $.SET_EPIGRAPHS_LOADING,
        payload: bool,
    };
}

export function deleteContent(type, content_id, content, owner_id) {
    return {
        type: $.DELETE_CONTENT,
        content_type: type,
        content_id,
        content,
        owner_id,
    };
}

export function getBlockedUserList() {
    return {
        type: $.GET_BLOCKED_USER_LIST,
    };
}

export function setBlockedUserList(list) {
    return {
        type: $.SET_BLOCKED_USER_LIST,
        payload: list,
    };
}

export function switchBlockingUser(blockedUserId, blockedUserName) {
    return {
        type: $.SWITCH_BLOCKING_USER,
        blockedUserId,
        blockedUserName,
    };
}

export function sendPrivateMessage(receiverName, message, title) {
    return {
        type: $.SEND_PRIVATE_MESSAGE,
        receiverName,
        message,
        title,
    };
}

export function setAdsLoaded(payload) {
    return {
        type: $.SET_ADS_LOADED,
        payload,
    };
}
