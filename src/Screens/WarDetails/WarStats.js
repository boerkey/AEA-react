import React, {useState} from "react";
import {View, StyleSheet, Image} from "react-native";

import {useSelector} from "react-redux";
import {useNavigation} from "@react-navigation/native";

import {getThemeColor, renderNumber} from "../../Helpers/globalFunctions";
import {globalFunctions, globalStyles, screenWidth, styleConstants} from "../../Helpers";
import {AppText2, Avatar, CombatModal, EasyButton2} from "../../Components";
import {lang, NewImages} from "../../Assets";

const WarStats = ({war, side1Color, side2Color}) => {
    const navigation = useNavigation();
    const {
        attacker,
        defender,
        units,
        side_1_luck,
        side_2_luck,
        side_1_bonus,
        side_2_bonus,
        winner,
        preparation_time,
        round,
        winner_side,
        cor_x,
        cor_y,
        cor_z,
    } = war;
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);

    const name = war[user.lang + "_name"] ?? war.en_name;

    const [sideId, setSideId] = useState(0);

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

    function getUnitsAmount(side) {
        return globalFunctions.renderNumbers(
            getUnits(side, true).reduce(
                (accumulator, currentValue) => accumulator + currentValue.amount,
                0,
            ),
            true,
            1,
        );
    }

    function getDamage(side) {
        const damage = getUnits(side, true).reduce(
            (accumulator, currentValue) =>
                accumulator + currentValue.amount * currentValue.atk_power,
            0,
        );
        return globalFunctions.renderNumbers(
            damage + (damage * side === 1 ? side_1_bonus : side_2_bonus),
            true,
            1,
        );
    }

    function getHealth(side) {
        const health = getUnits(side, true).reduce(
            (accumulator, currentValue) => accumulator + currentValue.amount * currentValue.health,
            0,
        );
        return globalFunctions.renderNumbers(health, true, 1);
    }

    function getResultContainer() {
        if (preparation_time === 0 && winner_side === 0) {
            return <AppText2 text={"Round: " + round} />;
        }
        if (preparation_time > 0) {
            return (
                <AppText2
                    text={`${lang[user.lang].constantWar.preparationTime}: ${preparation_time} ${
                        lang[user.lang].common.min
                    }`}
                />
            );
        }
        if (winner_side > 0) {
            let winnerName = winner_side === 1 ? attacker?.name : defender?.name;
            winnerName = winnerName ? winnerName : "X";
            return (
                <AppText2
                    text={`${lang[user.lang].constantWar.winner}: ${winnerName}`}
                    color={winner_side === 1 ? side1Color : side2Color}
                />
            );
        }
    }

    return (
        <View
            style={{
                width: "100%",
                height: screenWidth(45),
                backgroundColor: getThemeColor("mainBackground", theme),
                borderRadius: styleConstants.borderRadiusXLarge,
                padding: styleConstants.sizeM,
            }}>
            <View style={globalStyles.flexRowOnly}>
                <View style={[globalStyles.flexRowOnly, {width: screenWidth(40)}]}>
                    <View style={{alignItems: "center", width: "50%"}}>
                        <AppText2
                            text={attacker?.name ?? "X"}
                            color={side1Color}
                            type={"textContent3"}
                            divideAndCutLength={9}
                        />
                        <Avatar
                            source={attacker?.img_url}
                            size={80}
                            style={{marginTop: 6}}
                            onPress={() =>
                                navigation.navigate("ProfileModal", {profile_id: attacker?.id})
                            }
                        />
                    </View>
                    <View
                        style={{
                            width: "50%",
                            marginVertical: styleConstants.primaryGap,
                            marginLeft: styleConstants.sizeM,
                            paddingRight: 5,
                        }}>
                        <View
                            style={[
                                styles.eachStatContainer,
                                {
                                    borderColor: getThemeColor("lineColor", theme),
                                },
                            ]}>
                            <AppText2
                                text={lang[user.lang].common.atkShort}
                                type={"textContent3"}
                            />
                            <AppText2 text={getDamage(1)} type={"textContent3"} />
                        </View>
                        <View
                            style={[
                                styles.eachStatContainer,
                                {
                                    borderColor: getThemeColor("lineColor", theme),
                                },
                            ]}>
                            <AppText2 text={lang[user.lang].common.hpShort} type={"textContent3"} />
                            <AppText2 text={getHealth(1)} type={"textContent3"} />
                        </View>
                        <View
                            style={[
                                styles.eachStatContainer,
                                {
                                    borderColor: getThemeColor("lineColor", theme),
                                },
                            ]}>
                            <AppText2
                                text={lang[user.lang].constantWar.unitAmount}
                                type={"textContent3"}
                            />
                            <AppText2 text={getUnitsAmount(1)} type={"textContent3"} />
                        </View>
                        <View
                            style={[
                                styles.eachStatContainer,
                                {
                                    borderColor: getThemeColor("lineColor", theme),
                                },
                            ]}>
                            <AppText2 text={lang[user.lang].common.luck} type={"textContent3"} />
                            <AppText2 text={side_1_luck} type={"textContent3"} />
                        </View>
                        <View
                            style={[
                                styles.eachStatContainer,
                                {
                                    borderColor: getThemeColor("lineColor", theme),
                                },
                            ]}>
                            <AppText2
                                text={lang[user.lang].home.bonus}
                                divideAndCutLength={10}
                                type={"textContent3"}
                            />
                            <AppText2
                                text={renderNumber(side_1_bonus * 100, 2)}
                                postText={"%"}
                                type={"textContent3"}
                            />
                        </View>
                    </View>
                </View>
                <View style={{alignItems: "center", paddingHorizontal: 5}}>
                    <Image
                        source={NewImages.themeIcons[theme].arenaVs}
                        style={globalStyles.tinyIcon}
                    />
                    <View
                        style={{
                            height: screenWidth(25),
                            marginTop: 5,
                            width: 1,
                            backgroundColor: getThemeColor("lineColor", theme),
                        }}
                    />
                </View>
                <View style={[globalStyles.flexRowOnly, {width: screenWidth(40)}]}>
                    <View
                        style={{
                            width: "50%",
                            marginVertical: styleConstants.primaryGap,
                            marginRight: styleConstants.sizeM,
                            marginLeft: -5,
                        }}>
                        <View
                            style={[
                                styles.eachStatContainer,
                                {
                                    borderColor: getThemeColor("lineColor", theme),
                                },
                            ]}>
                            <AppText2 text={getDamage(2)} type={"textContent3"} />
                            <AppText2
                                text={lang[user.lang].common.atkShort}
                                type={"textContent3"}
                            />
                        </View>
                        <View
                            style={[
                                styles.eachStatContainer,
                                {
                                    borderColor: getThemeColor("lineColor", theme),
                                },
                            ]}>
                            <AppText2 text={getHealth(2)} type={"textContent3"} />
                            <AppText2 text={lang[user.lang].common.hpShort} type={"textContent3"} />
                        </View>
                        <View
                            style={[
                                styles.eachStatContainer,
                                {
                                    borderColor: getThemeColor("lineColor", theme),
                                },
                            ]}>
                            <AppText2 text={getUnitsAmount(2)} type={"textContent3"} />
                            <AppText2
                                text={lang[user.lang].constantWar.unitAmount}
                                type={"textContent3"}
                            />
                        </View>
                        <View
                            style={[
                                styles.eachStatContainer,
                                {
                                    borderColor: getThemeColor("lineColor", theme),
                                },
                            ]}>
                            <AppText2 text={side_2_luck} type={"textContent3"} />
                            <AppText2 text={lang[user.lang].common.luck} type={"textContent3"} />
                        </View>
                        <View
                            style={[
                                styles.eachStatContainer,
                                {
                                    borderColor: getThemeColor("lineColor", theme),
                                },
                            ]}>
                            <AppText2
                                text={renderNumber(side_2_bonus * 100)}
                                postText={"%"}
                                type={"textContent3"}
                            />
                            <AppText2 text={lang[user.lang].home.bonus} type={"textContent3"} />
                        </View>
                    </View>
                    <View style={{alignItems: "center", width: "50%"}}>
                        <AppText2
                            text={defender?.name ?? "X"}
                            color={side2Color}
                            type={"textContent3"}
                            divideAndCutLength={9}
                        />
                        <Avatar
                            onPress={() =>
                                navigation.navigate("ProfileModal", {profile_id: defender?.id})
                            }
                            source={defender?.img_url}
                            size={80}
                            style={{marginTop: 6}}
                        />
                    </View>
                </View>
            </View>
            <View style={[globalStyles.flexRowSpaceBetween, {marginTop: -styleConstants.sizeM}]}>
                <EasyButton2
                    text={lang[user.lang].constantWar.sendUnits}
                    backgroundColor={"primary"}
                    textColor={"contrastColor"}
                    textType={"caption2"}
                    width={80}
                    height={22}
                    onPress={() => setSideId(1)}
                />
                <View>
                    <AppText2
                        text={`${war.cor_x}x ${war.cor_y}y ${war.cor_z}z`}
                        type={"textContent3"}
                        centered
                    />
                    <View style={{height: styleConstants.sizeS}} />
                    {getResultContainer()}
                </View>
                <EasyButton2
                    text={lang[user.lang].constantWar.sendUnits}
                    backgroundColor={"primary"}
                    textColor={"contrastColor"}
                    textType={"caption2"}
                    width={80}
                    height={22}
                    onPress={() => setSideId(2)}
                />
            </View>
            <CombatModal
                isVisible={sideId > 0}
                onClose={() => setSideId(0)}
                mapSpot={{
                    shortName: name,
                    cor_x,
                    cor_y,
                    cor_z,
                    warId: war.id,
                    sideId,
                    spot_type: 2,
                }}
            />
        </View>
    );
};

export default WarStats;

const styles = StyleSheet.create({
    eachStatContainer: {
        borderBottomWidth: 1,
        paddingBottom: 2,
        marginBottom: 6,
        ...globalStyles.flexRowSpaceBetween,
    },
});
