import React, {useState} from "react";
import {Image, ScrollView, StyleSheet, View} from "react-native";

import {useDispatch, useSelector} from "react-redux";

import {lang, NewImages} from "../../Assets";
import {AEAAlert2, AppText2, EasyButton2, TooltipDropdown} from "../../Components";
import {
    getEmpireImage,
    getThemeColor,
    renderNumber,
    showToast,
} from "../../Helpers/globalFunctions";
import {aeaAxios, globalStyles, styleConstants} from "../../Helpers";
import {authActions} from "../../Redux/Actions";
import {getLogoStyles, getVillageStyles, VILLAGE_STYLE_PRICE} from "./logic";

const UseEmerald = ({boosts}) => {
    const dispatch = useDispatch();
    const user = useSelector(state => state.authReducer.user);

    const [showAlert, setShowAlert] = useState(false);
    const [boostDetails, setBoostDetails] = useState({});

    function buyBoost() {
        const {id, price} = boostDetails;
        if (id === 0) {
            return showToast(lang[user.lang].emeraldShop.choosePremiumType);
        }

        if (price > user.emerald) {
            return showToast(lang[user.lang].emeraldShop.notEnoughEmerald);
        }

        aeaAxios
            .post("buy_boosts", {
                user_id: user.id,
                boost_id: id,
                premium_type: id,
            })
            .then(res => {
                showToast(res.data.result);
                dispatch(authActions.refresh());
            });
    }
    function buyStyleImage(type_id, price) {
        if (price > user.emerald) {
            showToast("Uhh..", lang[user.lang].emeraldShop.noEmerald);
            return;
        }

        aeaAxios
            .post("buy_premium_style", {
                token: user.login_token,
                user_id: user.id,
                type: 1,
                type_id,
                price,
            })
            .then(res => {
                showToast(res.data.result);
                dispatch(authActions.refresh());
            });
    }

    function buyVillageStyle(setId) {
        if (VILLAGE_STYLE_PRICE > user.emerald) {
            showToast("Uhh..", lang[user.lang].emeraldShop.noEmerald);
            return;
        }

        aeaAxios
            .post("buy_village_style", {
                set_id: setId,
            })
            .then(res => {
                showToast(res.data.result);
                dispatch(authActions.refresh());
            });
    }

    return (
        <ScrollView contentContainerStyle={{paddingBottom: styleConstants.sizeL * 9}}>
            {boosts.map((item, i) => (
                <BoostItem
                    key={i}
                    item={item}
                    onPress={details => {
                        setBoostDetails(details);
                        setShowAlert(true);
                    }}
                />
            ))}
            <EmpireLogoItem empireId={user.empire_id} LL={user.lang} onBuy={buyStyleImage} />
            <VillageStyleItem setId={2} LL={user.lang} onBuy={() => buyVillageStyle(2)} />
            <VillageStyleItem setId={3} LL={user.lang} onBuy={() => buyVillageStyle(3)} />
            <VillageStyleItem setId={4} LL={user.lang} onBuy={() => buyVillageStyle(4)} />
            <VillageStyleItem setId={5} LL={user.lang} onBuy={() => buyVillageStyle(5)} />
            <AEAAlert2
                minHeight={225}
                title={boostDetails?.title}
                text={boostDetails?.description}
                prompt
                isVisible={showAlert}
                onAccept={buyBoost}
                onClose={() => setShowAlert(false)}
                buttonText={lang[user.lang].marketModal.buy}
            />
        </ScrollView>
    );
};

export default UseEmerald;

