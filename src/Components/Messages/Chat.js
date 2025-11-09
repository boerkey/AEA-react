import React, {useEffect, useRef, useState} from "react";
import {View, Image, FlatList, TouchableOpacity, StyleSheet, Platform} from "react-native";

import {useSelector} from "react-redux";
import {firebase} from "@react-native-firebase/database";
import {useNavigation} from "@react-navigation/native";

import {getScreenHeight, globalStyles, lang, styleConstants} from "../../Helpers";
import {AEAInput2, AEALoader, AppText2, Avatar, TooltipDropdown} from "../index";
import {NewImages} from "../../Assets";
import {getRoleTag, getThemeColor, isBlocked, showToast} from "../../Helpers/globalFunctions";
import {deletePrivateChatRoom, getAgo, getTaggedTexts} from "./logic";

const Chat = ({
    chatMessages,
    chatList,
    chatIndex,
    chatRef,
    onChatRoomChange,
    loading,
    onMessageDelete,
    onClose,
}) => {
    const keyboardOpen = useSelector(state => state.uiReducer.keyboardOpen);
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);

    const [sendingMessage, setSendingMessage] = useState(false);

    const message = useRef("");
    const messageFieldRef = useRef(null);
    const flatListRef = useRef(null);

    useEffect(() => {
        if (!loading && chatMessages.length > 0) {
            setTimeout(() => {
                flatListRef.current?.scrollToEnd({animated: true});
            }, 250);
        }
    }, [keyboardOpen, loading]);

    function sendMessage() {
        if (!message.current || message.current?.replaceAll(" ", "").length === 0) {
            return;
        }

        if (user.speech_ban > 0) {
            let banMessage =
                lang[user.lang].notificationModel.speechBan + " " + user.speech_ban + "h";
            return showToast(banMessage);
        }

        setSendingMessage(true);

        let date = firebase.database().getServerTime().getTime();
        chatRef.current
            .push({
                user: {
                    role: user.role,
                    premium_membership: user.premium_membership,
                    created_at: user.created_at,
                    img_url: user.img_url,
                },
                message: message.current,
                user_name: user.name,
                user_id: user.id,
                date,
            })
            .then(data => {
                messageFieldRef.current?.clear();
                message.current = "";
            })
            .catch(error => {
                //error callback
                console.log("error ", error);
            })
            .finally(() => {
                setTimeout(() => setSendingMessage(false), 500);
            });
    }

    function onTagPress(userName) {
        let newMessage = "";
        const taggedUserName = "@" + userName.replaceAll(" ", "");
        if (message && !message.current?.includes(taggedUserName)) {
            newMessage =
                message.current + (message.current?.length > 0 ? " " : "") + taggedUserName + " ";
        } else {
            newMessage = message.current
                ? message.current?.replaceAll(taggedUserName, "").trimRight()
                : taggedUserName + " ";
        }
        messageFieldRef.current?.setNativeProps({
            text: newMessage,
        });
        message.current = newMessage;
    }

    return (
        <View style={{alignItems: "center"}}>
            <TooltipDropdown
                onIconPress={(index, item) => {
                    onChatRoomChange(0);
                    setTimeout(() => deletePrivateChatRoom(item), 500);
                }}
                options={chatList}
                selectedIndex={chatIndex}
                onSelect={onChatRoomChange}
                dropdownWidth={"75%"}>
                <View style={[globalStyles.flexRow, {marginVertical: styleConstants.primaryGap}]}>
                    <AppText2 text={chatList[chatIndex].name} type={"subTitle"} centered />
                    <Image
                        source={NewImages.themeIcons[theme].listArrowDown}
                        style={[globalStyles.tinyIcon, {marginLeft: 5}]}
                    />
                </View>
            </TooltipDropdown>

            {loading ? (
                <View
                    style={{
                        height: getScreenHeight(68),
                        alignItems: "center",
                        justifyContent: "center",
                    }}>
                    <AEALoader />
                </View>
            ) : (
                <>
                    <FlatList
                        initialNumToRender={8}
                        ref={flatListRef}
                        style={{
                            width: "100%",
                            height: getScreenHeight(
                                keyboardOpen ? 28 : Platform.OS === "ios" ? 66 : 63,
                            ),
                            marginBottom: styleConstants.primaryGap,
                        }}
                        showsVerticalScrollIndicator={false}
                        data={chatMessages}
                        renderItem={({item, index}) => (
                            <ChatMessageItem
                                key={index}
                                item={item}
                                index={index}
                                isMyMessage={user.id === item.user_id}
                                onPress={onTagPress}
                                onClose={onClose}
                                onDelete={() => onMessageDelete(item)}
                            />
                        )}
                    />
                    <AEAInput2
                        maxLength={140}
                        onRef={messageFieldRef}
                        inputwidth={"90%"}
                        rightIcon={
                            <Image
                                source={NewImages.themeIcons[theme].arrowRight}
                                style={{
                                    width: 24,
                                    height: 24,
                                    marginLeft: 5,
                                    opacity: sendingMessage ? 0.5 : 1,
                                }}
                            />
                        }
                        onChangeText={text => (message.current = text)}
                        onRightPressed={sendMessage}
                        placeholder={lang[user.lang].home.typeyourmessage}
                    />
                </>
            )}
        </View>
    );
};

