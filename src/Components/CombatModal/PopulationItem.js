import React from "react";
import {Image, TextInput, TouchableOpacity, View} from "react-native";

import {useSelector} from "react-redux";

import {styleConstants} from "../../Helpers/globalConstants";
import {getThemeColor} from "../../Helpers/globalFunctions";
import {AppText2} from "../index";
import {Fonts, lang, NewImages} from "../../Assets";
import {globalStyles} from "../../Helpers";

const PopulationItem = ({populationKey, LL, amount, onAmountChange}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const city = useSelector(state => state.authReducer.city);
    const populationAmount = city.populations[populationKey];

    function handlePressValueChange(newValue) {
        onAmountChange(getLastValue(newValue));
    }

    function handleInputValueChange(value) {
        const sanitizedInput = value.replace(/[^0-9]/g, "").replace(/^0+/, "");

        onAmountChange(getLastValue(sanitizedInput));
    }

    function getLastValue(lastValue) {
        if (lastValue < 0) {
            lastValue = 0;
        }
        if (lastValue > populationAmount) {
            lastValue = populationAmount;
        }
        return lastValue;
    }

    return (
        <View
            style={{
                height: 40,
                borderWidth: 1,
                borderRadius: styleConstants.borderRadius,
                paddingHorizontal: styleConstants.primaryGap,
                alignItems: "center",
                flexDirection: "row",
                justifyContent: "space-between",
                borderColor: getThemeColor("secondary", theme),
                marginBottom: 5,
            }}>
            <View style={globalStyles.flexRow}>
                <Image
                    source={NewImages.themeIcons[theme].workers}
                    style={globalStyles.normalIcon}
                />
                <AppText2
                    text={`${lang[LL].combatModal.populations[populationKey]}(${populationAmount})`}
                    color={getThemeColor("contrastColor", theme)}
                    style={{marginLeft: styleConstants.primaryGap}}
                />
            </View>
            <View style={[globalStyles.flexRowSpaceBetween, {width: "30%"}]}>
                <TouchableOpacity
                    onPress={() => handlePressValueChange(amount - 1)}
                    onLongPress={() => handlePressValueChange(0)}>
                    <Image source={NewImages.icons.minusCircle} style={globalStyles.smallIcon} />
                </TouchableOpacity>
                <TextInput
                    style={{alignSelf: "center", fontFamily: Fonts.MontserratSemibold}}
                    value={amount.toString()}
                    onChangeText={handleInputValueChange}
                    keyboardType={"numeric"}
                />
                <TouchableOpacity
                    onPress={() => handlePressValueChange(amount + 1)}
                    onLongPress={() => handlePressValueChange(populationAmount)}>
                    <Image source={NewImages.icons.addCircle} style={globalStyles.smallIcon} />
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default PopulationItem;
