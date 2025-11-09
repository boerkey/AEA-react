import React, {useState} from "react";
import {View, StyleSheet, TouchableOpacity, Image, Switch} from "react-native";

import {useDispatch, useSelector} from "react-redux";
import {useNavigation} from "@react-navigation/native";

import {
    AEAInput2,
    AEALoader,
    AppText2,
    BackgroundView,
    BGButton2,
    Header2,
    ScreenContainer,
} from "../../Components";
import {lang, NewImages} from "../../Assets";
import {aeaAxios, globalStyles, screenWidth, styleConstants} from "../../Helpers";
import {getLocationOfTheEntity, getThemeColor, showToast} from "../../Helpers/globalFunctions";
import {authActions} from "../../Redux/Actions";

const VillageSettings = () => {
    const dispatch = useDispatch();
    const navigation = useNavigation();
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);
    const selectedCity = useSelector(state => state.authReducer.selectedCity);
    const gameValues = useSelector(state => state.commonReducer.gameValues);
    const city = user.cities[selectedCity];
    const [cityName, setCityName] = useState(city.name);
    const [loading, setLoading] = useState(false);

    const entityLocation = getLocationOfTheEntity(city);

    function changeLocation(selectedLocationId) {
        setLoading(true);
        return aeaAxios
            .post("change_location", {
                token: user.login_token,
                user_id: user.id,
                location: selectedLocationId,
            })
            .then(res => {
                const data = res.data;
                if (data.result) {
                    showToast(data.result);
                    dispatch(authActions.refresh());
                } else {
                    showToast(data.message);
                }
            })
            .catch(e => console.log(e))
            .finally(() => setLoading(false));
    }

    function changeCityName() {
        return aeaAxios
            .post("change_city_name", {
                token: user.login_token,
                cityid: city.id,
                name: cityName,
                lang: user.lang,
            })
            .then(res => {
                const data = res.data;
                if (data.result) {
                    dispatch(authActions.refresh());
                } else {
                    showToast(data.message);
                }
            })
            .catch(e => console.log(e));
    }

    function destroyCity() {
        aeaAxios
            .post("destroy_city", {
                token: user.login_token,
                user_id: user.id,
                city_id: city.id,
            })
            .then(res => {
                const data = res.data;
                if (data.result) {
                    navigation.pop();
                    dispatch(authActions.setHomeTab("selectedCity", 0));
                    dispatch(authActions.refresh());
                } else {
                    showToast(data.message);
                }
            });
    }
    function changeLocationToClan() {
        aeaAxios
            .post("change_location_to_clan", {
                token: user.login_token,
                user_id: user.id,
            })
            .then(res => {
                const data = res.data;
                if (data.result) {
                    showToast(data.result);
                    dispatch(authActions.refresh());
                } else {
                    showToast(data.message);
                }
            })
            .catch(e => console.log(e));
    }

    function getChangeLocationText(type = "user") {
        if (type === "user") {
            let text =
                user.is_moved === 1
                    ? lang[user.lang].villageSettings.changeLocationOnce
                    : lang[user.lang].villageSettings.changeLocationOnce2;
            text = text.replace("{price}", gameValues.village_teleport_price);
            return text;
        }
        let text =
            user.is_moved === 1
                ? lang[user.lang].villageSettings.changeVillageLocationToClan
                : lang[user.lang].villageSettings.changeVillageLocationToClan2;
        text = text.replace("{price}", gameValues.clan_teleport_price);
        return text;
    }

    function changeCityAutoJoinWar() {
        return aeaAxios
            .post("change_city_auto_join_war", {
                city_id: city.id,
            })
            .then(() => {
                dispatch(authActions.refresh());
            });
    }

    return (
        <ScreenContainer>
            <Header2 title={lang[user.lang].villageSettings.header} />
            <View style={{padding: styleConstants.sizeL, alignItems: "center", height: "92%"}}>
                <AEAInput2
                    maxLength={12}
                    label={lang[user.lang].villageSettings.villageName}
                    value={cityName}
                    onChangeText={setCityName}
                    onRightPressed={changeCityName}
                    rightIcon={
                        cityName.length > 1 &&
                        cityName !== city.name && (
                            <Image source={NewImages.icons.tick} style={{width: 15, height: 15}} />
                        )
                    }
                />
                <View
                    style={{
                        backgroundColor: getThemeColor("mainBackground", theme),
                        alignItems: "center",
                        padding: styleConstants.sizeL,
                        marginTop: styleConstants.sizeL,
                        borderRadius: styleConstants.borderRadiusXLarge,
                        flexDirection: "row",
                        justifyContent: "space-between",
                        width: "100%",
                    }}>
                    <AppText2
                        text={lang[user.lang].villageSettings.autoJoinWar}
                        style={{width: "75%"}}
                    />
                    <Switch
                        value={city.auto_join_war !== 0}
                        trackColor={{
                            false: getThemeColor("primary", theme),
                            true: getThemeColor("lineColor", theme),
                        }}
                        thumbColor={
                            city.auto_join_war
                                ? getThemeColor("primary", theme)
                                : getThemeColor("primary", theme)
                        }
                        onValueChange={changeCityAutoJoinWar}
                    />
                </View>
                {selectedCity === 0 && (
                    <>
                        <AppText2
                            type={"body"}
                            text={lang[user.lang].villageSettings.villageLocation}
                            style={{marginTop: styleConstants.sizeL}}
                        />
                        <AppText2
                            centered
                            type={"body"}
                            text={getChangeLocationText()}
                            style={{marginTop: styleConstants.primaryGap}}
                        />
                        <BackgroundView
                            resizeMode={"stretch"}
                            style={{
                                height: screenWidth(35),
                                width: screenWidth(80),
                                marginTop: styleConstants.sizeL,
                            }}
                            source={NewImages.backgrounds.locationMap}>
                            <View style={[globalStyles.flexRow, {width: "100%", height: "50%"}]}>
                                <TouchableOpacity
                                    onLongPress={() => changeLocation(1)}
                                    style={[
                                        styles.eachLocationContainer,
                                        {
                                            backgroundColor:
                                                entityLocation === "NORTH_WEST"
                                                    ? "rgba(255, 255, 255, 0.55)"
                                                    : "transparent",
                                            borderTopLeftRadius: 16,
                                        },
                                    ]}>
                                    <AppText2
                                        text={lang[user.lang].home.northwest}
                                        type={"body"}
                                        color={getThemeColor("lineColor", theme)}
                                    />
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onLongPress={() => changeLocation(2)}
                                    style={[
                                        styles.eachLocationContainer,
                                        {
                                            backgroundColor:
                                                entityLocation === "NORTH_EAST"
                                                    ? "rgba(255, 255, 255, 0.55)"
                                                    : "transparent",
                                            borderTopRightRadius: 16,
                                        },
                                    ]}>
                                    <AppText2
                                        text={lang[user.lang].home.northeast}
                                        type={"body"}
                                        color={getThemeColor("lineColor", theme)}
                                    />
                                </TouchableOpacity>
                            </View>
                            <TouchableOpacity
                                onLongPress={() => changeLocation(3)}
                                style={[globalStyles.flexRow, {width: "100%", height: "50%"}]}>
                                <View
                                    style={[
                                        styles.eachLocationContainer,
                                        {
                                            backgroundColor:
                                                entityLocation === "SOUTH_WEST"
                                                    ? "rgba(255, 255, 255, 0.55)"
                                                    : "transparent",
                                            borderBottomLeftRadius: 16,
                                        },
                                    ]}>
                                    <AppText2
                                        text={lang[user.lang].home.southwest}
                                        type={"body"}
                                        color={getThemeColor("lineColor", theme)}
                                    />
                                </View>
                                <TouchableOpacity
                                    onLongPress={() => changeLocation(4)}
                                    style={[
                                        styles.eachLocationContainer,
                                        {
                                            backgroundColor:
                                                entityLocation === "SOUTH_EAST"
                                                    ? "rgba(255, 255, 255, 0.55)"
                                                    : "transparent",
                                            borderBottomRightRadius: 16,
                                        },
                                    ]}>
                                    <AppText2
                                        text={lang[user.lang].home.southeast}
                                        type={"body"}
                                        color={getThemeColor("lineColor", theme)}
                                    />
                                </TouchableOpacity>
                            </TouchableOpacity>
                        </BackgroundView>
                        <AppText2
                            style={{marginTop: 7}}
                            text={lang[user.lang].villageSettings.longPressToChange}
                            type={"body"}
                        />
                    </>
                )}

                {selectedCity === 0 && (
                    <View
                        style={{
                            backgroundColor: getThemeColor("mainBackground", theme),
                            alignItems: "center",
                            padding: styleConstants.sizeL,
                            marginTop: styleConstants.sizeL,
                            borderRadius: styleConstants.borderRadiusXLarge,
                        }}>
                        <AppText2
                            centered
                            type={"body"}
                            text={getChangeLocationText("clan")}
                            style={{marginBottom: styleConstants.sizeL}}
                        />
                        <BGButton2
                            text={lang[user.lang].clanPage.change}
                            onPress={changeLocationToClan}
                        />
                    </View>
                )}
                <TouchableOpacity
                    onLongPress={destroyCity}
                    style={{position: "absolute", bottom: 0}}>
                    <AppText2
                        text={lang[user.lang].home.destroyVillage}
                        type={"body"}
                        color={getThemeColor("errorMessageColor", theme)}
                        style={{textDecorationLine: "underline"}}
                    />
                </TouchableOpacity>
            </View>
            {loading && <AEALoader isVisible={loading} modal />}
        </ScreenContainer>
    );
};

export default VillageSettings;

const styles = StyleSheet.create({
    eachLocationContainer: {
        width: "50%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
    },
});
