import React from "react";
import {ImageBackground, StyleSheet, TextInput, TouchableOpacity, View} from "react-native";
import {SW, SCREEN_RATIO, styleConstants} from "../Helpers";
import {useSelector} from "react-redux";
import {getThemeColor, hexToRgba} from "../Helpers/globalFunctions";
import {Fonts, lang, themeColors} from "../Assets";
import AppText2 from "./AppText2";

const AEAInput2 = props => {
    const LL = useSelector(state => state.authReducer.lang);
    const theme = useSelector(state => state.uiReducer.theme);

    const {
        leftIcon,
        onLeftPressed,
        rightIcon,
        onRightPressed,
        onRef,
        placeholder,
        label,
        containerStyle,
        invalid,
        invalidText,
        borderColor,
        backgroundColor,
        placeholderColor,
        editable,
    } = props;

    function _leftIcon() {
        if (leftIcon) {
            return (
                <TouchableOpacity
                    onPress={() => onLeftPressed && onLeftPressed()}
                    style={styles.leftIcon}>
                    {leftIcon}
                </TouchableOpacity>
            );
        }
    }

    function _rightIcon() {
        if (rightIcon) {
            return (
                <TouchableOpacity
                    onPress={() => onRightPressed && onRightPressed()}
                    style={styles.rightIcon}>
                    {rightIcon}
                </TouchableOpacity>
            );
        }
    }
    return (
        <View style={containerStyle}>
            {label && (
                <AppText2
                    type={"h3"}
                    text={invalid ? `${lang[LL].common.invalid} ${label}` : label}
                    style={{
                        marginBottom: styleConstants.sizeM,
                    }}
                    color={invalid && getThemeColor("errorMessageColor", theme)}
                />
            )}
            <View style={{flexDirection: "row", alignItems: "center", alignSelf: "center"}}>
                {_leftIcon()}
                <TextInput
                    editable={editable}
                    ref={onRef}
                    {...props}
                    returnKeyType={"done"}
                    autoCorrect={false}
                    placeholderTextColor={
                        placeholderColor
                            ? placeholderColor
                            : getThemeColor("textFieldsColor", theme)
                    }
                    placeholder={placeholder}
                    style={{
                        textAlign: props.textAlign && "center",
                        borderColor: invalid
                            ? getThemeColor("errorMessageColor", theme)
                            : borderColor
                            ? borderColor
                            : "transparent",
                        borderWidth: props.borderWidth || 1,
                        borderRadius: 14,
                        backgroundColor: backgroundColor
                            ? backgroundColor
                            : getThemeColor("mainBackground", theme),
                        color: borderColor ? borderColor : getThemeColor("textColor", theme),
                        minHeight: props.height ? props.height * 0.9 : 45 * SW,
                        maxHeight: props.maxHeight ? props.maxHeight : 45 * SW,
                        paddingLeft: props.leftIcon ? 60 * SW : 10 * SW,
                        paddingRight: props.rightIcon ? 60 * SW : 10 * SW,
                        width: props.inputwidth ? props.inputwidth : 299,
                        height: 40,
                        margin: props.margin,
                        marginTop: SCREEN_RATIO < 1.65 ? 5 * SW : 0,
                        marginVertical: props.marginVertical,
                        marginHorizontal: props.marginHorizontal,
                        fontFamily: Fonts.MontserratSemibold,
                    }}
                />
                {_rightIcon()}
            </View>
        </View>
    );
};

export default AEAInput2;

const styles = StyleSheet.create({
    leftIcon: {
        width: 40 * SW,
        height: 40 * SW,
        justifyContent: "center",
        alignItems: "center",
        position: "absolute",
        left: 5 * SW,
    },
    rightIcon: {
        width: 40 * SW,
        height: 40 * SW,
        justifyContent: "center",
        alignItems: "center",
        position: "absolute",
        right: 5 * SW,
    },
});
