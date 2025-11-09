import React from "react";
import {Image, TouchableOpacity, View} from "react-native";

import {useSelector} from "react-redux";
import {useNavigation} from "@react-navigation/native";

import {AppText2} from "../../Components";
import {NewImages} from "../../Assets";
import {getThemeColor} from "../../Helpers/globalFunctions";
import {globalStyles, styleConstants} from "../../Helpers";

const ArenaBattleContainer = ({battle}) => {
    const navigation = useNavigation();
    const theme = useSelector(state => state.uiReducer.theme);
    const {hero_name_1, hero_name_2, will_start_at} = battle;

    function getContainerColor() {
        switch (battle.type) {
            case 1:
                return getThemeColor("mainBackground", theme);
            case 2:
                return "#9A4137";
        }
    }

    return (
        <TouchableOpacity
            onPress={() => navigation.navigate("ArenaBattleDetail", {battleId: battle.id})}
            style={[
                globalStyles.flexRowSpaceBetween,
                {
                    backgroundColor: getContainerColor(),
                    borderRadius: styleConstants.borderRadius,
                    marginBottom: styleConstants.sizeM,
                    paddingVertical: styleConstants.sizeM,
                    paddingHorizontal: styleConstants.primaryGap,
                },
            ]}>
            <AppText2
                text={hero_name_1}
                style={{width: "30%"}}
                color={getThemeColor("textInputColor", theme)}
            />
            <View style={{alignItems: "center", width: "35%", alignSelf: "center"}}>
                <Image source={NewImages.themeIcons[theme].arenaVs} style={globalStyles.tinyIcon} />
                <AppText2
                    text={will_start_at}
                    color={getThemeColor("errorMessageColor", theme)}
                    type={"caption1"}
                />
            </View>
            <AppText2
                text={hero_name_2}
                style={{width: "30%", textAlign: "right"}}
                color={getThemeColor("textInputColor", theme)}
            />
        </TouchableOpacity>
    );
};

export default ArenaBattleContainer;
