import React from "react";
import {Image, View} from "react-native";

import {lang, NewImages} from "../../../Assets";
import {globalStyles, styleConstants} from "../../../Helpers";
import {AppText2} from "../../../Components";
import {getThemeColor, renderNumbers} from "../../../Helpers/globalFunctions";

export function productionLeftColumn(production, LL, theme) {
    function getList() {
        let list = [];

        for (let i = 0; i <= 19; i++) {
            let elements;
            switch (i) {
                case 0:
                    elements = [
                        <Image
                            key={"00"}
                            source={NewImages.icons.food}
                            style={[globalStyles.smallIcon, {marginRight: styleConstants.sizeS}]}
                        />,
                        <AppText2
                            key={"01"}
                            text={lang[LL].home.production + " / " + lang[LL].home.hour}
                            divideAndCutLength={15}
                        />,
                    ];
                    break;
                case 1:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.huntercamp}: ${production.food_b_p}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 2:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.hunter}: ${production.hunter_p}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 3:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.farm}: ${production.food_b2_p}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 4:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.farmer}: ${production.farmer_p}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 5:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.bonus}: ${production.food_bonus}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 6:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.tradeBonus}: ${production.food_trade_bonus}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 7:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.total}: ${production.food_p}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 8:
                    elements = [
                        <Image
                            key={"02"}
                            source={NewImages.icons.wood}
                            style={[globalStyles.smallIcon, {marginRight: styleConstants.sizeS}]}
                        />,
                        <AppText2
                            key={"03"}
                            text={lang[LL].home.production + " / " + lang[LL].home.hour}
                            divideAndCutLength={15}
                        />,
                    ];
                    break;
                case 9:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.lumbercamp}: ${production.wood_b_p}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 10:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.woodcutter}: ${production.woodcutter_p}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 11:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.bonus}: ${production.wood_bonus}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 12:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.tradeBonus}: ${production.wood_trade_bonus}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 13:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.total}: ${production.wood_p}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 14:
                    elements = [
                        <Image
                            key={"04"}
                            source={NewImages.icons.stone}
                            style={[globalStyles.smallIcon, {marginRight: styleConstants.sizeS}]}
                        />,
                        <AppText2
                            key={"05"}
                            text={lang[LL].home.production + " / " + lang[LL].home.hour}
                            divideAndCutLength={15}
                        />,
                    ];
                    break;
                case 15:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.stonequarry}: ${production.stone_b_p}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 16:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.stonemason}: ${production.stoneminer_p}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 17:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.bonus}: ${production.stone_bonus}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 18:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.tradeBonus}: ${production.stone_trade_bonus}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 19:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.total}: ${production.stone_p}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
            }
            list.push(
                <View
                    key={i + "left"}
                    style={[
                        globalStyles.flexRow,
                        {marginTop: elements.length > 1 ? styleConstants.sizeM : 0},
                    ]}>
                    {elements.length > 1 ? elements.map(item => item) : elements}
                </View>,
            );
        }

        return list;
    }

    return <View>{getList()}</View>;
}

