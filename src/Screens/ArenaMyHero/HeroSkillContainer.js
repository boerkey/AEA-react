import React, {useState} from "react";
import {Image, StyleSheet, TouchableOpacity, View} from "react-native";

import {useDispatch, useSelector} from "react-redux";

import {globalStyles, screenWidth, styleConstants} from "../../Helpers";
import {getThemeColor, showToast} from "../../Helpers/globalFunctions";
import {AppText2} from "../../Components";
import {lang, NewImages} from "../../Assets";
import {authActions} from "../../Redux/Actions";

const HeroSkillContainer = () => {
    const theme = useSelector(state => state.uiReducer.theme);
    const hero = useSelector(state => state.authReducer.hero);
    const user = useSelector(state => state.authReducer.user);

    const {
        name,
        img_url,
        level,
        damage,
        armor,
        health,
        energy,
        hit_rate,
        crit_rate,
        dodge_rate,
        max_health,
        empire_skill_points,
        empire_atk_lvl,
        empire_def_lvl,
        empire_prod_lvl,
        exp,
        req_exp,
        skill_points,
        damage_lvl,
        health_lvl,
        armor_lvl,
        hit_rate_lvl,
        dodge_rate_lvl,
        crit_rate_lvl,
    } = hero;

    const dispatch = useDispatch();
    const [statsEnabled, setStatsEnabled] = useState(false);
    const [givenSkills, setGivenSkills] = useState([0, 0, 0, 0, 0, 0, 0, 0, 0]);
    const [availableSkillPoints, setAvailableSkillPoints] = useState(skill_points);
    const [availableEmpireSkillPoints, setAvailableEmpireSkillPoints] =
        useState(empire_skill_points);

    function activateSkills() {
        if (!statsEnabled) {
            showToast(lang[user.lang].heroSection.pressToSkills);
        } else {
            setAvailableSkillPoints(skill_points);
            setAvailableEmpireSkillPoints(empire_skill_points);
            resetGivenSkills();
        }
        setStatsEnabled(!statsEnabled);
    }

    function onSkillGiven(i, empireSkills = false) {
        if (statsEnabled && availableSkillPoints > 0 && !empireSkills) {
            let newGivenSkills = [...givenSkills];
            newGivenSkills[i] += 1;

            setGivenSkills(newGivenSkills);
            setAvailableSkillPoints(availableSkillPoints - 1);
        }
        if (statsEnabled && availableEmpireSkillPoints > 0 && empireSkills) {
            let newGivenSkills = [...givenSkills];
            newGivenSkills[i] += 1;

            setGivenSkills(newGivenSkills);
            setAvailableEmpireSkillPoints(availableEmpireSkillPoints - 1);
        }
    }

    function saveSkills() {
        setStatsEnabled(false);
        dispatch(
            authActions.saveHeroSkills(
                givenSkills,
                getUsedSkillsAmount(),
                getUsedSkillsAmount(true),
            ),
        );
        resetGivenSkills();
    }

    function resetGivenSkills() {
        setGivenSkills([0, 0, 0, 0, 0, 0, 0, 0, 0]);
    }

    function getUsedSkillsAmount(empireSkills = false) {
        if (empireSkills) {
            return givenSkills.slice(6).reduce((a, b) => a + b, 0);
        }
        return givenSkills.slice(0, 6).reduce((a, b) => a + b, 0);
    }

    return (
        <View style={[styles.container, {backgroundColor: getThemeColor("mainBackground", theme)}]}>
            {(empire_skill_points > 0 || skill_points > 0) && (
                <TouchableOpacity
                    hitSlop={globalStyles.hitSlop}
                    onPress={() => (statsEnabled ? saveSkills() : activateSkills())}
                    style={{
                        position: "absolute",
                        right: statsEnabled ? 8 : -5,
                        top: statsEnabled ? 5 : -5,
                        zIndex: 2,
                    }}>
                    <Image
                        source={
                            statsEnabled ? NewImages.icons.tick : NewImages.themeIcons[theme].add
                        }
                        style={globalStyles.smallIcon}
                    />
                </TouchableOpacity>
            )}
            <AppText2
                text={`${lang[user.lang].common.skillPoints}: ${hero?.skill_points ?? "0"}`}
                centered
                style={{marginVertical: styleConstants.primaryGap}}
            />
            <View style={globalStyles.flexRow}>
                <View style={{width: screenWidth(30)}}>
                    <TouchableOpacity
                        onPress={() => onSkillGiven(0)}
                        style={[
                            globalStyles.flexRowSpaceBetween,
                            {marginBottom: styleConstants.sizeM},
                        ]}>
                        <AppText2
                            text={lang[user.lang].common.healthLvl}
                            type={"textContent3"}
                            color={getThemeColor("textColor", theme)}
                        />
                        <AppText2
                            text={health_lvl + givenSkills[0]}
                            type={"textContent3"}
                            color={getThemeColor("textColor", theme)}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => onSkillGiven(1)}
                        style={[
                            globalStyles.flexRowSpaceBetween,
                            {marginBottom: styleConstants.sizeM},
                        ]}>
                        <AppText2
                            text={lang[user.lang].common.damageLvl}
                            type={"textContent3"}
                            color={getThemeColor("textColor", theme)}
                        />
                        <AppText2
                            text={damage_lvl + givenSkills[1]}
                            type={"textContent3"}
                            color={getThemeColor("textColor", theme)}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => onSkillGiven(2)}
                        style={[globalStyles.flexRowSpaceBetween]}>
                        <AppText2
                            text={lang[user.lang].common.defenceLvl}
                            type={"textContent3"}
                            color={getThemeColor("textColor", theme)}
                        />
                        <AppText2
                            text={armor_lvl + givenSkills[2]}
                            type={"textContent3"}
                            color={getThemeColor("textColor", theme)}
                        />
                    </TouchableOpacity>
                </View>
                <View
                    style={{
                        height: "85%",
                        width: 1,
                        backgroundColor: getThemeColor("lineColor", theme),
                        marginHorizontal: styleConstants.primaryGap,
                    }}
                />
                <View style={{width: screenWidth(30)}}>
                    <TouchableOpacity
                        onPress={() => onSkillGiven(3)}
                        style={[
                            globalStyles.flexRowSpaceBetween,
                            {marginBottom: styleConstants.sizeM},
                        ]}>
                        <AppText2
                            text={lang[user.lang].common.hitRateLvl}
                            type={"textContent3"}
                            color={getThemeColor("textColor", theme)}
                        />
                        <AppText2
                            text={hit_rate_lvl + givenSkills[3]}
                            type={"textContent3"}
                            color={getThemeColor("textColor", theme)}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => onSkillGiven(4)}
                        style={[
                            globalStyles.flexRowSpaceBetween,
                            {marginBottom: styleConstants.sizeM},
                        ]}>
                        <AppText2
                            text={lang[user.lang].common.critRateLvl}
                            type={"textContent3"}
                            color={getThemeColor("textColor", theme)}
                        />
                        <AppText2
                            text={crit_rate_lvl + givenSkills[4]}
                            type={"textContent3"}
                            color={getThemeColor("textColor", theme)}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => onSkillGiven(5)}
                        style={[globalStyles.flexRowSpaceBetween]}>
                        <AppText2
                            text={lang[user.lang].common.dodgeRateLvl}
                            type={"textContent3"}
                            color={getThemeColor("textColor", theme)}
                        />
                        <AppText2
                            text={dodge_rate_lvl + givenSkills[5]}
                            type={"textContent3"}
                            color={getThemeColor("textColor", theme)}
                        />
                    </TouchableOpacity>
                </View>
            </View>
            <AppText2
                text={`${lang[user.lang].common.empireSkillPoints}: ${
                    hero?.empire_skill_points ?? "0"
                }`}
                centered
                style={{marginVertical: styleConstants.primaryGap}}
            />
            <View style={{width: screenWidth(30)}}>
                <TouchableOpacity
                    onPress={() => onSkillGiven(6, true)}
                    style={[
                        globalStyles.flexRowSpaceBetween,
                        {marginBottom: styleConstants.sizeM},
                    ]}>
                    <AppText2
                        text={lang[user.lang].common.empireAtkLvl}
                        type={"textContent3"}
                        color={getThemeColor("textColor", theme)}
                    />
                    <AppText2
                        text={empire_atk_lvl + givenSkills[6]}
                        type={"textContent3"}
                        color={getThemeColor("textColor", theme)}
                    />
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => onSkillGiven(7, true)}
                    style={[
                        globalStyles.flexRowSpaceBetween,
                        {marginBottom: styleConstants.sizeM},
                    ]}>
                    <AppText2
                        text={lang[user.lang].common.empireDefLvl}
                        type={"textContent3"}
                        color={getThemeColor("textColor", theme)}
                    />
                    <AppText2
                        text={empire_def_lvl + givenSkills[7]}
                        type={"textContent3"}
                        color={getThemeColor("textColor", theme)}
                    />
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => onSkillGiven(8, true)}
                    style={[globalStyles.flexRowSpaceBetween]}>
                    <AppText2
                        text={lang[user.lang].common.empireProdLvl}
                        type={"textContent3"}
                        color={getThemeColor("textColor", theme)}
                    />
                    <AppText2
                        text={empire_prod_lvl + givenSkills[8]}
                        type={"textContent3"}
                        color={getThemeColor("textColor", theme)}
                    />
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        height: 241,
        marginBottom: styleConstants.primaryGap,
        borderRadius: styleConstants.borderRadiusXLarge,
        paddingHorizontal: styleConstants.primaryGap,
    },
});

export default HeroSkillContainer;
