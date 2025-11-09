import React from "react";
import {Image, TextInput, TouchableOpacity, View} from "react-native";

import {useSelector} from "react-redux";

import {styleConstants} from "../../Helpers/globalConstants";
import {globalStyles} from "../../Helpers";
import {divideAndCut, getThemeColor, renderNumber} from "../../Helpers/globalFunctions";
import {AppText2, ImageColorfulBackground} from "../index";
import {Fonts, NewImages} from "../../Assets";

const UnitItem = ({unit, LL, amount = 0, onAmountChange}) => {
    const theme = useSelector(state => state.uiReducer.theme);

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
        if (lastValue > unit.amount) {
            lastValue = unit.amount;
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
                <ImageColorfulBackground
                    source={NewImages.units[unit.unit_id]}
                    style={globalStyles.normalIcon}
                    size={25}
                />
                <AppText2
                    text={`${divideAndCut(unit[LL + "_name"], 12)}(${renderNumber(
                        unit.amount,
                        1,
                    )})`}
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
                    onLongPress={() => handlePressValueChange(unit.amount)}>
                    <Image source={NewImages.icons.addCircle} style={globalStyles.smallIcon} />
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default UnitItem;
