import React, {useState} from "react";
import {FlatList, TouchableOpacity, StyleSheet, Image, View} from "react-native";

import {useDispatch, useSelector} from "react-redux";
import {AppText2, EasyButton2, Prompt2} from "../index";
import {getThemeColor, showToast} from "../../Helpers/globalFunctions";
import {aeaAxios, getScreenHeight, globalStyles, styleConstants} from "../../Helpers";
import {lang, NewImages} from "../../Assets";
import {authActions, notificationActions} from "../../Redux/Actions";

const MessageList = ({tab}) => {
    const dispatch = useDispatch();
    const user = useSelector(state => state.authReducer.user);
    const messages = useSelector(state => state.notificationReducer.messages);
    const [repliedMessage, setRepliedMessage] = useState(null);
    const gameNotifications = user.notifications.game_notifications;

    function responseAgreement(item, decision) {
        aeaAxios
            .post("accept_agreement", {
                token: user.login_token,
                lang: user.lang,
                userid: user.id,
                senderid: item.sender_id,
                decision: decision,
                messageid: item.id,
                type: item.type,
            })
            .then(res => {
                showToast(res.data.result);
                dispatch(authActions.refresh());
            })
            .catch(e => console.log(e));
    }

    function openBundle(message_id) {
        aeaAxios
            .post("open_bundle", {
                messageid: message_id,
                token: user.login_token,
            })
            .then(res => {
                showToast(res.data.result);
                dispatch(authActions.refresh());
            })
            .catch(e => console.log(e));
    }

    return (
        <>
            <FlatList
                contentContainerStyle={{paddingVertical: styleConstants.sizeL}}
                style={{height: getScreenHeight(80, false)}}
                data={tab === 0 ? messages : gameNotifications}
                renderItem={({item, index}) => (
                    <MessageItem
                        item={item}
                        LL={user.lang}
                        onMessageReply={setRepliedMessage}
                        showDelete={tab === 0}
                        onOpenBundle={openBundle}
                        onResponseAgreement={responseAgreement}
                    />
                )}
            />
            <Prompt2
                onClose={() => setRepliedMessage(null)}
                onPress={message =>
                    dispatch(
                        notificationActions.sendPrivateMessage(
                            repliedMessage.sender,
                            message,
                            repliedMessage?.title,
                        ),
                    )
                }
                visible={!!repliedMessage}
                title={repliedMessage?.title}
                buttonText={lang[user.lang].notificationModel.send}
                placeholder={lang[user.lang].home.typeyourmessage}
            />
        </>
    );
};

export default MessageList;

const MessageItem = ({item, LL, onMessageReply, onOpenBundle, onResponseAgreement, showDelete}) => {
    const dispatch = useDispatch();
    const theme = useSelector(state => state.uiReducer.theme);

    const [isOpen, setIsOpen] = useState(false);
    const {info} = item;
    const title = info.title ? info.title : info[LL + "_title"] ?? info["en_title"];
    const message = info.message ? info.message : info[LL + "_message"] ?? info["en_message"];
    function getTitle() {
        if (info.sender_id > 0) {
            return `${info.sender} - ${title}`;
        }
        return title;
    }
    return (
        <TouchableOpacity
            onPress={() => setIsOpen(prev => !prev)}
            style={[
                styles.messageItemContainer,
                {backgroundColor: getThemeColor("mainBackground", theme)},
            ]}>
            <AppText2 text={getTitle()} color={getThemeColor("nameTextInput", theme)} />
            {showDelete && (
                <TouchableOpacity
                    hitSlop={globalStyles.hitSlop}
                    onPress={() => dispatch(notificationActions.deleteMessage(info.id))}
                    style={{position: "absolute", right: 15, top: 10}}>
                    <Image source={NewImages.icons.delete} style={globalStyles.tinyIcon} />
                </TouchableOpacity>
            )}
            {info.sender_id > 0 && (
                <TouchableOpacity
                    onPress={() => onMessageReply(info)}
                    style={{position: "absolute", left: 15, top: 10}}>
                    <Image source={NewImages.icons.chat} style={globalStyles.tinyIcon} />
                </TouchableOpacity>
            )}
            {isOpen && (
                <>
                    <AppText2
                        text={message}
                        color={getThemeColor("nameTextInput", theme)}
                        style={{marginTop: styleConstants.primaryGap}}
                        type={"textContent2"}
                    />
                    <AppText2
                        text={`(${item.created_at})`}
                        color={getThemeColor("errorMessageColor", theme)}
                        type={"textContent3"}
                        style={{alignSelf: "flex-end", marginTop: 5}}
                    />
                    {info.type > 9 && info.type < 16 && (
                        <EasyButton2
                            text={lang[LL].home.openbundle}
                            onPress={() => onOpenBundle(info.id)}
                            backgroundColor={"primary"}
                            textColor={"contrastColor"}
                            containerStyle={{marginTop: styleConstants.primaryGap}}
                        />
                    )}
                    {info.type > 20 && info.type < 26 && (
                        <View
                            style={[
                                globalStyles.flexRowSpaceEvenly,
                                {marginTop: styleConstants.primaryGap, width: "100%"},
                            ]}>
                            <EasyButton2
                                text={lang[LL].home.refuse}
                                onPress={() => onResponseAgreement(info, 2)}
                                backgroundColor={"primary"}
                                textColor={"contrastColor"}
                                width={"40%"}
                            />
                            <EasyButton2
                                text={lang[LL].home.accept}
                                onPress={() => onResponseAgreement(info, 1)}
                                backgroundColor={"primary"}
                                textColor={"contrastColor"}
                                width={"40%"}
                            />
                        </View>
                    )}
                </>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    messageItemContainer: {
        width: "100%",
        minHeight: 37,
        marginBottom: styleConstants.primaryGap,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 10,
        paddingHorizontal: 15,
    },
});
