import React, {useState} from "react";
import {Image, Text, TouchableOpacity, View} from "react-native";

import {SH, SW, colors} from "../../Helpers";
import {lang} from "../../Assets/Language";
import {Images} from "../../Images";
import {AppText} from "../../Components";

import styles from "./styles";

export function renderPremiumExplainTexts(id, seconderTagText, explainText, user) {
    let show = false;
    let row;
    let headText;
    let text;
    let source;

    switch (id) {
        case 1:
            source = Images.premiums.general_production_1;
            row = 1;
            headText = lang[user.lang].emeraldShop.generalProduction;
            text = lang[user.lang].emeraldShop.generalProductionExplain;
            show = true;
            break;
        case 4:
            source = Images.researches[20];
            row = 2;
            headText = lang[user.lang].emeraldShop.workerProduction;
            text = lang[user.lang].emeraldShop.workerProductionExplain;
            show = true;
            break;
        case 7:
            source = Images.researches[8];
            row = 3;
            headText = lang[user.lang].emeraldShop.birthBoost;
            text = lang[user.lang].emeraldShop.birthBoostExplain;
            show = true;
            break;
        case 10:
            source = Images.premiums.basic_production_1;
            row = 4;
            headText = lang[user.lang].emeraldShop.basicProduction;
            text = lang[user.lang].emeraldShop.basicProductionExplain;
            show = true;
            break;
        case 13:
            source = Images.premiums.lux_production_1;
            row = 5;
            headText = lang[user.lang].emeraldShop.luxProduction;
            text = lang[user.lang].emeraldShop.luxProductionExplain;
            show = true;
            break;
        case 16:
            source = Images.premiums.atk_bonus_1;
            row = 6;
            headText = lang[user.lang].emeraldShop.attackBonus;
            text = lang[user.lang].emeraldShop.attackBonusExplain;
            show = true;
            break;
        case 19:
            source = Images.premiums.def_bonus_1;
            row = 7;
            headText = lang[user.lang].emeraldShop.defenceBonus;
            text = lang[user.lang].emeraldShop.defenceBonusExplain;
            show = true;
            break;
        case 22:
            source = Images.premiums.protection;
            row = 8;
            headText = lang[user.lang].emeraldShop.alarmBonus;
            text = lang[user.lang].emeraldShop.alarmBonusExplain;
            show = true;
            break;
        case 25:
            source = Images.premiums.protection;
            row = 9;
            headText = lang[user.lang].emeraldShop.protectionBonus;
            text = lang[user.lang].emeraldShop.protectionBonusExplain;
            show = true;
            break;
    }

    if (show) {
        return (
            <View style={{marginTop: 7 * SH}}>
                <AppText style={seconderTagText} text={`${row}) ${headText}`} />
                <View style={{flexDirection: "row", justifyContent: "space-evenly"}}>
                    <AppText style={explainText}>{text}</AppText>
                    <Image source={source} style={{width: 85 * SW, height: 85 * SW}} />
                </View>
            </View>
        );
    }
}

export function renderBonusView(gameDetails, user) {
    if (gameDetails.purchase_event_duration > 0) {
        let hours = user.lang === "tr" ? "saat" : "hours";
        return (
            <View style={{flexDirection: "column", marginTop: 5 * SH, marginHorizontal: 10 * SW}}>
                <AppText
                    style={{
                        textAlign: "center",
                        color: "rgba(187, 83, 39, 1)",
                        fontSize: 15 * SW,
                    }}>
                    {lang[user.lang].emeraldShop.purchaseBonusActive}
                </AppText>
                <Text
                    style={{
                        textAlign: "center",
                        fontSize: 12 * SW,
                        color: colors.black,
                        fontWeight: "600",
                    }}>
                    {lang[user.lang].emeraldShop.purchaseBonusExplain}
                    <Text style={{color: "#246e38"}}>%{gameDetails.purchase_bonus}</Text>
                </Text>
                <View
                    style={{
                        flexDirection: "row",
                        alignSelf: "center",
                        alignItems: "center",
                        marginLeft: 5 * SW,
                    }}>
                    <Text
                        style={{
                            textAlign: "center",
                            fontSize: 15 * SW,
                            color: colors.black,
                            fontWeight: "600",
                        }}>
                        {lang[user.lang].emeraldShop.duration}:
                        <Text style={{color: "#851A1D"}}>
                            {" "}
                            {gameDetails.purchase_event_duration} {hours}
                        </Text>
                    </Text>
                    <Image
                        source={Images.icons.time}
                        style={{width: 40 * SW, height: 40 * SW, marginLeft: 2 * SW}}
                    />
                </View>
            </View>
        );
    }
}

export function renderPremiumImages(image_id, user) {
    let empire_id = user.empire_id;
    let source;

    if (empire_id === 1) {
        switch (image_id) {
            case 1:
                source = Images.empires[11];
                break;
            case 2:
                source = Images.empires[12];
                break;
            case 3:
                source = Images.empires[13];
                break;
        }
    }
    if (empire_id === 2) {
        switch (image_id) {
            case 1:
                source = Images.empires[21];
                break;
            case 2:
                source = Images.empires[22];
                break;
            case 3:
                source = Images.empires[23];
                break;
        }
    }
    if (empire_id === 3) {
        switch (image_id) {
            case 1:
                source = Images.empires[31];
                break;
            case 2:
                source = Images.empires[32];
                break;
            case 3:
                source = Images.empires[33];
                break;
        }
    }
    if (empire_id === 4) {
        switch (image_id) {
            case 1:
                source = Images.empires[41];
                break;
            case 2:
                source = Images.empires[42];
                break;
            case 3:
                source = Images.empires[43];
                break;
        }
    }

    return source;
}

export const DropdownSelectableList = ({
    items,
    onSelect,
    userLang,
    selectedId,
    showTitle = false,
}) => {
    const [open, setOpen] = useState(!showTitle);
    return (
        <View>
            {showTitle && (
                <TouchableOpacity
                    onPress={() => setOpen(prev => !prev)}
                    style={styles.premiumListContainer}>
                    <Text style={styles.emeraldPriceText}>{open ? "Close" : "Open"}</Text>
                    <Image
                        source={Images.icons[open ? "bottom" : "top"]}
                        style={styles.emeraldIcon}
                    />
                </TouchableOpacity>
            )}
            {open &&
                items.map((item, i) => {
                    const [id, time, price] = item;
                    return (
                        <TouchableOpacity
                            onPress={() => onSelect(id, price)}
                            style={[
                                styles.premiumPriceContainer,
                                {
                                    backgroundColor: selectedId === id ? "#C2C76C" : "#F6E5C3",
                                },
                            ]}
                            key={i}>
                            <View style={{flexDirection: "row", alignItems: "center"}}>
                                <Image source={Images.icons.time} style={styles.emeraldIcon} />
                                <Text style={styles.emeraldAmountText2}>
                                    {time} {lang[userLang].emeraldShop.hours}
                                </Text>
                            </View>
                            <View
                                style={{
                                    flexDirection: "row",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                }}>
                                <Text style={styles.emeraldPriceText}>
                                    {price} {lang[userLang].emeraldShop.emerald}
                                </Text>
                                <Image
                                    source={Images.icons.emerald}
                                    style={{width: 25 * SW, height: 25 * SW, marginLeft: 5 * SW}}
                                />
                            </View>
                        </TouchableOpacity>
                    );
                })}
        </View>
    );
};
