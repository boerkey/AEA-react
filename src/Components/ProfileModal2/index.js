import React, {useEffect, useRef, useState} from "react";
import {Image, ScrollView, StyleSheet, TouchableOpacity, View} from "react-native";

import {useDispatch, useSelector} from "react-redux";
import FastImage from "react-native-fast-image";
import {useRoute} from "@react-navigation/native";

import {
    AEAInput2,
    AEALoader,
    AppText2,
    Avatar,
    Header2,
    MaskedViewContainer,
    Prompt2,
    ScreenContainer,
    TooltipDropdown,
} from "../index";
import {aeaAxios, globalStyles, screenHeight, screenWidth, styleConstants} from "../../Helpers";
import {lang, NewImages} from "../../Assets";
import {getRoleTag, getThemeColor, isBlocked, showToast} from "../../Helpers/globalFunctions";
import ProfileCommentItem from "./ProfileCommentItem";
import {createPrivateChat, getDropdownList, getStatisticsList} from "./logic";
import * as notificationActions from "../../Redux/Actions/notificationActions";
import {notificationApis} from "../../Apis";

const maxCharLimit = 100;

const ProfileModal = () => {
    const dispatch = useDispatch();
    const route = useRoute();
    const profile_id = route.params.profile_id;

    const theme = useSelector(state => state.uiReducer.theme);
    const keyboardOpen = useSelector(state => state.uiReducer.keyboardOpen);
    const user = useSelector(state => state.authReducer.user);
    const blockedUserList = useSelector(state => state.notificationReducer.blockedUserList);

    const [profileInfo, setProfileInfo] = useState(null);
    const [profileStatistics, setProfileStatistics] = useState({});
    const [profileComments, setProfileComments] = useState([]);
    const [showComments, setShowComments] = useState(false);
    const [comment, setComment] = useState("");
    const [deletedCommentIds, setDeletedCommentIds] = useState([]);
    const [promptType, setPromptType] = useState(0);

    const scrollView = useRef(null);

    const isProfileBlocked = isBlocked(blockedUserList, profileInfo?.id);

    useEffect(() => {
        getUserInfo();
    }, [profile_id]);

    useEffect(() => {
        if (keyboardOpen) {
            setTimeout(() => {
                scrollView.current.scrollToEnd({behavior: "smooth"});
            }, 50);
        }
    }, [keyboardOpen]);

    function getUserInfo() {
        aeaAxios
            .get("get_user_info", {
                params: {
                    token: user.login_token,
                    profile_id: profile_id,
                    user_id: user.id,
                },
            })
            .then(res => {
                if (res.data.user) {
                    setProfileInfo(res.data.user);
                    setProfileStatistics(res.data.user_statistics);
                    setProfileComments(res.data.comments);
                }
            });
    }

    function sendAgreement(declarationType) {
        aeaAxios
            .post("send_agreement", {
                token: user.login_token,
                userid: user.id,
                lang: user.lang,
                target_user_id: profileInfo.id,
                declaration_type: declarationType,
            })
            .then(res => {
                const data = res.data;
                showToast(data.result);
            })
            .catch(e => console.log(e));
    }

    function sendMessage(message) {
        dispatch(notificationActions.sendPrivateMessage(profileInfo.name, message));
    }

    function sendComment() {
        if (user.speech_ban > 0) {
            let banMessage = lang[user.lang].notificationModel.speechBan;
            banMessage =
                user.lang === "tr"
                    ? banMessage + " " + user.speech_ban + " saat"
                    : banMessage + " " + user.speech_ban + " hours";
            return showToast(banMessage);
        }

        aeaAxios
            .post("send_comment", {
                token: user.login_token,
                user_id: user.id,
                profile_id: profileInfo.id,
                comment,
            })
            .then(res => {
                setComment("");
                getUserInfo();
            })
            .catch(e => console.warn(e));
    }

    function muteUser(reason, ban_duration) {
        notificationApis
            .speechBan({
                user_id: profileInfo.id,
                moderator_id: user.id,
                reason,
                ban_duration,
            })
            .then(res => {
                showToast(res.data.result);
            })
            .catch(e => console.log(e));
    }

    return (
        <ScreenContainer>
            <Header2 title={profileInfo?.name || "..."} />
            <View style={{height: keyboardOpen ? screenHeight(48) : screenHeight(84)}}>
                <ScrollView ref={scrollView}>
                    {profileInfo ? (
                        <View
                            style={{
                                paddingHorizontal: 27,
                                paddingVertical: 11,
                                alignItems: "center",
                            }}>
                            <MaskedViewContainer>
                                <FastImage
                                    source={{
                                        uri: profileInfo?.clan_info?.img_url,
                                    }}
                                    style={styles.image}
                                    resizeMode={FastImage.resizeMode.cover}
                                />
                            </MaskedViewContainer>
                            <Avatar
                                empireImage={profileInfo.empire_image}
                                empireId={profileInfo.empire_id}
                                source={profileInfo.img_url}
                                showEmpire
                                league={profileInfo.league}
                                otherSizes={43}
                                showBorders
                            />
                            <View style={[globalStyles.flexRow, {marginTop: styleConstants.sizeM}]}>
                                <View style={globalStyles.flexRow}>
                                    <AppText2
                                        text={getRoleTag(profileInfo, user.lang) + " - "}
                                        type={"h3"}
                                        color={user.role > 1 && getThemeColor("primary", theme)}
                                    />
                                    <AppText2 text={profileInfo.name} type={"h3"} />
                                </View>
                                <Image
                                    source={NewImages.flags[profileInfo.lang]}
                                    style={{width: 22, height: 22, marginLeft: 5}}
                                />
                            </View>
                            <View style={{marginTop: 5}}>
                                {profileInfo.is_active ? (
                                    <View style={globalStyles.flexRow}>
                                        <Image
                                            source={NewImages.icons.greenDot}
                                            style={{width: 15, height: 15, marginRight: 5}}
                                        />
                                        <AppText2 text={"Online"} type="body" />
                                    </View>
                                ) : (
                                    <AppText2
                                        text={
                                            lang[user.lang].profileModal.lastActivity +
                                            ": " +
                                            profileInfo.last_activity
                                        }
                                        type="body"
                                    />
                                )}
                            </View>
                            <View
                                style={[
                                    globalStyles.flexRowSpaceBetween,
                                    {
                                        marginTop: styleConstants.primaryGap,
                                        width: screenWidth(85),
                                    },
                                ]}>
                                <View style={{alignItems: "center", width: screenWidth(20)}}>
                                    <AppText2 text={profileInfo.rank} type={"body"} fontSize={20} />
                                    <AppText2
                                        text={lang[user.lang].profileModal.rank}
                                        type={"caption1"}
                                    />
                                </View>
                                <View style={{alignItems: "center", width: screenWidth(40)}}>
                                    <AppText2
                                        text={profileInfo.clan_info?.name ?? "X"}
                                        type={"body"}
                                        fontSize={20}
                                    />
                                    <AppText2
                                        text={lang[user.lang].profileModal.clan}
                                        type={"caption1"}
                                    />
                                </View>
                                <View style={{alignItems: "center", width: screenWidth(20)}}>
                                    <AppText2
                                        text={profileInfo.visit_count}
                                        type={"body"}
                                        fontSize={20}
                                        number={2}
                                    />
                                    <AppText2
                                        text={lang[user.lang].profileModal.visitCount}
                                        type={"caption1"}
                                    />
                                </View>
                            </View>
                            {profileInfo?.id !== user.id && (
                                <View
                                    style={{
                                        marginTop: styleConstants.primaryGap,
                                        flexDirection: "row",
                                        justifyContent: "space-between",
                                        width: "100%",
                                    }}>
                                    <TouchableOpacity
                                        onPress={() => setPromptType(1)}
                                        style={[
                                            styles.button,
                                            {
                                                backgroundColor: getThemeColor(
                                                    "mainBackground",
                                                    theme,
                                                ),
                                            },
                                        ]}>
                                        <AppText2
                                            text={lang[user.lang].profileModal.sendMessage}
                                            type={"body"}
                                        />
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        onPress={() => createPrivateChat(user, profileInfo)}
                                        style={[
                                            styles.button,
                                            {
                                                backgroundColor: getThemeColor(
                                                    "mainBackground",
                                                    theme,
                                                ),
                                            },
                                        ]}>
                                        <AppText2
                                            text={lang[user.lang].profileModal.createPrivateChat}
                                            type={"body"}
                                        />
                                    </TouchableOpacity>
                                    <TooltipDropdown
                                        itemsCentered
                                        onSelect={(index, item) => {
                                            if (item.id < 4) {
                                                sendAgreement(item.agreementId);
                                            } else if (item.id === 4) {
                                                dispatch(
                                                    notificationActions.switchBlockingUser(
                                                        profileInfo.id,
                                                        profileInfo.name,
                                                    ),
                                                );
                                            } else if (item.id === 5) {
                                                setPromptType(2);
                                            }
                                        }}
                                        selectedIndex={-1}
                                        dropdownWidth={60}
                                        options={getDropdownList(
                                            user.lang,
                                            user.role,
                                            isProfileBlocked,
                                        )}>
                                        <View
                                            style={[
                                                styles.smallButton,
                                                {
                                                    backgroundColor: getThemeColor(
                                                        "mainBackground",
                                                        theme,
                                                    ),
                                                },
                                            ]}>
                                            <Image
                                                source={NewImages.themeIcons[theme].listArrowDown}
                                                style={{width: 15, height: 15, marginTop: 1}}
                                            />
                                        </View>
                                    </TooltipDropdown>
                                </View>
                            )}
                            {!showComments && (
                                <View
                                    style={{
                                        backgroundColor: getThemeColor("mainBackground", theme),
                                        paddingHorizontal: 32,
                                        paddingVertical: 16,
                                        width: "100%",
                                        borderRadius: 25,
                                        marginTop: styleConstants.primaryGap,
                                    }}>
                                    {getStatisticsList(
                                        profileInfo,
                                        profileStatistics,
                                        theme,
                                        user.lang,
                                    )}
                                </View>
                            )}
                            <View
                                style={[
                                    globalStyles.flexRowSpaceBetween,
                                    {marginTop: 22, width: "95%", marginBottom: 15},
                                ]}>
                                <AppText2
                                    text={`${lang[user.lang].profileModal.profileComments} (${
                                        profileComments.length
                                    })`}
                                    type={"body"}
                                />
                                <TouchableOpacity
                                    onPress={() => {
                                        setShowComments(prev => !prev);
                                        setTimeout(() => {
                                            if (showComments) {
                                                scrollView.current?.scrollToEnd({
                                                    animated: true,
                                                });
                                            } else {
                                                scrollView.current.scrollTo({
                                                    x: 0,
                                                    y: 0,
                                                    animated: true,
                                                });
                                            }
                                        }, 500);
                                    }}
                                    style={[
                                        styles.mediumButton,
                                        globalStyles.flexRow,
                                        {
                                            backgroundColor: getThemeColor("mainBackground", theme),
                                        },
                                    ]}>
                                    <AppText2
                                        text={`${lang[user.lang].common.viewAll}`}
                                        type={"body"}
                                    />
                                    <Image
                                        source={NewImages.icons.arrowRight}
                                        style={{width: 15, height: 15, marginLeft: 5}}
                                    />
                                </TouchableOpacity>
                            </View>

                            {profileComments
                                .filter((each, index) => (!showComments ? index <= 1 : each))
                                .filter(each => !deletedCommentIds.includes(each.info?.id))
                                .map((each, index) => (
                                    <ProfileCommentItem
                                        item={each}
                                        index={index}
                                        key={index}
                                        onCommentDelete={deletedId =>
                                            setDeletedCommentIds(prev => [...prev, deletedId])
                                        }
                                    />
                                ))}
                            <AEAInput2
                                value={comment}
                                onChangeText={val => val.length <= maxCharLimit && setComment(val)}
                                containerStyle={{marginTop: 35}}
                                inputwidth={"100%"}
                                placeholder={lang[user.lang].profileModal.typeYourComment}
                                onRightPressed={sendComment}
                                rightIcon={
                                    <View
                                        style={[
                                            globalStyles.flexRow,
                                            {marginRight: styleConstants.primaryGap},
                                        ]}>
                                        <AppText2
                                            text={maxCharLimit - comment.length}
                                            type={"body"}
                                            color={getThemeColor("textFieldsColor", theme)}
                                        />
                                        <Image
                                            source={NewImages.themeIcons[theme].arrowRight}
                                            style={{width: 24, height: 24, marginLeft: 5}}
                                        />
                                    </View>
                                }
                            />
                        </View>
                    ) : (
                        <AEALoader style={{alignSelf: "center", marginTop: screenHeight(35)}} />
                    )}
                </ScrollView>
            </View>
            <Prompt2
                twoInput={promptType === 2}
                visible={promptType > 0}
                onClose={() => setPromptType(0)}
                title={lang[user.lang].profileModal[promptType === 2 ? "muteUser" : "sendMessage"]}
                buttonText={lang[user.lang].notificationModel.send}
                keyboardType2={"numeric"}
                placeholder={promptType === 2 ? lang[user.lang].profileModal.muteReason : ""}
                placeholder2={lang[user.lang].profileModal.muteDuration}
                maxLength2={user.role === 5 ? 3 : 2}
                onPress={(text1, text2) => {
                    if (promptType === 2) {
                        return muteUser(text1, text2);
                    }
                    return sendMessage(text1);
                }}
            />
        </ScreenContainer>
    );
};

export default ProfileModal;

const styles = StyleSheet.create({
    button: {
        width: 146,
        height: 29,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
    },
    smallButton: {
        width: 30,
        height: 30,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
    },
    mediumButton: {
        minWidth: 90,
        height: 25,
        borderRadius: 5,
        padding: 3,
        justifyContent: "center",
    },
    image: {
        width: "100%",
        height: "100%",
    },
});
