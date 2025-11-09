import {globalFunctions, lang} from "../../Helpers";
import {firebase} from "@react-native-firebase/database";
import {NewImages} from "../../Assets";

const languages = ["en", "tr", "pt", "ru", "fr", "es", "it"];
export function getChatList(user, fbUser = undefined) {
    const diffDays = globalFunctions.getDayDifferenceWithServerDate(user.created_at);
    const chatReferencesList = [
        {
            reference: `Chat/${user.lang}`,
            name: lang[user.lang].common.gameChat,
        },
    ];
    if (user.role > 2) {
        languages.forEach(lang => {
            if (lang !== user.lang) {
                chatReferencesList.push({
                    reference: `Chat/${lang}`,
                    name: `CHAT - ${lang}`,
                });
            }
        });
    }
    if (user.clan_id) {
        chatReferencesList.push({
            reference: `Chat/${user.clan_id}`,
            name: lang[user.lang].common.clanChat,
        });
    }
    chatReferencesList.push({reference: `Chat/global`, name: lang[user.lang].common.globalChat});
    if (diffDays < 14 || user.role > 1) {
        chatReferencesList.push({
            reference: `Chat/newbie`,
            name: lang[user.lang].common.newbieChat,
        });
    }
    if (fbUser) {
        fbUser.chatRooms?.forEach(room => {
            chatReferencesList.push({
                reference: room.roomId,
                name: room.name,
                icon: NewImages.icons.delete,
                userId: room.userId,
                roomId: room.roomId,
                otherUserId: room.otherUserId,
            });
        });
    }

    return chatReferencesList;
}

export async function deletePrivateChatRoom(roomInfo) {
    const {userId, otherUserId, roomId} = roomInfo;

    const userPathRef = `Users/${userId}`;
    const profileUserPathRef = `Users/${otherUserId}`;
    const chatRoomPath = `PrivateChats/${roomId}`;

    let fbUser = await firebase.database().ref(userPathRef).once("value");
    let fbProfileUser = await firebase.database().ref(profileUserPathRef).once("value");

    fbUser = fbUser.val();
    fbProfileUser = fbProfileUser.val();

    if (fbUser) {
        const newChatRooms = [...fbUser.chatRooms].filter(each => each.roomId !== roomId);
        await firebase.database().ref(userPathRef).update({chatRooms: newChatRooms});
    }
    if (fbProfileUser) {
        const newChatRooms = [...fbProfileUser.chatRooms].filter(each => each.roomId !== roomId);
        await firebase.database().ref(profileUserPathRef).update({chatRooms: newChatRooms});
    }
    return firebase.database().ref(chatRoomPath).remove();
}

export function getTaggedTexts(sourceStr) {
    const tagIndexes = [...sourceStr.matchAll(new RegExp("@", "gi"))].map(a => a.index);
    const emptySpaceIndexes = [...sourceStr.matchAll(new RegExp(" ", "gi"))].map(a => a.index);

    let highlightedStrings = [];
    if (tagIndexes.length > 0) {
        for (let i = 0; i < tagIndexes.length; i++) {
            const tagIndexPosition = tagIndexes[i];
            let nextSpacePosition = sourceStr.length;

            for (let k = 0; k < emptySpaceIndexes.length; k++) {
                const emptySpacePosition = emptySpaceIndexes[k];
                if (emptySpacePosition > tagIndexPosition) {
                    nextSpacePosition = emptySpacePosition;
                    break;
                }
            }

            highlightedStrings.push(sourceStr.substring(tagIndexPosition, nextSpacePosition));
        }
    }

    return highlightedStrings;
}

export function getAgo(user, message) {
    const current_date = firebase.database().getServerTime().getTime();
    const difference = current_date - message.date;
    let date;
    let ago;

    let days = Math.floor(difference / (60 * 60 * 24 * 1000));
    let hours = Math.floor(difference / (60 * 60 * 1000));
    let mins = Math.floor(difference / (60 * 1000));
    let secs = Math.floor(difference / 1000);

    if (days > 0) {
        date = days;
        ago = user.lang === "tr" ? "gün önce " : "days ago";
    } else if (days < 1 && hours > 0) {
        date = hours;
        ago = user.lang === "tr" ? "saat önce" : "hours ago";
    } else if (hours < 1 && mins > 0) {
        date = mins;
        ago = user.lang === "tr" ? "dakika önce" : "mins ago";
    } else if (mins < 1 && secs >= 0) {
        date = secs === 0 ? 1 : secs;
        ago = user.lang === "tr" ? "saniye önce" : "secs ago";
    }

    return `${date} ${ago}`;
}
