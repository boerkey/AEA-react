import React from "react";
import {View, StyleSheet, Image} from "react-native";

import * as Progress from "react-native-progress";
import {useSelector} from "react-redux";

import {getThemeColor} from "../../Helpers/globalFunctions";
import {globalStyles, screenWidth, styleConstants} from "../../Helpers";
import {AppText2, Avatar} from "../../Components";
import {lang, NewImages} from "../../Assets";

const HeroStatsContainer = () => {
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);
    const heroes = useSelector(state => state.commonReducer.arenaBattleHeroes);
    const battle = useSelector(state => state.commonReducer.arenaBattle);

    const hero1Color = getThemeColor("errorMessageColor", theme);
    const hero2Color = "#488360";

    const {status, hero_last_hp_1, hero_last_hp_2} = battle;

    const firstHero = heroes[0];
    const secondHero = heroes[1];

    return (
        <View
            style={{
                width: screenWidth(92),
                height: screenWidth(38),
                backgroundColor: getThemeColor("mainBackground", theme),
                borderRadius: styleConstants.borderRadiusXLarge,
                flexDirection: "row",
                padding: styleConstants.sizeM,
            }}>
            <View style={[globalStyles.flexRowOnly, {width: screenWidth(40)}]}>
                <View style={{alignItems: "center", width: "50%"}}>
                    <AppText2 text={firstHero.name} color={hero1Color} type={"textContent3"} />
                    <Avatar source={firstHero.img_url} size={80} style={{marginTop: 6}} />
                    <Progress.Bar
                        progress={
                            (battle.status === 2 ? hero_last_hp_1 : firstHero.health) /
                            firstHero.max_health
                        }
                        width={screenWidth(20)}
                        style={{marginTop: styleConstants.sizeM, padding: 1}}
                        unfilledColor={getThemeColor("navIconsColor", theme)}
                        borderColor={hero1Color}
                        color={hero1Color}
                    />
                    <AppText2
                        text={`${
                            battle.status === 2
                                ? hero_last_hp_1.toFixed(0)
                                : firstHero.health.toFixed(0)
                        }/${firstHero.max_health}`}
                        type={"textContent3"}
                        style={{marginTop: 3}}
                        color={hero1Color}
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
                        <AppText2 text={lang[user.lang].common.level} type={"textContent3"} />
                        <AppText2 text={firstHero.level} type={"textContent3"} />
                    </View>
                    <View
                        style={[
                            styles.eachStatContainer,
                            {
                                borderColor: getThemeColor("lineColor", theme),
                            },
                        ]}>
                        <AppText2 text={lang[user.lang].common.damage} type={"textContent3"} />
                        <AppText2 text={firstHero.damage} type={"textContent3"} />
                    </View>
                    <View
                        style={[
                            styles.eachStatContainer,
                            {
                                borderColor: getThemeColor("lineColor", theme),
                            },
                        ]}>
                        <AppText2 text={lang[user.lang].common.armor} type={"textContent3"} />
                        <AppText2 text={firstHero.armor} type={"textContent3"} />
                    </View>
                    <View
                        style={[
                            styles.eachStatContainer,
                            {
                                borderColor: getThemeColor("lineColor", theme),
                            },
                        ]}>
                        <AppText2 text={lang[user.lang].common.HR} type={"textContent3"} />
                        <AppText2 text={firstHero.hit_rate} postText={"%"} type={"textContent3"} />
                    </View>
                    <View
                        style={[
                            styles.eachStatContainer,
                            {
                                borderColor: getThemeColor("lineColor", theme),
                            },
                        ]}>
                        <AppText2 text={lang[user.lang].common.CR} type={"textContent3"} />
                        <AppText2 text={firstHero.crit_rate} postText={"%"} type={"textContent3"} />
                    </View>
                    <View
                        style={[
                            styles.eachStatContainer,
                            {
                                borderColor: getThemeColor("lineColor", theme),
                            },
                        ]}>
                        <AppText2 text={lang[user.lang].common.DR} type={"textContent3"} />
                        <AppText2
                            text={firstHero.dodge_rate}
                            postText={"%"}
                            type={"textContent3"}
                        />
                    </View>
                </View>
            </View>
            <View style={{alignItems: "center", paddingHorizontal: 5}}>
                <Image source={NewImages.themeIcons[theme].arenaVs} style={globalStyles.tinyIcon} />
                <View
                    style={{
                        height: "77%",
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
                        <AppText2 text={secondHero.level} type={"textContent3"} />
                        <AppText2 text={lang[user.lang].common.level} type={"textContent3"} />
                    </View>
                    <View
                        style={[
                            styles.eachStatContainer,
                            {
                                borderColor: getThemeColor("lineColor", theme),
                            },
                        ]}>
                        <AppText2 text={secondHero.damage} type={"textContent3"} />
                        <AppText2 text={lang[user.lang].common.damage} type={"textContent3"} />
                    </View>
                    <View
                        style={[
                            styles.eachStatContainer,
                            {
                                borderColor: getThemeColor("lineColor", theme),
                            },
                        ]}>
                        <AppText2 text={secondHero.armor} type={"textContent3"} />
                        <AppText2 text={lang[user.lang].common.armor} type={"textContent3"} />
                    </View>
                    <View
                        style={[
                            styles.eachStatContainer,
                            {
                                borderColor: getThemeColor("lineColor", theme),
                            },
                        ]}>
                        <AppText2 text={secondHero.hit_rate} postText={"%"} type={"textContent3"} />
                        <AppText2 text={lang[user.lang].common.HR} type={"textContent3"} />
                    </View>
                    <View
                        style={[
                            styles.eachStatContainer,
                            {
                                borderColor: getThemeColor("lineColor", theme),
                            },
                        ]}>
                        <AppText2
                            text={secondHero.crit_rate}
                            postText={"%"}
                            type={"textContent3"}
                        />
                        <AppText2 text={lang[user.lang].common.CR} type={"textContent3"} />
                    </View>
                    <View
                        style={[
                            styles.eachStatContainer,
                            {
                                borderColor: getThemeColor("lineColor", theme),
                            },
                        ]}>
                        <AppText2
                            text={secondHero.dodge_rate}
                            postText={"%"}
                            type={"textContent3"}
                        />
                        <AppText2 text={lang[user.lang].common.DR} type={"textContent3"} />
                    </View>
                </View>
                <View style={{alignItems: "center", width: "50%"}}>
                    <AppText2 text={secondHero.name} color={hero2Color} type={"textContent3"} />
                    <Avatar source={secondHero.img_url} size={80} style={{marginTop: 6}} />
                    <Progress.Bar
                        progress={
                            (battle.status === 2 ? hero_last_hp_2 : secondHero.health) /
                            secondHero.max_health
                        }
                        width={screenWidth(20)}
                        style={{marginTop: styleConstants.sizeM, padding: 1}}
                        unfilledColor={getThemeColor("navIconsColor", theme)}
                        borderColor={hero2Color}
                        color={hero2Color}
                    />
                    <AppText2
                        text={`${
                            battle.status === 2
                                ? hero_last_hp_2.toFixed(0)
                                : secondHero.health.toFixed(0)
                        }/${secondHero.max_health}`}
                        type={"textContent3"}
                        style={{marginTop: 3}}
                        color={hero2Color}
                    />
                </View>
            </View>
        </View>
    );
};

export default HeroStatsContainer;

const styles = StyleSheet.create({
    eachStatContainer: {
        borderBottomWidth: 1,
        paddingBottom: 2,
        marginBottom: 2,
        ...globalStyles.flexRowSpaceBetween,
    },
});