export default Chat;

const ChatMessageItem = ({item, index, isMyMessage, onPress, onClose, onDelete}) => {
    const navigation = useNavigation();
    const user = useSelector(state => state.authReducer.user);
    const theme = useSelector(state => state.uiReducer.theme);
    const blockedUserList = useSelector(state => state.notificationReducer.blockedUserList);

    const isBlockedMessage = isBlocked(blockedUserList, item.user_id);

    function getStyles() {
        if (isMyMessage) {
            return {
                borderTopLeftRadius: styleConstants.borderRadiusLarge,
                borderBottomLeftRadius: styleConstants.borderRadiusLarge,
                borderBottomRightRadius: styleConstants.borderRadiusLarge,
                alignSelf: "flex-end",
                backgroundColor: "#082F4B",
                minHeight: 30,
            };
        }
        return {
            borderTopRightRadius: styleConstants.borderRadiusLarge,
            borderBottomRightRadius: styleConstants.borderRadiusLarge,
            borderBottomLeftRadius: styleConstants.borderRadiusLarge,
        };
    }

    function getName() {
        let name = item.user_name;
        if (item.user?.role > 1) {
            name = name + " - " + getRoleTag(item.user, user.lang);
        }
        return name;
    }

    return (
        <TouchableOpacity
            onPress={() => onPress(item.user_name)}
            style={[isMyMessage ? globalStyles.flexRowReverse : globalStyles.flexRowOnly]}>
            {isMyMessage ? (
                <View style={globalStyles.flexRowOnly}>
                    <View
                        style={[
                            styles.chatMessageItemContainer,
                            getStyles(),
                            {marginRight: styleConstants.sizeS},
                        ]}>
                        <AppText2
                            text={item.message}
                            color={getThemeColor("nameTextInput", theme)}
                            style={{marginTop: 3}}
                            highlight
                            highlightStyle={{color: getThemeColor("primary", theme)}}
                            highlightWords={getTaggedTexts(item.message)}
                        />
                        <AppText2
                            text={getAgo(user, item)}
                            color={getThemeColor("nameTextInput", theme)}
                            style={{marginTop: 3, alignSelf: "flex-end"}}
                            type={"caption1"}
                        />
                    </View>
                    <Avatar
                        source={user?.img_url}
                        size={38}
                        style={{marginRight: styleConstants.sizeS}}
                        onPress={() => {
                            onClose();
                            setTimeout(
                                () =>
                                    navigation.navigate("ProfileModal", {profile_id: item.user_id}),
                                500,
                            );
                        }}
                    />
                </View>
            ) : (
                <>
                    <Avatar
                        source={item.user?.img_url}
                        size={38}
                        style={{alignSelf: "flex-start"}}
                        onPress={() => {
                            onClose();
                            setTimeout(
                                () =>
                                    navigation.navigate("ProfileModal", {profile_id: item.user_id}),
                                500,
                            );
                        }}
                    />
                    <View
                        style={[
                            {
                                backgroundColor: getThemeColor("mainBackground", theme),
                            },
                            getStyles(),
                            styles.chatMessageItemContainer,
                        ]}>
                        <AppText2 text={getName(item)} color={getThemeColor("primary", theme)} />
                        <AppText2
                            text={isBlockedMessage ? "XXX" : item.message}
                            color={getThemeColor("nameTextInput", theme)}
                            style={{marginTop: 3}}
                            highlight
                            highlightStyle={{color: getThemeColor("primary", theme)}}
                            highlightWords={getTaggedTexts(item.message)}
                        />
                        <AppText2
                            text={getAgo(user, item)}
                            color={getThemeColor("textFieldsColor", theme)}
                            style={{marginTop: 3, alignSelf: "flex-end"}}
                            type={"caption1"}
                        />
                        {user.role > 2 && (
                            <TouchableOpacity
                                onLongPress={() => {
                                    onDelete(item);
                                }}
                                style={{position: "absolute", right: 10, top: 10}}>
                                <Image
                                    source={NewImages.icons.delete}
                                    style={globalStyles.tinyIcon}
                                />
                            </TouchableOpacity>
                        )}
                    </View>
                </>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    chatMessageItemContainer: {
        minWidth: "60%",
        maxWidth: "85%",
        minHeight: 53,
        marginBottom: 13,
        marginLeft: 5,
        paddingHorizontal: 15,
        paddingVertical: 10,
    },
});
