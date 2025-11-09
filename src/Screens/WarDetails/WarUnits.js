import React from "react";
import {ScrollView, View} from "react-native";

import {useSelector} from "react-redux";
import * as Progress from "react-native-progress";

import {
    getScreenHeight,
    globalFunctions,
    globalStyles,
    screenWidth,
    styleConstants,
} from "../../Helpers";
import {AppText2, Divider} from "../../Components";
import {divideAndCut, getThemeColor} from "../../Helpers/globalFunctions";

const WarUnits = ({war, side1Color, side2Color}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);

    const {units} = war;

    function getUnits(side, getLive = false, getDead = false) {
        return units.filter(unit => {
            if (unit.side_id === side) {
                if (getLive) {
                    return unit.health > 0;
                }
                if (getDead) {
                    return unit.health <= 0;
                } else {
                    return true;
                }
            }
            return false;
        });
    }

    function getMergedUnits(side, getLive = false, getDead = false) {
        const mergedUnits = [];
        getUnits(side, getLive, getDead).forEach(unit => {
            const hasUnit = mergedUnits.find(
                each => each.unit_id === unit.unit_id && each.health === unit.health,
            );
            if (hasUnit) {
                const newAmount = hasUnit.amount + unit.amount;
                hasUnit.amount = newAmount;
                hasUnit.health =
                    (hasUnit.amount * hasUnit.health + unit.amount * unit.health) / newAmount;
            } else {
                mergedUnits.push(unit);
            }
        });
        return mergedUnits
            .sort((a, b) => (a.amount > b.amount ? -1 : 1))
            .sort((a, b) => (a.health > b.health ? -1 : 1));
    }

    return (
        <View
            style={[
                globalStyles.flexRowSpaceBetweenOnly,
                {
                    height: getScreenHeight(30),
                    backgroundColor: getThemeColor("mainBackground", theme),
                    marginTop: styleConstants.primaryGap,
                    borderRadius: styleConstants.borderRadiusXLarge,
                    padding: styleConstants.primaryGap,
                    width: "100%",
                },
            ]}>
            <View style={{width: "45%"}}>
                <ScrollView>
                    {getMergedUnits(1).map(item => (
                        <WarUnitItem key={item.id} item={item} LL={user.lang} color={side1Color} />
                    ))}
                </ScrollView>
            </View>
            <Divider vertical />
            <View style={{width: "45%"}}>
                <ScrollView>
                    {getMergedUnits(2).map(item => (
                        <WarUnitItem key={item.id} item={item} LL={user.lang} color={side2Color} />
                    ))}
                </ScrollView>
            </View>
        </View>
    );
};

export default WarUnits;

const WarUnitItem = ({item, LL, color}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const name = item[LL + "_name"] ?? item.en_name;

    return (
        <View style={globalStyles.flexRowSpaceBetween}>
            <AppText2
                text={`(${globalFunctions.renderNumber(item.amount, 0)}) ${divideAndCut(name, 10)}`}
                style={{marginBottom: 5}}
                type={"textContent3"}
            />
            {item.health > 0 ? (
                <Progress.Bar
                    color={color}
                    unfilledColor={getThemeColor("navIconsColor", theme)}
                    borderColor={getThemeColor("navIconsColor", theme)}
                    progress={item.health / item.total_health}
                    width={45}
                />
            ) : (
                <AppText2 text={"X"} color={color} />
            )}
        </View>
    );
};
