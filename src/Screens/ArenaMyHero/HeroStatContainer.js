import React from "react";
import {StyleSheet, View} from "react-native";

import {useSelector} from "react-redux";

import {getThemeColor} from "../../Helpers/globalFunctions";
import {AppText2} from "../../Components";
import {lang} from "../../Assets";
import {globalStyles, screenWidth, styleConstants} from "../../Helpers";

const HeroStatContainer = () => {
    const theme = useSelector(state => state.uiReducer.theme);
    const hero = useSelector(state => state.authReducer.hero);
    const user = useSelector(state => state.authReducer.user);

    return (
        <View style={[styles.container, {backgroundColor: getThemeColor("mainBackground", theme)}]}>
            <View style={{width: screenWidth(30)}}>
                <View
                    style={[
                        globalStyles.flexRowSpaceBetween,
                        {marginBottom: styleConstants.sizeM},
                    ]}>
                    <AppText2
                        text={lang[user.lang].common.health}
                        type={"textContent3"}
                        color={getThemeColor("textColor", theme)}
                    />
                    <AppText2
                        text={hero?.health ?? "15"}
                        type={"textContent3"}
                        color={getThemeColor("textColor", theme)}
                    />
                </View>
                <View
                    style={[
                        globalStyles.flexRowSpaceBetween,
                        {marginBottom: styleConstants.sizeM},
                    ]}>
                    <AppText2
                        text={lang[user.lang].common.damage}
                        type={"textContent3"}
                        color={getThemeColor("textColor", theme)}
                    />
                    <AppText2
                        text={hero?.damage ?? "5"}
                        type={"textContent3"}
                        color={getThemeColor("textColor", theme)}
                    />
                </View>
                <View style={[globalStyles.flexRowSpaceBetween]}>
                    <AppText2
                        text={lang[user.lang].common.armor}
                        type={"textContent3"}
                        color={getThemeColor("textColor", theme)}
                    />
                    <AppText2
                        text={hero?.armor ?? "0.25"}
                        type={"textContent3"}
                        color={getThemeColor("textColor", theme)}
                    />
                </View>
            </View>
            <View
                style={{
                    height: "65%",
                    width: 1,
                    backgroundColor: getThemeColor("lineColor", theme),
                    marginHorizontal: styleConstants.primaryGap,
                }}
            />
            <View style={{width: screenWidth(30)}}>
                <View
                    style={[
                        globalStyles.flexRowSpaceBetween,
                        {marginBottom: styleConstants.sizeM},
                    ]}>
                    <AppText2
                        text={lang[user.lang].common.hitRate}
                        type={"textContent3"}
                        color={getThemeColor("textColor", theme)}
                    />
                    <AppText2
                        text={hero?.hit_rate ?? "15"}
                        type={"textContent3"}
                        color={getThemeColor("textColor", theme)}
                    />
                </View>
                <View
                    style={[
                        globalStyles.flexRowSpaceBetween,
                        {marginBottom: styleConstants.sizeM},
                    ]}>
                    <AppText2
                        text={lang[user.lang].common.critRate}
                        type={"textContent3"}
                        color={getThemeColor("textColor", theme)}
                    />
                    <AppText2
                        text={hero?.crit_rate ?? "5"}
                        type={"textContent3"}
                        color={getThemeColor("textColor", theme)}
                    />
                </View>
                <View style={[globalStyles.flexRowSpaceBetween]}>
                    <AppText2
                        text={lang[user.lang].common.dodgeRate}
                        type={"textContent3"}
                        color={getThemeColor("textColor", theme)}
                    />
                    <AppText2
                        text={hero?.dodge_rate ?? "0.25"}
                        type={"textContent3"}
                        color={getThemeColor("textColor", theme)}
                    />
                </View>
            </View>
        </View>
    );
};

export default HeroStatContainer;

const styles = StyleSheet.create({
    container: {
        height: 100,
        marginBottom: styleConstants.primaryGap,
        borderRadius: styleConstants.borderRadiusXLarge,
        paddingHorizontal: styleConstants.primaryGap,
        flexDirection: "row",
        alignItems: "center",
    },
});
