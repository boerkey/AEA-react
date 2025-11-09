import {aeaAxios} from "../Helpers";

export function sendNewbieHelpNotification(user_id) {
    return aeaAxios.post("newbie_help_notification", {
        user_id,
    });
}

export function deleteMessage(message_id) {
    return aeaAxios.post("delete_message", {
        message_id,
    });
}

export function getEpigraphs() {
    return aeaAxios.get("get_epigraphs");
}

// MODERATOR **

export function deleteContent(type, content_id, content, owner_id) {
    return aeaAxios.post("delete_content", {
        type,
        content_id,
        content,
        owner_id,
    });
}

export function speechBan(model) {
    const {moderator_id, user_id, reason, ban_duration} = model;
    return aeaAxios.post("speech_ban", {
        moderator_id,
        user_id,
        reason,
        ban_duration,
    });
}

// **

export function getBlockedUsersList() {
    return aeaAxios.get("get_blocked_user_list");
}

export function switchBlockingUser(blocked_user_id) {
    return aeaAxios.post("switch_blocking_user", {
        blocked_user_id,
    });
}

export function externalLinkOpen(link) {
    return aeaAxios.post("external_link_open", {link});
}

export function sendPrivateMessage(user, receiverName, message, title = "Hey") {
    return aeaAxios.post("send_message", {
        token: user.login_token,
        userid: user.id,
        lang: user.lang,
        receiver: receiverName,
        title,
        message,
    });
}