const BoostItem = ({item, onPress}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);

    const [index, setIndex] = useState(0);

    const baseId = item.hour_variations[0][0];
    const id = item.hour_variations[index][0];
    const hours = item.hour_variations[index][1];
    const price = item.hour_variations[index][2];

    let headText;
    let text;
    let source;

    switch (baseId) {
        case 1:
            source = NewImages.premiums.general_production_1;
            headText = lang[user.lang].emeraldShop.generalProduction;
            text = lang[user.lang].emeraldShop.generalProductionExplain;
            break;
        case 4:
            source = NewImages.researches[20];
            headText = lang[user.lang].emeraldShop.workerProduction;
            text = lang[user.lang].emeraldShop.workerProductionExplain;
            break;
        case 7:
            source = NewImages.researches[8];
            headText = lang[user.lang].emeraldShop.birthBoost;
            text = lang[user.lang].emeraldShop.birthBoostExplain;
            break;
        case 10:
            source = NewImages.premiums.basic_production_1;
            headText = lang[user.lang].emeraldShop.basicProduction;
            text = lang[user.lang].emeraldShop.basicProductionExplain;
            break;
        case 13:
            source = NewImages.premiums.lux_production_1;
            headText = lang[user.lang].emeraldShop.luxProduction;
            text = lang[user.lang].emeraldShop.luxProductionExplain;
            break;
        case 16:
            source = NewImages.premiums.atk_bonus_1;
            headText = lang[user.lang].emeraldShop.attackBonus;
            text = lang[user.lang].emeraldShop.attackBonusExplain;
            break;
        case 19:
            source = NewImages.premiums.def_bonus_1;
            headText = lang[user.lang].emeraldShop.defenceBonus;
            text = lang[user.lang].emeraldShop.defenceBonusExplain;
            break;
        case 22:
            source = NewImages.premiums.protection;
            headText = lang[user.lang].emeraldShop.alarmBonus;
            text = lang[user.lang].emeraldShop.alarmBonusExplain;
            break;
        case 25:
            source = NewImages.premiums.protection;
            headText = lang[user.lang].emeraldShop.protectionBonus;
            text = lang[user.lang].emeraldShop.protectionBonusExplain;
            break;
    }

    function getOptions() {
        let options = [];
        item.hour_variations.forEach(item => {
            options.push({
                name: item[1] + "h ",
            });
        });
        return options;
    }

    return (
        <View
            style={[
                styles.itemContainer,
                {
                    backgroundColor: getThemeColor("mainBackground", theme),
                    borderColor: getThemeColor("primary", theme),
                },
            ]}
            key={id}>
            <Image source={source} style={{width: 55, height: 55, marginBottom: 5}} />
            <View style={{marginLeft: styleConstants.sizeM, width: "52%"}}>
                <TooltipDropdown
                    onToolTipVisibilityChange={shown => {
                        if (shown) {
                            showToast(text);
                        }
                    }}
                    options={getOptions()}
                    onSelect={i => setIndex(i)}
                    selectedIndex={index}
                    dropdownWidth={"45%"}
                    paddingHorizontal={0}>
                    <AppText2 text={headText} type={"subTitle"} />
                    <View style={[globalStyles.flexRow, {marginTop: styleConstants.sizeS}]}>
                        <AppText2 text={hours + "h"} />
                        <Image
                            source={NewImages.themeIcons[theme].listArrowDown}
                            style={[
                                globalStyles.tinyIcon,
                                {marginLeft: styleConstants.sizeS, marginTop: 2},
                            ]}
                        />
                    </View>
                </TooltipDropdown>
            </View>
            <View style={{width: "28%"}}>
                <View style={globalStyles.flexRow}>
                    <AppText2 text={`${price} ${lang[user.lang].common.emerald}`} />
                    <Image
                        source={NewImages.icons.emerald}
                        style={[globalStyles.tinyIcon, {marginLeft: styleConstants.sizeS}]}
                    />
                </View>
                <EasyButton2
                    onPress={() => onPress({id, hours, price, title: headText, description: text})}
                    containerStyle={{marginTop: styleConstants.sizeS}}
                    width={"105%"}
                    text={lang[user.lang].marketModal.buy}
                    textColor={getThemeColor("contrastColor", theme)}
                    backgroundColor={"primary"}
                />
            </View>
        </View>
    );
};