export function productionRightColumn(production, LL, theme) {
    function getList() {
        let list = [];
        for (let i = 0; i <= 19; i++) {
            let elements;
            switch (i) {
                case 0:
                    elements = [
                        <Image
                            key={"10"}
                            source={NewImages.icons.iron}
                            style={[globalStyles.smallIcon, {marginRight: styleConstants.sizeS}]}
                        />,
                        <AppText2
                            key={"11"}
                            text={lang[LL].home.production + " / " + lang[LL].home.hour}
                            divideAndCutLength={15}
                        />,
                    ];
                    break;
                case 1:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.ironmine}: ${production.iron_b_p}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 2:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.ironminer}: ${production.ironminer_p}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 3:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.bonus}: ${production.iron_bonus}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 4:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.tradeBonus}: ${production.iron_trade_bonus}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 5:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.total}: ${production.iron_p}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 6:
                    elements = (
                        <AppText2
                            text={``}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 7:
                    elements = (
                        <AppText2
                            text={``}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 8:
                    elements = [
                        <Image
                            key={"12"}
                            source={NewImages.icons.gold}
                            style={[globalStyles.smallIcon, {marginRight: styleConstants.sizeS}]}
                        />,
                        <AppText2
                            key={"13"}
                            text={lang[LL].home.production + " / " + lang[LL].home.hour}
                            divideAndCutLength={15}
                        />,
                    ];
                    break;
                case 9:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.goldmine}: ${production.gold_b_p}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 10:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.goldminer}: ${production.goldminer_p}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 11:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.bonus}: ${production.gold_bonus}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 12:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.tradeBonus}: ${production.gold_trade_bonus}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 13:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.total}: ${production.gold_p}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 14:
                    elements = [
                        <Image
                            key={"14"}
                            source={NewImages.icons.science}
                            style={[globalStyles.smallIcon, {marginRight: styleConstants.sizeS}]}
                        />,
                        <AppText2
                            key={"15"}
                            text={lang[LL].home.production + " / " + lang[LL].home.hour}
                            divideAndCutLength={15}
                        />,
                    ];
                    break;
                case 15:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.library}: ${production.tech_b_p}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 16:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.researcher}: ${production.researcher_p}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 17:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.bonus}: ${production.tech_bonus}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 18:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.tradeBonus}: ${production.tech_trade_bonus}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
                case 19:
                    elements = (
                        <AppText2
                            text={`${lang[LL].home.total}: ${production.tech_p}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />
                    );
                    break;
            }
            list.push(
                <View
                    key={i + "right"}
                    style={[
                        globalStyles.flexRow,
                        {marginTop: elements.length > 1 ? styleConstants.sizeM : 0},
                    ]}>
                    {elements.length > 1 ? elements.map(item => item) : elements}
                </View>,
            );
        }

        return list;
    }

    return <View>{getList()}</View>;
}

export function consumptionColumn(consumption, LL, theme, side = "right", cityName) {
    function getList() {
        let list = [];

        function renderMarginTop(i) {
            switch (i) {
                case 12:
                    return styleConstants.sizeM;
                case 15:
                    return styleConstants.sizeM;
                case 19:
                    return styleConstants.sizeM;
                case 22:
                    return styleConstants.sizeM;
            }
        }

        for (let i = 0; i <= (side === "left" ? 25 : 28); i++) {
            let elements;
            switch (i) {
                case 0:
                    elements = (
                        <AppText2
                            text={
                                `${side === "left" ? lang[LL].home.consumptionInfo : cityName}` +
                                " / " +
                                lang[LL].home.hour
                            }
                            style={{marginBottom: styleConstants.sizeM * 0.5}}
                        />
                    );
                    break;
                case 1:
                    elements = [
                        <AppText2
                            text={`${lang[LL].home.villager}: ${renderNumbers(
                                consumption[side === "left" ? "b_worker_cons" : "worker_cons"],
                            )}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />,
                        <Image
                            source={NewImages.icons.food}
                            style={[
                                globalStyles.tinyIcon,
                                {marginLeft: styleConstants.sizeM * 0.5},
                            ]}
                        />,
                    ];
                    break;
                case 2:
                    elements = [
                        <AppText2
                            text={`${lang[LL].home.hunter}: ${renderNumbers(
                                consumption[side === "left" ? "b_hunter_cons" : "hunter_cons"],
                            )}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />,
                        <Image
                            source={NewImages.icons.food}
                            style={[
                                globalStyles.tinyIcon,
                                {marginLeft: styleConstants.sizeM * 0.5},
                            ]}
                        />,
                    ];
                    break;
                case 3:
                    elements = [
                        <AppText2
                            text={`${lang[LL].home.farmer}: ${renderNumbers(
                                consumption[side === "left" ? "b_farmer_cons" : "farmer_cons"],
                            )}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />,
                        <Image
                            source={NewImages.icons.food}
                            style={[
                                globalStyles.tinyIcon,
                                {marginLeft: styleConstants.sizeM * 0.5},
                            ]}
                        />,
                    ];
                    break;
                case 4:
                    elements = [
                        <AppText2
                            text={`${lang[LL].home.breeder}: ${renderNumbers(
                                consumption[side === "left" ? "b_breeder_cons" : "breeder_cons"],
                            )}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />,
                        <Image
                            source={NewImages.icons.food}
                            style={[
                                globalStyles.tinyIcon,
                                {marginLeft: styleConstants.sizeM * 0.5},
                            ]}
                        />,
                    ];
                    break;
                case 5:
                    elements = [
                        <AppText2
                            text={`${lang[LL].home.woodcutter}: ${renderNumbers(
                                consumption[
                                    side === "left" ? "b_woodcutter_cons" : "woodcutter_cons"
                                ],
                            )}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />,
                        <Image
                            source={NewImages.icons.food}
                            style={[
                                globalStyles.tinyIcon,
                                {marginLeft: styleConstants.sizeM * 0.5},
                            ]}
                        />,
                    ];
                    break;
                case 6:
                    elements = [
                        <AppText2
                            text={`${lang[LL].home.stonemason}: ${renderNumbers(
                                consumption[
                                    side === "left" ? "b_stone_miner_cons" : "stone_miner_cons"
                                ],
                            )}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />,
                        <Image
                            source={NewImages.icons.food}
                            style={[
                                globalStyles.tinyIcon,
                                {marginLeft: styleConstants.sizeM * 0.5},
                            ]}
                        />,
                    ];
                    break;
                case 7:
                    elements = [
                        <AppText2
                            text={`${lang[LL].home.ironminer}: ${renderNumbers(
                                consumption[
                                    side === "left" ? "b_iron_miner_cons" : "iron_miner_cons"
                                ],
                            )}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                            divideAndCutLength={13}
                        />,
                        <Image
                            source={NewImages.icons.food}
                            style={[
                                globalStyles.tinyIcon,
                                {marginLeft: styleConstants.sizeM * 0.5},
                            ]}
                        />,
                    ];
                    break;
                case 8:
                    elements = [
                        <AppText2
                            text={`${lang[LL].home.goldminer}: ${renderNumbers(
                                consumption[
                                    side === "left" ? "b_gold_miner_cons" : "gold_miner_cons"
                                ],
                            )}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                            divideAndCutLength={13}
                        />,
                        <Image
                            source={NewImages.icons.food}
                            style={[
                                globalStyles.tinyIcon,
                                {marginLeft: styleConstants.sizeM * 0.5},
                            ]}
                        />,
                    ];
                    break;
                case 9:
                    elements = [
                        <AppText2
                            text={`${lang[LL].home.researcher}: ${renderNumbers(
                                consumption[
                                    side === "left" ? "b_researcher_cons" : "researcher_cons"
                                ],
                            )}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                            divideAndCutLength={13}
                        />,
                        <Image
                            source={NewImages.icons.food}
                            style={[
                                globalStyles.tinyIcon,
                                {marginLeft: styleConstants.sizeM * 0.5},
                            ]}
                        />,
                    ];
                    break;
                case 10:
                    elements = [
                        <AppText2
                            text={`${lang[LL].home.cow}: ${renderNumbers(
                                consumption[side === "left" ? "b_cow_cons" : "cow_cons"],
                            )}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />,
                        <Image
                            source={NewImages.icons.food}
                            style={[
                                globalStyles.tinyIcon,
                                {marginLeft: styleConstants.sizeM * 0.5},
                            ]}
                        />,
                    ];
                    break;
                case 11:
                    elements = [
                        <AppText2
                            text={`${lang[LL].home.horse}: ${renderNumbers(
                                consumption[side === "left" ? "b_horse_cons" : "horse_cons"],
                            )}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                            divideAndCutLength={13}
                        />,
                        <Image
                            source={NewImages.icons.food}
                            style={[
                                globalStyles.tinyIcon,
                                {marginLeft: styleConstants.sizeM * 0.5},
                            ]}
                        />,
                    ];
                    break;
                case 12:
                    elements = [
                        <AppText2
                            text={`I ${lang[LL].home.age} ${lang[LL].home.melees}: ${renderNumbers(
                                consumption[side === "left" ? "b_1_melee" : "a_1_melee"],
                            )}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                            divideAndCutLength={13}
                        />,
                        <Image
                            source={NewImages.icons.food}
                            style={[
                                globalStyles.tinyIcon,
                                {marginLeft: styleConstants.sizeM * 0.5},
                            ]}
                        />,
                    ];
                    break;
                case 13:
                    elements = [
                        <AppText2
                            text={`I ${lang[LL].home.age} ${lang[LL].home.ranges}: ${renderNumbers(
                                consumption[side === "left" ? "b_1_range" : "a_1_range"],
                            )}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                            divideAndCutLength={13}
                        />,
                        <Image
                            source={NewImages.icons.food}
                            style={[
                                globalStyles.tinyIcon,
                                {marginLeft: styleConstants.sizeM * 0.5},
                            ]}
                        />,
                    ];
                    break;
                case 14:
                    elements = [
                        <AppText2
                            text={`I ${lang[LL].home.age} ${lang[LL].home.horses}: ${renderNumbers(
                                consumption[side === "left" ? "b_1_horse" : "a_1_horse"],
                            )}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                            divideAndCutLength={13}
                        />,
                        <Image
                            source={NewImages.icons.food}
                            style={[
                                globalStyles.tinyIcon,
                                {marginLeft: styleConstants.sizeM * 0.5},
                            ]}
                        />,
                    ];
                    break;
                case 15:
                    elements = [
                        <AppText2
                            text={`II ${lang[LL].home.age} ${lang[LL].home.melees}: ${renderNumbers(
                                consumption[side === "left" ? "b_2_melee" : "a_2_melee"],
                            )}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                            divideAndCutLength={13}
                        />,
                        <Image
                            source={NewImages.icons.food}
                            style={[
                                globalStyles.tinyIcon,
                                {marginLeft: styleConstants.sizeM * 0.5},
                            ]}
                        />,
                    ];
                    break;
                case 16:
                    elements = [
                        <AppText2
                            text={`II ${lang[LL].home.age} ${lang[LL].home.ranges}: ${renderNumbers(
                                consumption[side === "left" ? "b_2_range" : "a_2_range"],
                            )}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                            divideAndCutLength={13}
                        />,
                        <Image
                            source={NewImages.icons.food}
                            style={[
                                globalStyles.tinyIcon,
                                {marginLeft: styleConstants.sizeM * 0.5},
                            ]}
                        />,
                    ];
                    break;
                case 17:
                    elements = [
                        <AppText2
                            text={`II ${lang[LL].home.age} ${lang[LL].home.horses}: ${renderNumbers(
                                consumption[side === "left" ? "b_2_horse" : "a_2_horse"],
                            )}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                            divideAndCutLength={13}
                        />,
                        <Image
                            source={NewImages.icons.food}
                            style={[
                                globalStyles.tinyIcon,
                                {marginLeft: styleConstants.sizeM * 0.5},
                            ]}
                        />,
                    ];
                    break;
                case 18:
                    elements = [
                        <AppText2
                            text={`III ${lang[LL].home.age} ${
                                lang[LL].home.melees
                            }: ${renderNumbers(
                                consumption[side === "left" ? "b_3_melee" : "a_3_melee"],
                            )}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                            divideAndCutLength={13}
                        />,
                        <Image
                            source={NewImages.icons.coin}
                            style={[
                                globalStyles.tinyIcon,
                                {marginLeft: styleConstants.sizeM * 0.5},
                            ]}
                        />,
                    ];
                    break;
                case 19:
                    elements = [
                        <AppText2
                            text={`III ${lang[LL].home.age} ${
                                lang[LL].home.ranges
                            }: ${renderNumbers(
                                consumption[side === "left" ? "b_3_range" : "a_3_range"],
                            )}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                            divideAndCutLength={10}
                        />,
                        <Image
                            source={NewImages.icons.coin}
                            style={[
                                globalStyles.tinyIcon,
                                {marginLeft: styleConstants.sizeM * 0.5},
                            ]}
                        />,
                    ];
                    break;
                case 20:
                    elements = [
                        <AppText2
                            text={`III ${lang[LL].home.age} ${
                                lang[LL].home.horses
                            }: ${renderNumbers(
                                consumption[side === "left" ? "b_3_horse" : "a_3_horse"],
                            )}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                            divideAndCutLength={13}
                        />,
                        <Image
                            source={NewImages.icons.coin}
                            style={[
                                globalStyles.tinyIcon,
                                {marginLeft: styleConstants.sizeM * 0.5},
                            ]}
                        />,
                    ];
                    break;
                case 21:
                    elements = [
                        <AppText2
                            text={`III ${lang[LL].home.age} ${
                                lang[LL].home.sieges
                            }: ${renderNumbers(
                                consumption[side === "left" ? "b_3_siege" : "a_3_siege"],
                            )}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                            divideAndCutLength={13}
                        />,
                        <Image
                            source={NewImages.icons.coin}
                            style={[
                                globalStyles.tinyIcon,
                                {marginLeft: styleConstants.sizeM * 0.5},
                            ]}
                        />,
                    ];
                    break;
                case 22:
                    elements = [
                        <AppText2
                            text={`IV ${lang[LL].home.age} ${lang[LL].home.melees}: ${renderNumbers(
                                consumption[side === "left" ? "b_4_melee" : "a_4_melee"],
                            )}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                            divideAndCutLength={13}
                        />,
                        <Image
                            source={NewImages.icons.coin}
                            style={[
                                globalStyles.tinyIcon,
                                {marginLeft: styleConstants.sizeM * 0.5},
                            ]}
                        />,
                    ];
                    break;
                case 23:
                    elements = [
                        <AppText2
                            text={`IV ${lang[LL].home.age} ${lang[LL].home.ranges}: ${renderNumbers(
                                consumption[side === "left" ? "b_4_range" : "a_4_range"],
                            )}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                            divideAndCutLength={13}
                        />,
                        <Image
                            source={NewImages.icons.coin}
                            style={[
                                globalStyles.tinyIcon,
                                {marginLeft: styleConstants.sizeM * 0.5},
                            ]}
                        />,
                    ];
                    break;
                case 24:
                    elements = [
                        <AppText2
                            text={`IV ${lang[LL].home.age} ${lang[LL].home.horses}: ${renderNumbers(
                                consumption[side === "left" ? "b_4_horse" : "a_4_horse"],
                            )}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                            divideAndCutLength={13}
                        />,
                        <Image
                            source={NewImages.icons.coin}
                            style={[
                                globalStyles.tinyIcon,
                                {marginLeft: styleConstants.sizeM * 0.5},
                            ]}
                        />,
                    ];
                    break;
                case 25:
                    elements = [
                        <AppText2
                            text={`IV ${lang[LL].home.age} ${lang[LL].home.sieges}: ${renderNumbers(
                                consumption[side === "left" ? "b_4_siege" : "a_4_siege"],
                            )}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                            divideAndCutLength={13}
                        />,
                        <Image
                            source={NewImages.icons.coin}
                            style={[
                                globalStyles.tinyIcon,
                                {marginLeft: styleConstants.sizeM * 0.5},
                            ]}
                        />,
                    ];
                    break;
                case 26:
                    elements = [
                        <AppText2
                            text={`${lang[LL].home.deployed}: ${renderNumbers(
                                consumption["deployed_cons"],
                            )}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />,
                        <Image
                            source={NewImages.icons.coin}
                            style={[
                                globalStyles.tinyIcon,
                                {marginLeft: styleConstants.sizeM * 0.5},
                            ]}
                        />,
                    ];
                    break;
                case 27:
                    elements = [
                        <AppText2
                            text={` ${lang[LL].home.foreignVillages}: ${renderNumbers(
                                consumption["city_deployed_cons"],
                            )}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                            divideAndCutLength={13}
                        />,
                        <Image
                            source={NewImages.icons.coin}
                            style={[
                                globalStyles.tinyIcon,
                                {marginLeft: styleConstants.sizeM * 0.5},
                            ]}
                        />,
                    ];
                    break;
                case 28:
                    elements = [
                        <AppText2
                            text={` ${lang[LL].home.total}: ${renderNumbers(
                                consumption["total_coin_cons"],
                            )}`}
                            type={"textContent2"}
                            color={getThemeColor("textColor", theme)}
                        />,
                        <Image
                            source={NewImages.icons.coin}
                            style={[
                                globalStyles.tinyIcon,
                                {marginLeft: styleConstants.sizeM * 0.5},
                            ]}
                        />,
                    ];
                    break;
            }
            list.push(
                <View
                    key={i + side}
                    style={[
                        globalStyles.flexRow,
                        {
                            marginBottom: styleConstants.sizeM * 0.5,
                            marginTop: renderMarginTop(i),
                        },
                    ]}>
                    {elements.length > 1 ? elements.map(item => item) : elements}
                </View>,
            );
        }

        return list;
    }

    return <View>{getList()}</View>;
}

export function calculateSuggestedSalePrice(
    saleSection,
    sellingType,
    sellingAmount,
    saleUnitAge,
    market_values,
) {
    const {
        food_multiplier,
        wood_multiplier,
        stone_multiplier,
        iron_multiplier,
        gold_multiplier,
        science_multiplier,
        worker_price,
        other_worker_price,
        animal_price,
        age1_unit,
        age2_unit,
        age3_unit,
        age4_unit,
        product_price,
    } = market_values;

    let multiplier = 0;
    switch (saleSection) {
        case 1:
            {
                switch (sellingType) {
                    case 0:
                        multiplier = food_multiplier;
                        break;
                    case 1:
                        multiplier = wood_multiplier;
                        break;
                    case 2:
                        multiplier = stone_multiplier;
                        break;
                    case 3:
                        multiplier = iron_multiplier;
                        break;
                    case 4:
                        multiplier = gold_multiplier;
                        break;
                    case 5:
                        multiplier = science_multiplier;
                        break;
                }
            }
            break;
        case 2:
            {
                switch (sellingType) {
                    case 0:
                        multiplier = worker_price;
                        break;
                    case 1:
                        multiplier = other_worker_price;
                        break;
                    case 2:
                        multiplier = other_worker_price;
                        break;
                    case 3:
                        multiplier = other_worker_price;
                        break;
                    case 4:
                        multiplier = other_worker_price;
                        break;
                    case 5:
                        multiplier = animal_price;
                        break;
                    case 6:
                        multiplier = animal_price;
                        break;
                }
            }
            break;
        case 3:
            {
                switch (saleUnitAge) {
                    case 1:
                        multiplier = age1_unit;
                        break;
                    case 2:
                        multiplier = age2_unit;
                        break;
                    case 3:
                        multiplier = age3_unit;
                        break;
                    case 4:
                        multiplier = age4_unit;
                        break;
                }
            }
            break;
        case 4: {
            multiplier = product_price;
        }
    }
    return (multiplier * sellingAmount).toFixed(0);
}
