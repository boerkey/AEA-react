import React from "react";

import {useSelector} from "react-redux";
import {useRoute} from "@react-navigation/native";

import {Header2, ScreenContainer, AppText2} from "../../Components";
import {globalStyles, lang, styleConstants} from "../../Helpers";
import WarStats from "./WarStats";
import {Image, View} from "react-native";
import {getThemeColor} from "../../Helpers/globalFunctions";
import WarUnits from "./WarUnits";
import WarMessages from "./WarMessages";
import {NewImages} from "../../Assets";

const WarDetails = () => {
    const route = useRoute();
    const war = route.params.war;
    const {loot_amount, loot_type} = war;

    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);

    const side1Color = getThemeColor("errorMessageColor", theme);
    const side2Color = "#488360";

    const name = war[user.lang + "_name"] ?? war.en_name;

    return (
        <ScreenContainer>
            <Header2 title={name} />
            <View style={{padding: styleConstants.primaryGap, alignItems: "center"}}>
                <WarStats war={war} side1Color={side1Color} side2Color={side2Color} />
                <WarUnits war={war} side1Color={side1Color} side2Color={side2Color} />
                <WarMessages war={war} />
                <View style={[globalStyles.flexRow, {marginTop: styleConstants.primaryGap}]}>
                    <AppText2
                        color={getThemeColor("primary", theme)}
                        text={`${lang[user.lang].constantWar.lootAmount}: ${loot_amount}`}
                        type={"title"}
                        style={{marginRight: 5}}
                    />
                    <Image
                        source={loot_type === 1 ? NewImages.icons.emerald : NewImages.icons.coin}
                        style={globalStyles.smallIcon}
                    />
                </View>
            </View>
        </ScreenContainer>
    );
};

export default WarDetails;