const EmpireLogoItem = ({empireId, LL, onBuy}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const [selectedLogo, setSelectedLogo] = useState(0);
    const logoStyles = getLogoStyles(empireId, LL);
    const selectedItem = logoStyles[selectedLogo];

    return (
        <View
            style={[
                styles.itemContainer,
                {
                    backgroundColor: getThemeColor("mainBackground", theme),
                    borderColor: getThemeColor("primary", theme),
                },
            ]}>
            <Image
                source={getEmpireImage(empireId, selectedItem.id)}
                style={{width: 55, height: 55, marginBottom: 5}}
            />
            <View style={{marginLeft: styleConstants.sizeM, width: "52%"}}>
                <TooltipDropdown
                    options={logoStyles}
                    onSelect={i => setSelectedLogo(i)}
                    selectedIndex={selectedLogo}
                    dropdownWidth={"45%"}
                    paddingHorizontal={0}>
                    <View style={[globalStyles.flexRow]}>
                        <AppText2 text={logoStyles[selectedLogo].name} type={"subTitle"} />
                        <Image
                            source={NewImages.themeIcons[theme].listArrowDown}
                            style={[
                                globalStyles.tinyIcon,
                                {marginLeft: styleConstants.sizeS, marginTop: 2},
                            ]}
                        />
                    </View>
                </TooltipDropdown>
            </View>
            <View style={{width: "28%"}}>
                <View style={globalStyles.flexRow}>
                    <AppText2
                        text={`${renderNumber(selectedItem.price)} ${lang[LL].common.emerald}`}
                    />
                    <Image
                        source={NewImages.icons.emerald}
                        style={[globalStyles.tinyIcon, {marginLeft: styleConstants.sizeS}]}
                    />
                </View>
                <EasyButton2
                    onPress={() => onBuy(selectedItem.id, selectedItem.price)}
                    containerStyle={{marginTop: styleConstants.sizeS}}
                    width={"105%"}
                    text={lang[LL].marketModal.buy}
                    textColor={getThemeColor("contrastColor", theme)}
                    backgroundColor={"primary"}
                />
            </View>
        </View>
    );
};

const VillageStyleItem = ({setId, LL, onBuy}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const [selectedStyle, setSelectedStyle] = useState(0);
    const villageStyles = getVillageStyles(setId, LL);
    const selectedItem = villageStyles[selectedStyle];

    return (
        <View
            style={[
                styles.itemContainer,
                {
                    backgroundColor: getThemeColor("mainBackground", theme),
                    borderColor: getThemeColor("primary", theme),
                },
            ]}>
            <Image source={selectedItem.image} style={{width: 55, height: 55, marginBottom: 5}} />
            <View style={{marginLeft: styleConstants.sizeM, width: "52%"}}>
                <TooltipDropdown
                    options={villageStyles}
                    onSelect={i => setSelectedStyle(i)}
                    selectedIndex={selectedStyle}
                    dropdownWidth={"45%"}
                    paddingHorizontal={0}>
                    <View style={[globalStyles.flexRow]}>
                        <AppText2 text={villageStyles[selectedStyle].name} type={"subTitle"} />
                        <Image
                            source={NewImages.themeIcons[theme].listArrowDown}
                            style={[
                                globalStyles.tinyIcon,
                                {marginLeft: styleConstants.sizeS, marginTop: 2},
                            ]}
                        />
                    </View>
                </TooltipDropdown>
            </View>
            <View style={{width: "28%"}}>
                <View style={globalStyles.flexRow}>
                    <AppText2
                        text={`${renderNumber(VILLAGE_STYLE_PRICE)} ${lang[LL].common.emerald}`}
                    />
                    <Image
                        source={NewImages.icons.emerald}
                        style={[globalStyles.tinyIcon, {marginLeft: styleConstants.sizeS}]}
                    />
                </View>
                <EasyButton2
                    onPress={() => onBuy(selectedItem.id, selectedItem.price)}
                    containerStyle={{marginTop: styleConstants.sizeS}}
                    width={"105%"}
                    text={lang[LL].marketModal.buy}
                    textColor={getThemeColor("contrastColor", theme)}
                    backgroundColor={"primary"}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    itemContainer: {
        width: "100%",
        height: 79,
        paddingHorizontal: styleConstants.primaryGap,
        paddingVertical: styleConstants.sizeM,
        marginBottom: styleConstants.sizeM,
        flexDirection: "row",
        borderRadius: styleConstants.borderRadius,
        borderWidth: 1,
    },
});
