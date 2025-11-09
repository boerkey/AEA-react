import React from "react";
import {RefreshControl, ScrollView, View} from "react-native";

import {useDispatch, useSelector} from "react-redux";

import {AppText2} from "../../Components";
import {commonActions} from "../../Redux/Actions";
import {getThemeColor} from "../../Helpers/globalFunctions";
import {styleConstants} from "../../Helpers";

const BattleMessages = ({battleId}) => {
    const dispatch = useDispatch();
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);

    const arenaMessagesLoading = useSelector(state => state.commonReducer.arenaMessagesLoading);
    const arenaBattleMessages = useSelector(state => state.commonReducer.arenaBattleMessages);

    const hero1Color = getThemeColor("errorMessageColor", theme);
    const hero2Color = "#488360";

    function renderBattleMessage() {
        let messagesArr = [];
        let lang = user.lang;
        // const reversedMessages = arenaBattleMessages.reverse();
        Object.keys(arenaBattleMessages).map((key, index) => {
            let messages = arenaBattleMessages[key];
            let upKey = "a" + key;
            messagesArr.push(
                <View key={upKey + index}>
                    <AppText2 text={`Round ${messages[0].round}`} centered />
                </View>,
            );
            let k = 0;
            messages.map((messageObj, i) => {
                messagesArr.push(
                    <View key={index + "s" + i}>
                        <AppText2
                            text={
                                i +
                                1 +
                                ". " +
                                (lang === "tr" ? messageObj.tr_message : messageObj.en_message)
                            }
                            color={i % 2 === 0 ? hero1Color : hero2Color}
                            style={{marginTop: styleConstants.sizeM}}
                        />
                    </View>,
                );
                k++;
            });
            messagesArr.push(<View key={index + "x"} style={{height: 10}} />);
        });
        return messagesArr;
    }

    if (arenaBattleMessages.length === 0) {
        return;
    }

    return (
        <ScrollView
            contentContainerStyle={{paddingBottom: styleConstants.sizeL}}
            style={{
                backgroundColor: getThemeColor("mainBackground", theme),
                marginTop: styleConstants.sizeM,
                padding: styleConstants.sizeML,
                height: "65%",
                borderRadius: styleConstants.borderRadiusLarge,
            }}
            refreshControl={
                <RefreshControl
                    refreshing={arenaMessagesLoading}
                    onRefresh={() => dispatch(commonActions.getArenaBattleDetail(battleId))}
                />
            }>
            {renderBattleMessage()}
        </ScrollView>
    );
};
export default BattleMessages;
