import React from "react";
import {FlatList, View} from "react-native";

import {useSelector} from "react-redux";

import {AppText2, ImageColorfulBackground} from "../../../Components";
import {lang, NewImages} from "../../../Assets";
import {globalFunctions, styleConstants} from "../../../Helpers";
import {divideAndCut, getThemeColor, renderNumbers} from "../../../Helpers/globalFunctions";

const VillageResearches = () => {
    const user = useSelector(state => state.authReducer.user);
    const cityDetails = useSelector(state => state.authReducer.cityDetails);
    return (
        <View style={{paddingHorizontal: styleConstants.sizeL}}>
            <FlatList
                numColumns={2}
                data={cityDetails.researches.sort((a, b) => (a.type > b.type ? 1 : -1))}
                renderItem={({item}) => <BuildingAndResearchItem item={item} LL={user.lang} />}
            />
        </View>
    );
};

export default VillageResearches;

export const BuildingAndResearchItem = ({item, type = "researches", LL}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const name = item[LL + "_name"] ?? item.name;

    function getSubText() {
        let text = "";
        if (type === "buildings") {
            if (item.type === 1) {
                text = `${(item.production * 60).toFixed(0)}/h`;
            }
            if (item.type === 3 && item.production > 0) {
                text = "Bonus: " + renderNumbers(item.production);
            }
            if (item.type === 4) {
                const defBonus = globalFunctions.renderNumbers(item.def_bonus);
                const defPwr = globalFunctions.renderNumbers(item.def_pwr);
                text = `${divideAndCut(
                    lang[LL].emeraldShop.defenceBonus,
                    10,
                )}: +${defBonus}%\n${divideAndCut(lang[LL].home.defpower, 10)}: +${defPwr}`;
            }
        } else {
            let bonusChar = item.type === 1 ? "%" : "";
            text =
                "Bonus: " + bonusChar + (item.type == 1 ? item.bonus : renderNumbers(item.bonus));
        }
        return text;
    }

    function getColor() {
        if (type === "buildings") {
            switch (item.type) {
                case 3:
                    return "green";
                case 2:
                    return "red";
                case 4:
                    return "yellow";
            }
        } else {
            switch (item.type) {
                case 2:
                    return "green";
                case 3:
                    return "red";
                case 4:
                    return "yellow";
            }
        }
    }
    return (
        <View style={{width: "48%", marginBottom: styleConstants.primaryGap, flexDirection: "row"}}>
            <View style={{justifyContent: "center", width: 45}}>
                <ImageColorfulBackground
                    backgroundColor={getColor()}
                    size={44}
                    innerSizeMultiplier={0.7}
                    source={
                        NewImages[type][
                            item.image_id
                                ? item.image_id
                                : item[type === "researches" ? "research_id" : "building_id"]
                        ]
                    }
                />
                <View
                    style={{
                        width: 40,
                        alignItems: "center",
                        alignSelf: "center",
                        borderRadius: styleConstants.borderRadiusSmall,
                        backgroundColor: getThemeColor("primary", theme),
                        marginTop: -10,
                    }}>
                    <AppText2
                        text={`${lang[LL].common.level} ${item.level}`}
                        type={"caption1"}
                        color={getThemeColor("brown", theme)}
                        fontSize={item.level > 99 ? 7 : 8}
                    />
                </View>
            </View>
            <View style={{marginLeft: styleConstants.sizeM}}>
                <AppText2
                    text={name}
                    type={"subTitle"}
                    color={getThemeColor("primary", theme)}
                    divideAndCutLength={12}
                />
                <AppText2
                    text={getSubText()}
                    type={"textContent3"}
                    color={getThemeColor("textColor", theme)}
                />
            </View>
        </View>
    );
};
