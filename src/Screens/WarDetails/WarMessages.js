import React from "react";
import {FlatList, View} from "react-native";

import {useSelector} from "react-redux";

import {AppText2} from "../../Components";
import {getScreenHeight, globalStyles, styleConstants} from "../../Helpers";
import {getThemeColor} from "../../Helpers/globalFunctions";

const WarMessages = ({war}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);
    const {messages} = war;

    return (
        <View
            style={{
                width: "100%",
                height: getScreenHeight(25, false),
                marginTop: styleConstants.primaryGap,
                backgroundColor: getThemeColor("mainBackground", theme),
                borderRadius: styleConstants.borderRadiusXLarge,
                padding: styleConstants.primaryGap,
            }}>
            <FlatList
                data={messages}
                renderItem={({item, index}) => (
                    <WarMessageItem item={item} index={index} messages={messages} LL={user.lang} />
                )}
            />
        </View>
    );
};

export default WarMessages;

const WarMessageItem = ({item, index, messages, LL}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const message = item[LL + "_message"] ?? item.en_message;
    const {round} = item;
    const prevMessage = messages[index + 1];

    const side1Color = getThemeColor("errorMessageColor", theme);
    const side2Color = "#488360";

    return (
        <View style={[globalStyles.flexRow, {marginBottom: styleConstants.sizeS}]}>
            <AppText2
                text={`R${round + 1}) ${message}`}
                color={item.side_id === 1 ? side1Color : side2Color}
                type={"textContent3"}
            />
            {prevMessage?.side_id !== item.side_id && <View style={{marginVertical: 5}} />}
            {prevMessage && prevMessage.round !== round && (
                <View
                    style={{
                        width: "100%",
                        height: 0.5,
                        marginVertical: 10,
                    }}
                />
            )}
        </View>
    );
};
