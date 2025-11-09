import React from "react";
import {Image, StyleSheet, TouchableOpacity, View} from "react-native";

import * as Progress from "react-native-progress";

import {getThemeColor} from "../../Helpers/globalFunctions";
import AppText2 from "../../Components/AppText2";
import {useSelector} from "react-redux";
import {NewImages} from "../../Assets";
import {globalStyles} from "../../Helpers";

export const DoCrafting = ({
    text,
    onPress,
    onLongPress,
    width = "100%",
    marginTop,
    containerStyle,
    textStyle,
    disabled,
    hitSlop,
    minifyLength,
}) => {
    const user = useSelector(state => state.authReducer.user);
    const craftCounter = useSelector(state => state.authReducer.craftCounter);
    const theme = useSelector(state => state.uiReducer.theme);
    const conditionalStyle = {
        width,
        height: user.crafting ? 48 : 29,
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
                    backgroundColor: getThemeColor("mainBackground", theme),
                    borderColor: getThemeColor("primary", theme),
                },
                containerStyle,
            ]}>
            <View style={globalStyles.flexRow}>
                <Image
                    source={NewImages.themeIcons[theme].anvil}
                    style={{width: 13, height: 13, marginRight: 5}}
                />
                <AppText2
                    minifyLength={minifyLength}
                    divideAndCutLength={12}
                    text={craftCounter > 0 ? text + " " + craftCounter : text}
                    type={craftCounter ? "textContent3" : "body"}
                    style={[
                        textStyle,
                        {
                            opacity: disabled ? 0.5 : 1,
                        },
                    ]}
                    color={getThemeColor("navIconsColor", theme)}
                />
            </View>
            {user.crafting && (
                <Progress.Bar
                    width={126}
                    color={getThemeColor("primary", theme)}
                    borderColor={"white"}
                    unfilledColor={"white"}
                    progress={user.crafting.experience / user.crafting.req_experience}
                    style={{marginTop: 8}}
                />
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        alignSelf: "center",
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 1,
    },
});
