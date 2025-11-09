import {Image, Switch, View} from "react-native";

import {lang, NewImages} from "../../Assets";
import {globalStyles, styleConstants} from "../../Helpers";
import {getThemeColor} from "../../Helpers/globalFunctions";
import {AppText2} from "../../Components";

export function getBoostsList(settings, theme, LL, onSwitch) {
    const list = [];
    for (let i = 1; i <= 9; i++) {
        let name, key, image, action;
        switch (i) {
            case 1:
                {
                    key = "protection_hours";
                    name = lang[LL].emeraldShop.protectionBonus;
                    image = NewImages.premiums.protection;
                    action = "cancel";
                }
                break;
            case 2:
                {
                    key = "war_pre1_duration";
                    name = lang[LL].emeraldShop.attackBonus;
                    image = NewImages.premiums.atk_bonus_1;
                    action = "switch";
                }
                break;
            case 3:
                {
                    key = "war_pre2_duration";
                    name = lang[LL].emeraldShop.defenceBonus;
                    image = NewImages.premiums.def_bonus_1;
                    action = "switch";
                }
                break;
            case 4:
                {
                    key = "war_pre3_duration";
                    name = lang[LL].emeraldShop.alarmBonus;
                    image = NewImages.premiums.protection;
                }
                break;
            case 5:
                {
                    key = "eco_pre1_duration";
                    name = lang[LL].emeraldShop.generalProduction;
                    image = NewImages.premiums.general_production_1;
                    action = "switch";
                }
                break;
            case 6:
                {
                    key = "eco_pre2_duration";
                    name = lang[LL].emeraldShop.basicProduction;
                    image = NewImages.premiums.basic_production_1;
                    action = "switch";
                }
                break;
            case 7:
                {
                    key = "eco_pre3_duration";
                    name = lang[LL].emeraldShop.luxProduction;
                    image = NewImages.premiums.lux_production_1;
                    action = "switch";
                }
                break;
            case 8:
                {
                    key = "eco_pre4_duration";
                    name = lang[LL].emeraldShop.workerProduction;
                    image = NewImages.researches[20];
                    action = "switch";
                }
                break;
            case 9:
                {
                    key = "eco_pre5_duration";
                    name = lang[LL].emeraldShop.birthBoost;
                    image = NewImages.researches[8];
                }
                break;
        }
        const premiumName = key.replace("_duration", "");
        const status = settings[premiumName];
        if (settings[key] > 0) {
            list.push(
                <View
                    key={i}
                    style={{
                        width: "100%",
                        height: 82,
                        borderRadius: styleConstants.borderRadiusSmall,
                        borderColor: getThemeColor("primary", theme),
                        backgroundColor: getThemeColor("mainBackground", theme),
                        marginBottom: styleConstants.primaryGap,
                        padding: styleConstants.sizeM,
                        flexDirection: "row",
                        justifyContent: "space-between",
                        borderWidth: 1,
                    }}>
                    <Image source={image} style={{height: 63, width: 63}} />
                    <View style={{marginLeft: styleConstants.sizeM, width: "62%"}}>
                        <AppText2 text={name} color={getThemeColor("textInputColor", theme)} />
                        <View style={[globalStyles.flexRow, {marginTop: styleConstants.sizeM}]}>
                            <Image source={NewImages.icons.time} style={globalStyles.normalIcon} />
                            <AppText2
                                text={`${lang[LL].GA.remainingTime}: ${settings[key]} ${lang[LL].home.hour}`}
                                color={getThemeColor("errorMessageColor", theme)}
                            />
                        </View>
                    </View>
                    <View style={{width: "19%"}}>
                        {action === "switch" && (
                            <Switch
                                value={status > 0}
                                trackColor={{
                                    false: getThemeColor("primary", theme),
                                    true: getThemeColor("lineColor", theme),
                                }}
                                thumbColor={
                                    status
                                        ? getThemeColor("primary", theme)
                                        : getThemeColor("primary", theme)
                                }
                                onValueChange={() => onSwitch(premiumName)}
                            />
                        )}
                        {action === "cancel" && (
                            <AppText2
                                onPress={() => onSwitch("protection_hours")}
                                text={lang[LL].home.cancel}
                                color={getThemeColor("errorMessageColor", theme)}
                            />
                        )}
                    </View>
                </View>,
            );
        }
    }
    return list;
}
