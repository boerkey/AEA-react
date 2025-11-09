import {Alert, View} from "react-native";
import {firebase} from "@react-native-firebase/database";

import {aeaAxios, globalStyles} from "../../Helpers";
import {lang} from "../../Assets";
import {getThemeColor, showToast} from "../../Helpers/globalFunctions";
import {AppText2} from "../index";
import React from "react";

export function createPrivateChat(user, profileUser) {
    const {id, email, name} = user;
    const {id: profile_id, name: profileName, email: profileEmail} = profileUser;
    return aeaAxios
        .post("create_private_chat", {
            profile_id,
        })
        .then(async response => {
            if (response.data.is_allowed) {
                const userPathRef = `Users/${id}`;
                const profileUserPathRef = `Users/${profile_id}`;

                let fbUser = await firebase.database().ref(userPathRef).once("value");
                let fbProfileUser = await firebase.database().ref(profileUserPathRef).once("value");

                fbUser = fbUser.val();
                fbProfileUser = fbProfileUser.val();

                const roomId = createUniqueRoomId(id, profile_id);

                const newChatRoomForUser = {
                    name: profileName,
                    roomId,
                    userId: id,
                    otherUserId: profile_id,
                };
                if (!fbUser) {
                    await firebase
                        .database()
                        .ref(userPathRef)
                        .set({
                            id,
                            name,
                            email,
                            chatRooms: [newChatRoomForUser],
                        });
                } else {
                    if (
                        fbUser.chatRooms &&
                        !fbUser.chatRooms?.find(each => each.roomId === roomId)
                    ) {
                        const newChatRooms = [...fbUser.chatRooms, newChatRoomForUser];
                        await firebase
                            .database()
                            .ref(userPathRef)
                            .update({chatRooms: newChatRooms});
                    } else {
                        await firebase
                            .database()
                            .ref(userPathRef)
                            .update({
                                chatRooms: [newChatRoomForUser],
                            });
                    }
                }
                const newChatRoomForProfile = {
                    name,
                    roomId,
                    userId: profile_id,
                    otherUserId: id,
                };
                if (!fbProfileUser) {
                    await firebase
                        .database()
                        .ref(profileUserPathRef)
                        .set({
                            id: profile_id,
                            name: profileName,
                            email: profileEmail,
                            chatRooms: [newChatRoomForProfile],
                        });
                } else {
                    if (
                        fbProfileUser.chatRooms &&
                        !fbProfileUser.chatRooms?.find(each => each.roomId === roomId)
                    ) {
                        const newChatRooms = [...fbProfileUser.chatRooms, newChatRoomForProfile];
                        await firebase.database().ref(profileUserPathRef).update({
                            chatRooms: newChatRooms,
                        });
                    } else {
                        await firebase
                            .database()
                            .ref(profileUserPathRef)
                            .update({
                                chatRooms: [newChatRoomForProfile],
                            });
                    }
                }
            }
            showToast(response.data.message);
        });
}

function createUniqueRoomId(userId1, userId2) {
    // Convert user IDs to strings if they are not already
    const id1 = String(userId1);
    const id2 = String(userId2);

    // Sort the user IDs to ensure consistency in the roomId
    const sortedIds = [id1, id2].sort();

    // Join the sorted IDs with a delimiter to create a unique roomId
    return sortedIds.join("_");
}

export function getDropdownList(LL, role, isBlocked) {
    let arr = [
        {name: lang[LL].profileModal.sendTradeAgreement, id: 1, agreementId: 2},
        {name: lang[LL].profileModal.declareWar, id: 2, agreementId: 1},
        {name: lang[LL].model.colonize, id: 3, agreementId: 3},
        {name: lang[LL].profileModal[isBlocked ? "unblockUser" : "blockUser"], id: 4},
    ];
    if (role >= 3) {
        arr.push({name: lang[LL].profileModal.muteUser, id: 5});
    }
    return arr;
}

export function getStatisticsList(profileInfo, profileStatistics, theme, LL) {
    let key = "",
        value = "",
        list = [];

    for (let i = 0; i <= 17; i++) {
        switch (i) {
            case 0:
                {
                    key = "prestige";
                    value = profileStatistics.prestige?.toFixed(2);
                }
                break;
            case 1:
                {
                    key = "totalPoint";
                    value = profileInfo.total_rank;
                }
                break;
            case 2:
                {
                    key = "totalEcoPoint";
                    value = profileInfo.eco_rank;
                }
                break;
            case 3:
                {
                    key = "totalArmyPoint";
                    value = profileInfo.arm_rank;
                }
                break;
            case 4:
                {
                    key = "totalResPoint";
                    value = profileInfo.res_rank;
                }
                break;
            case 5:
                {
                    key = "totalWinArena";
                    value = profileStatistics.t_win_arena;
                }
                break;
            case 6:
                {
                    key = "totalLoseArena";
                    value = profileStatistics.t_lose_arena;
                }
                break;
            case 7:
                {
                    key = "totalArmy";
                    value = profileStatistics.t_army;
                }
                break;
            case 8:
                {
                    key = "totalConstruct";
                    value = profileStatistics.t_construct;
                }
                break;
            case 9:
                {
                    key = "totalCombat";
                    value = profileStatistics.t_combat;
                }
                break;
            case 10:
                {
                    key = "totalKilledUnits";
                    value = profileStatistics.t_killed_units;
                }
                break;
            case 11:
                {
                    key = "totalLostUnits";
                    value = profileStatistics.t_lost_units;
                }
                break;
            case 12:
                {
                    key = "totalCollectedFood";
                    value = profileStatistics.t_collected_food;
                }
                break;
            case 13:
                {
                    key = "totalCollectedWood";
                    value = profileStatistics.t_collected_wood;
                }
                break;
            case 14:
                {
                    key = "totalCollectedStone";
                    value = profileStatistics.t_collected_stone;
                }
                break;
            case 15:
                {
                    key = "totalCollectedIron";
                    value = profileStatistics.t_collected_iron;
                }
                break;
            case 16:
                {
                    key = "totalCollectedGold";
                    value = profileStatistics.t_collected_gold;
                }
                break;
            case 17:
                {
                    key = "totalCollectedTech";
                    value = profileStatistics.t_collected_tech;
                }
                break;
        }
        list.push(
            <View
                key={i}
                style={[
                    globalStyles.flexRowSpaceBetween,
                    {
                        borderBottomWidth: 0.5,
                        borderColor: getThemeColor("lineColor", theme),
                        marginBottom: 11,
                        paddingBottom: 5,
                    },
                ]}>
                <AppText2 text={lang[LL].profileModal[key]} type={"body"} />
                <AppText2 text={value} type={"body"} number={i !== 0} />
            </View>,
        );
    }
    return list;
}
