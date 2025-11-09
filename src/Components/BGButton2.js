import React from "react";
import {ImageBackground, TouchableOpacity, StyleSheet} from "react-native";

import {useSelector} from "react-redux";

import AppText2 from "./AppText2";
import {NewImages} from "../Assets";
import {getThemeColor} from "../Helpers/globalFunctions";

const BGButton2 = ({
    onPress,
    onLongPress,
    disabled,
    text = "",
    textColor,
    style,
    type = "primary",
    resizeMode = "cover",
    leftIcon,
}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    return (
        <TouchableOpacity
            style={{zIndex: 1, elevation: 1}}
            disabled={disabled}
            onPress={onPress}
            onLongPress={onLongPress && onLongPress}>
            <ImageBackground
                resizeMode={resizeMode}
                style={[styles.container, {opacity: disabled ? 0.5 : 1}, style]}
                source={NewImages.buttons[type]}>
                {leftIcon && leftIcon}
                <AppText2
                    text={text.toUpperCase()}
                    type={"button"}
                    color={
                        type === "secondary"
                            ? getThemeColor("navIconsColor", theme)
                            : textColor
                            ? textColor
                            : "#323232"
                    }
                />
            </ImageBackground>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        justifyContent: "center",
        width: 211.82,
        height: 39.81,
        alignItems: "center",
        flexDirection: "row",
    },
});

export default BGButton2;
