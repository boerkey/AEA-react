import React from "react";
import {TouchableOpacity, StyleSheet} from "react-native";

import {useSelector} from "react-redux";

import {SH, SW} from "../../Helpers";
import AppText2 from "../AppText2";
import {getThemeColor} from "../../Helpers/globalFunctions";

const EasyButton2 = ({
    text,
    onPress,
    onLongPress,
    width = 146,
    height = 29,
    marginTop,
    containerStyle,
    textStyle,
    disabled,
    hitSlop,
    minifyLength,
    backgroundColor = "mainBackground",
    textColor = "navIconsColor",
    textType = "body",
}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const conditionalStyle = {
        width,
        height,
        marginTop,
    };

    return (
        <TouchableOpacity
            hitSlop={hitSlop}
            onLongPress={onLongPress}
            onPress={() => {
                if (onPress && !disabled) {
                    onPress();
                }
            }}
            style={[
                conditionalStyle,
                styles.container,
                {
                    backgroundColor: getThemeColor(backgroundColor, theme),
                },
                containerStyle,
            ]}>
            <AppText2
                minifyLength={minifyLength}
                text={text}
                type={textType}
                style={[
                    textStyle,
                    {
                        opacity: disabled ? 0.5 : 1,
                    },
                ]}
                color={getThemeColor(textColor, theme)}
            />
        </TouchableOpacity>
    );
};

export default EasyButton2;

const styles = StyleSheet.create({
    container: {
        alignSelf: "center",
        borderRadius: 8 * SW,
        alignItems: "center",
        justifyContent: "center",
    },
});
