import React, {useState} from "react";
import {Image, TouchableOpacity, View} from "react-native";

import * as Progress from "react-native-progress";

import {AEAAlert2, AppText2} from "../../Components";
import {lang, NewImages} from "../../Assets";
import {getThemeColor} from "../../Helpers/globalFunctions";
import {styleConstants, globalStyles} from "../../Helpers";
import {useDispatch, useSelector} from "react-redux";
import {commonActions} from "../../Redux/Actions";

const HeroBars = () => {
    const dispatch = useDispatch();
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);
    const hero = useSelector(state => state.authReducer.hero);
    const gameValues = useSelector(state => state.commonReducer.gameValues);

    const [renewType, setRenewType] = useState(1);
    const [showAlert, setShowAlert] = useState(false);
    const [message, setMessage] = useState("");

    const {max_health, health, energy} = hero;

    function showHealWarning(type) {
        let missingHealth = max_health - health;
        let missingEnergy = 100 - energy;
        let message = "";

        if (type === 1 && missingHealth > 0) {
            setRenewType(1);
            message = lang[user.lang].heroSection.renewMessage;
            let typeName = user.lang === "tr" ? "canınızı" : "health";
            let coinCost = missingHealth * gameValues.coin_per_hero_health;
            message = message.replace("{missingAmount}", missingHealth);
            message = message.replace("{typeName}", typeName);
            message = message.replace("{coinCost}", coinCost);
        }
        if (type === 2 && missingEnergy > 0) {
            setRenewType(2);
            message = lang[user.lang].heroSection.renewMessage;
            let typeName = user.lang === "tr" ? "enerjinizi" : "energy";
            let coinCost = missingEnergy * gameValues.coin_per_hero_energy;
            message = message.replace("{missingAmount}", missingEnergy);
            message = message.replace("{typeName}", typeName);
            message = message.replace("{coinCost}", coinCost);
        }
        setMessage(message);
        setShowAlert(true);
    }

    function renewHeroStats() {
        dispatch(commonActions.renewHeroStats(renewType));
    }

    return (
        <>
            <View style={{marginTop: styleConstants.primaryGap}}>
                <View style={globalStyles.flexRowSpaceBetween}>
                    <AppText2 text={lang[user.lang].common.health} />
                    <AppText2 text={hero.health + "/" + hero.max_health} />
                </View>
                <View style={globalStyles.flexRowSpaceBetween}>
                    <Progress.Bar
                        color={getThemeColor("villageName", theme)}
                        unfilledColor={getThemeColor("navIconsColor", theme)}
                        borderColor={getThemeColor("navIconsColor", theme)}
                        style={{marginBottom: 7}}
                        progress={hero?.health / hero?.max_health}
                    />
                    {hero.health < hero.max_health && (
                        <TouchableOpacity
                            onPress={() => showHealWarning(1)}
                            hitSlop={globalStyles.hitSlop}
                            style={{position: "absolute", right: -17, top: -5}}>
                            <Image
                                source={NewImages.themeIcons[theme].add}
                                style={globalStyles.tinyIcon}
                            />
                        </TouchableOpacity>
                    )}
                </View>
                <View style={globalStyles.flexRowSpaceBetween}>
                    <AppText2 text={lang[user.lang].common.energy} />
                    <AppText2 text={hero.energy + "/100"} />
                </View>
                <View style={globalStyles.flexRowSpaceBetween}>
                    <Progress.Bar
                        color={getThemeColor("villageName", theme)}
                        unfilledColor={getThemeColor("navIconsColor", theme)}
                        borderColor={getThemeColor("navIconsColor", theme)}
                        style={{marginBottom: 7}}
                        progress={hero?.energy / 100}
                    />
                    {hero.energy < 100 && (
                        <TouchableOpacity
                            onPress={() => showHealWarning(2)}
                            hitSlop={globalStyles.hitSlop}
                            style={{position: "absolute", right: -17, top: -5}}>
                            <Image
                                source={NewImages.themeIcons[theme].add}
                                style={globalStyles.tinyIcon}
                            />
                        </TouchableOpacity>
                    )}
                </View>
                <View style={globalStyles.flexRowSpaceBetween}>
                    <AppText2 text={lang[user.lang].common.level} />
                    <AppText2 text={hero.exp + "/" + hero.req_exp} />
                </View>
                <Progress.Bar
                    color={getThemeColor("villageName", theme)}
                    unfilledColor={getThemeColor("navIconsColor", theme)}
                    borderColor={getThemeColor("navIconsColor", theme)}
                    progress={hero.exp / hero.req_exp}
                />
            </View>
            <AEAAlert2
                text={message}
                isVisible={showAlert}
                prompt
                onAccept={renewHeroStats}
                onClose={() => setShowAlert(false)}
            />
        </>
    );
};

export default HeroBars;
