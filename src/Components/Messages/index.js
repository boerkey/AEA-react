import React, {useEffect, useRef, useState} from "react";
import {View, StyleSheet, TouchableOpacity} from "react-native";

import {firebase} from "@react-native-firebase/database";
import {useSelector} from "react-redux";
import Toast from "react-native-toast-message";
import Modal from "react-native-modal";

import {AppText2, Header2, ScreenContainer} from "../index";
import {globalFunctions, globalStyles, screenWidth, styleConstants} from "../../Helpers";
import {getThemeColor} from "../../Helpers/globalFunctions";
import {lang} from "../../Assets";

import {getChatList} from "./logic";
import Chat from "./Chat";
import MessageList from "./MessageList";
import {toastConfig} from "../../../App";

const Messages = ({isVisible, onClose}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);

    const [tab, setTab] = useState(2);
    const [loading, setLoading] = useState(true);
    const [chatIndex, setChatIndex] = useState(0);
    const [chatLimitNumber, setChatLimitNumber] = useState(30);
    const [chatList, setChatList] = useState(getChatList(user));
    const [chatMessages, setChatMessages] = useState([]);

    const chatRef = useRef(null);

    useEffect(() => {
        if (isVisible) {
            globalFunctions.playMusic("page");
        }
    }, [isVisible]);

    useEffect(() => {
        chatRef.current = firebase.database().ref(chatList[chatIndex].reference);
        chatRef.current.limitToLast(chatLimitNumber).on("value", onValue);

        firebase
            .database()
            .ref(`Users/${user.id}`)
            .on("value", userQ => {
                if (userQ.val()) {
                    return setChatList(getChatList(user, userQ.val()));
                }
            });
    }, []);

    function onChatRoomSwitch(index) {
        setChatMessages([]);
        setLoading(true);
        chatRef.current?.off();
        chatRef.current = firebase.database().ref(chatList[index].reference);
        chatRef.current.limitToLast(chatLimitNumber).on("value", onValue);
        setChatIndex(index);
    }

    function onValue(snapshot) {
        let keys = snapshot._snapshot.childKeys;
        let data = snapshot.val();
        let array = [];
        keys.map(key => {
            array.push({
                ...data[key],
                key,
            });
        });
        let lastItem = array[array.length - 1];
        if (lastItem) {
            if (lastItem.user_id !== user.id) {
                globalFunctions.playMusic("message");
            }
        }
        setChatMessages(array);
        setLoading(false);
    }
    function deleteMessage(item) {
        chatRef.current?.child(item.key).remove();
    }

    function getTabText(i) {
        let text = "";
        switch (i) {
            case 0:
                text = lang[user.lang].notificationModel.messages;
                break;
            case 1:
                text = lang[user.lang].notificationModel.gameNews;
                break;
            case 2:
                text = lang[user.lang].notificationModel.chat;
                break;
        }
        return text;
    }

    function getTabs() {
        let tabs = [],
            text = "";
        for (let i = 0; i < 3; i++) {
            tabs.push(
                <TouchableOpacity
                    key={i}
                    onPress={() => setTab(i)}
                    style={[
                        styles.tab,
                        {
                            backgroundColor: getThemeColor(
                                tab === i ? "primary" : "mainBackground",
                                theme,
                            ),
                        },
                    ]}>
                    <AppText2
                        text={getTabText(i)}
                        color={getThemeColor(
                            tab === i ? "textColorButton" : "nameTextInput",
                            theme,
                        )}
                    />
                </TouchableOpacity>,
            );
        }
        return tabs;
    }

    function renderTabs() {
        if (tab < 2) {
            return <MessageList tab={tab} />;
        }
        switch (tab) {
            case 2:
                return (
                    <Chat
                        onMessageDelete={deleteMessage}
                        chatRef={chatRef}
                        chatMessages={chatMessages}
                        chatIndex={chatIndex}
                        chatList={chatList}
                        onChatRoomChange={onChatRoomSwitch}
                        loading={loading}
                        onClose={onClose}
                    />
                );
        }
    }

    return (
        <Modal
            isVisible={isVisible}
            onModalHide={onClose}
            onBackdropPress={onClose}
            onBackButtonPress={onClose}
            style={{margin: 0}}>
            <ScreenContainer>
                <Header2 title={getTabText(tab)} onLeft={onClose} />
                <View style={{padding: styleConstants.primaryGap}}>
                    <View style={globalStyles.flexRowSpaceBetween}>{getTabs()}</View>
                    {renderTabs()}
                </View>
            </ScreenContainer>
            <Toast config={toastConfig} />
        </Modal>
    );
};

export default Messages;

const styles = StyleSheet.create({
    tab: {
        width: screenWidth(28),
        height: 29,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
    },
});
