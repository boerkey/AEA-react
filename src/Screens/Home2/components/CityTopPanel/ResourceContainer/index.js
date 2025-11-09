import React, {useEffect, useState} from "react";
import {Image, View, StyleSheet, TouchableOpacity, Platform} from "react-native";

import {useDispatch, useSelector} from "react-redux";
import mobileAds, {RewardedAd, RewardedAdEventType, TestIds} from "react-native-google-mobile-ads";
import {check, PERMISSIONS, request, RESULTS} from "react-native-permissions";
import {walkthroughable, CopilotStep} from "react-native-copilot";

import {getThemeColor, showToast} from "../../../../../Helpers/globalFunctions";
import {lang, NewImages} from "../../../../../Assets";
import {AppText2} from "../../../../../Components";
import {aeaAxios, globalStyles, styleConstants} from "../../../../../Helpers";
import {authActions} from "../../../../../Redux/Actions";

const CopilotView = walkthroughable(View);

const ResourceContainer = ({city}) => {
    const dispatch = useDispatch();
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);

    const iosAdIds = useSelector(state => state.authReducer.iosAdIds);
    const androidAdIds = useSelector(state => state.authReducer.androidAdIds);

    const [adsLoaded, setAdsLoaded] = useState(false);
    let unsubscribeLoaded;
    let unsubscribeEarned;

    useEffect(() => {
        initGoogleAds();

        return () => {
            // Cleanup the listeners when the component is unmounted
            if (unsubscribeLoaded) unsubscribeLoaded();
            if (unsubscribeEarned) unsubscribeEarned();
        };
    }, []);

    function initGoogleAds() {
        mobileAds()
            .setRequestConfiguration({
                testDeviceIdentifiers: ["EMULATOR"],
            })
            .then(async () => {
                const result = await check(PERMISSIONS.IOS.APP_TRACKING_TRANSPARENCY);
                if (result === RESULTS.DENIED) {
                    // The permission has not been requested, so request it.
                    await request(PERMISSIONS.IOS.APP_TRACKING_TRANSPARENCY);
                }

                const adapterStatuses = await mobileAds().initialize();
                const adUnitId = __DEV__
                    ? TestIds.REWARDED
                    : Platform.OS === "ios"
                    ? iosAdIds[0]
                    : androidAdIds[0];
                this.rewarded = RewardedAd.createForAdRequest(adUnitId);
                this.rewarded.load();

                unsubscribeLoaded = this.rewarded.addAdEventListener(
                    RewardedAdEventType.LOADED,
                    () => {
                        setAdsLoaded(true);
                    },
                );
                unsubscribeEarned = this.rewarded.addAdEventListener(
                    RewardedAdEventType.EARNED_REWARD,
                    reward => {
                        setAdsLoaded(false);
                        uploadEmeralds();
                    },
                );
            })
            .catch(e => {
                console.log("ERRR");
            });
    }

    function uploadEmeralds() {
        return aeaAxios
            .post("gain_ads_emeralds", {
                user_id: user.id,
            })
            .then(res => {
                dispatch(authActions.refresh());
                setTimeout(() => showToast(res.data.result), 2000);
                this.rewarded?.load();
            });
    }

    return (
        <CopilotStep order={2} text={lang[user.lang].walkthroughSteps[2]}>
            <CopilotView
                style={[
                    styles.container,
                    {
                        backgroundColor: getThemeColor("mainBackground", theme),
                    },
                ]}>
                <View style={styles.each}>
                    <Image source={NewImages.icons.food} style={styles.icon} />
                    <AppText2 text={city.food} number type={"caption1"} />
                </View>
                <View style={styles.each}>
                    <Image source={NewImages.icons.wood} style={styles.icon} />
                    <AppText2 text={city.wood} number type={"caption1"} />
                </View>
                <View style={styles.each}>
                    <Image source={NewImages.icons.stone} style={styles.icon} />
                    <AppText2 text={city.stone} number type={"caption1"} />
                </View>
                <View style={styles.each}>
                    <Image source={NewImages.icons.iron} style={styles.icon} />
                    <AppText2 text={city.iron} number type={"caption1"} />
                </View>
                <View style={styles.each}>
                    <Image source={NewImages.icons.gold} style={styles.icon} />
                    <AppText2 text={city.gold} number type={"caption1"} />
                </View>
                <View style={styles.each}>
                    <Image source={NewImages.icons.science} style={styles.icon} />
                    <AppText2 text={city.science} number type={"caption1"} />
                </View>
                <View
                    style={{
                        width: 0.5,
                        height: 30,
                        backgroundColor: getThemeColor("lineColor", theme),
                        marginHorizontal: 2,
                    }}
                />
                <View style={styles.each}>
                    <Image source={NewImages.icons.coin} style={styles.moneyIcon} />
                    <AppText2 text={user.coin} number type={"caption1"} />
                </View>
                <View style={styles.each}>
                    <Image source={NewImages.icons.emerald} style={styles.moneyIcon} />
                    <AppText2 text={user.emerald} number type={"caption1"} />
                </View>
                {adsLoaded && (
                    <TouchableOpacity
                        onPress={() => this.rewarded?.show()}
                        hitSlop={globalStyles.hitSlop}
                        style={{
                            position: "absolute",
                            top: -5,
                            right: -5,
                        }}>
                        <Image
                            source={NewImages.themeIcons[theme].add}
                            style={globalStyles.tinyIcon}
                        />
                    </TouchableOpacity>
                )}
            </CopilotView>
        </CopilotStep>
    );
};

export default ResourceContainer;

const styles = StyleSheet.create({
    container: {
        width: "100%",
        height: 49,
        marginTop: 5,
        borderRadius: styleConstants.borderRadius,
        paddingVertical: 6,
        paddingHorizontal: styleConstants.primaryGap,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    icon: {
        width: 23,
        height: 23,
    },
    each: {
        width: "11%",
        alignItems: "center",
    },
    moneyIcon: {
        width: 20,
        height: 20,
        marginTop: 2,
        marginBottom: 1,
    },
});
