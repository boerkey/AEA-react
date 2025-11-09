import React from "react";
import {
    Image,
    Text,
    TouchableOpacity,
    StyleSheet,
    ImageBackground,
    ActivityIndicator,
    View,
} from "react-native";

import {useNavigation} from "@react-navigation/native";
import {CopilotStep, walkthroughable} from "react-native-copilot";

import {globalStyles, SW} from "../Helpers";
import Loader from "./Loader";

import {lang, NewImages} from "../Assets";
import AppText2 from "./AppText2";
import LinearGradient from "react-native-linear-gradient";
import {useDispatch, useSelector} from "react-redux";
import {getThemeColor} from "../Helpers/globalFunctions";
import {authActions} from "../Redux/Actions";

const CopilotView = walkthroughable(View);
const CopilotTouchable = walkthroughable(TouchableOpacity);

const Header2 = ({
    onLeft,
    leftsource = NewImages.icons.left,
    rightsource,
    rightsource2,
    rightIcon,
    onRight,
    onRight2,
    rightLoading,
    rightIcon2,
    leftIcon2,
    leftsource2,
    onLeft2,
    title = "Title",
    topLeftText,
    centerText,
    rightComponent,
}) => {
    const dispatch = useDispatch();
    const LL = useSelector(state => state.authReducer.lang);
    const homePageRefreshing = useSelector(state => state.authReducer.homePageRefreshing);
    const theme = useSelector(state => state.uiReducer.theme);
    const navigation = useNavigation();
    function onLeftPressed() {
        if (onLeft) {
            return onLeft();
        }
        return navigation.pop();
    }

    const {icon} = styles;

    return (
        <LinearGradient
            colors={theme === "dark" ? ["#15283E", "#081019"] : ["#C4DAE4", "#9DBDD0"]}
            style={styles.view}>
            {leftsource && (
                <CopilotStep order={7} text={lang[LL].walkthroughSteps[7]} name={"Left Icon"}>
                    <CopilotTouchable onPress={onLeftPressed} style={styles.leftIcon1}>
                        <Image source={leftsource} style={icon} />
                    </CopilotTouchable>
                </CopilotStep>
            )}

            {leftIcon2 && (
                <TouchableOpacity onPress={onLeft2} style={styles.leftIcon2}>
                    <Image source={leftsource2} style={icon} />
                </TouchableOpacity>
            )}
            <TouchableOpacity
                style={globalStyles.flexRow}
                onPress={() => {
                    if (title === "AEA") {
                        dispatch(authActions.refresh());
                    }
                }}>
                <CopilotStep order={1} text={lang[LL].walkthroughSteps[1]} name={"AEA"}>
                    <CopilotView>
                        <AppText2
                            type={"h2"}
                            text={homePageRefreshing ? " " : title}
                            maxLength={20}
                        />
                    </CopilotView>
                </CopilotStep>
                {homePageRefreshing && (
                    <ActivityIndicator
                        style={{marginLeft: -10}}
                        color={getThemeColor("white", theme)}
                    />
                )}
            </TouchableOpacity>

            {rightIcon && (
                <CopilotStep order={8} text={lang[LL].walkthroughSteps[8]} name={"Right Icon"}>
                    <CopilotTouchable onPress={onRight} style={styles.rightIcon1}>
                        <ImageBackground source={rightsource} style={icon} resizeMode={"contain"}>
                            <Text style={styles.topLeftText}>{topLeftText}</Text>
                            <AppText2
                                text={centerText}
                                type={"caption2"}
                                color={getThemeColor("errorMessageColor", theme)}
                                style={{marginTop: -3}}
                            />
                        </ImageBackground>
                    </CopilotTouchable>
                </CopilotStep>
            )}
            {rightIcon2 && (
                <TouchableOpacity onPress={onRight2} style={styles.rightIcon2}>
                    <Image source={rightsource2} style={icon} />
                </TouchableOpacity>
            )}
            {rightComponent}
            {rightLoading && <Loader style={styles.rightIcon1} />}
        </LinearGradient>
    );
};

export default Header2;

const styles = StyleSheet.create({
    view: {
        padding: 12 * SW,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#FFFCDD",

        elevation: 5,
        shadowColor: "#000",
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.15,
        zIndex: 1,
    },
    text: {
        fontSize: 9.2 * SW,
        // marginRight: 1.5*SW,
        marginTop: -2 * SW,
        fontWeight: "bold",
    },
    topLeftText: {
        fontSize: 12 * SW,
        alignSelf: "center",
        position: "absolute",
        left: 0,
        marginLeft: -2 * SW,
        marginTop: -2 * SW,
        borderRadius: 5 * SW,
        color: "#AC1F23",
    },
    leftIcon1: {
        position: "absolute",
        left: 5,
        margin: 10 * SW,
    },
    leftIcon2: {
        position: "absolute",
        left: 50 * SW,
        margin: 10 * SW,
    },
    rightIcon1: {
        position: "absolute",
        right: 0,
        margin: 10 * SW,
    },
    rightIcon2: {
        position: "absolute",
        right: 50 * SW,
        margin: 10 * SW,
    },
    icon: {
        width: 28 * SW,
        height: 28 * SW,
        padding: 9 * SW,
        alignItems: "center",
        justifyContent: "center",
    },
});
