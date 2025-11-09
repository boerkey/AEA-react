import React, {useEffect, useState} from "react";
import {View, StyleSheet, Image, ImageBackground} from "react-native";

import {useSelector} from "react-redux";
import * as Progress from "react-native-progress";
import {CopilotStep, walkthroughable} from "react-native-copilot";

import {
    aeaAxios,
    getScreenHeight,
    globalStyles,
    screenWidth,
    styleConstants,
} from "../../../../Helpers";
import {AppText2, Avatar, TooltipContainer, TooltipDropdown} from "../../../../Components";
import {getThemeColor, renderNumbers} from "../../../../Helpers/globalFunctions";
import {lang, NewImages} from "../../../../Assets";
import ResourceContainer from "./ResourceContainer";
import ProductionBonuses from "./ProductionBonuses";
import BeginnerTutorial from "./BeginnerTutorial";
import {useNavigation} from "@react-navigation/native";
import {VIEWS} from "../../logic";
import AttackDefenceBonuses from "./AttackDefenceBonuses";
import SeasonWinners from "./SeasonWinners";

const CopilotView = walkthroughable(View);

const CityTopPanel = ({selectedCity = 0, onCityChange, view}) => {
    const navigation = useNavigation();
    const user = useSelector(state => state.authReducer.user);
    const theme = useSelector(state => state.uiReducer.theme);
    const {
        name: userName,
        league,
        cities,
        empire_id,
        empire_image,
        tutorial,
    } = useSelector(state => state.authReducer.user);
    let my_tutorial = {},
        tutorial_info = {},
        is_empty = true;
    if (tutorial) {
        my_tutorial = tutorial.my_tutorial;
        tutorial_info = tutorial.tutorial_info;
        is_empty = tutorial.is_empty;
    }
    const {city_details} = useSelector(state => state.authReducer.details)[selectedCity];
    const city = cities[selectedCity];
    const productionBonuses = JSON.parse(city.production_bonuses);

    const hasTutorial = my_tutorial && !is_empty;
    const [quests, setQuests] = useState([]);

    useEffect(() => {
        getQuests();
    }, []);

    function getQuests() {
        aeaAxios
            .get("get_quests", {
                params: {
                    token: user.login_token,
                    user_id: user.id,
                },
            })
            .then(res => {
                setQuests(res.data);
            });
    }

    function getCityNames() {
        const names = [];
        cities.forEach(each =>
            names.push({
                name: `${each.name} (${each.cor_x}x ${each.cor_y}y ${each.cor_z}z)`,
                icon: NewImages.themeIcons[theme].setting,
            }),
        );
        return names;
    }

    function getCompletedTutorials() {
        let totalAmount = 0,
            completedAmount = 0;
        if (hasTutorial) {
            for (let i = 1; i <= 5; i++) {
                const info_key = `q${i}_req_amount`;
                const quest_count = `q${i}_count`;
                if (tutorial_info[info_key]) {
                    totalAmount++;
                    if (my_tutorial[quest_count] >= tutorial_info[info_key]) {
                        completedAmount++;
                    }
                }
            }
        } else {
            totalAmount = user.quest_amount;
            quests.forEach(item => {
                const possibleToClaim = item.current_amount >= item.wanted_amount;
                if (possibleToClaim) {
                    completedAmount++;
                }
            });
        }

        return `${completedAmount}/${totalAmount}`;
    }

    if (view === VIEWS.MAP) {
        return <></>;
    }

    return (
        <View
            style={[
                styles.container,
                {
                    height: getScreenHeight(
                        view !== VIEWS.WAR && view !== VIEWS.PRODUCTION ? 16 : 4,
                    ),
                },
            ]}>
            {view !== VIEWS.WAR && view !== VIEWS.PRODUCTION && (
                <>
                    <View style={globalStyles.flexRowSpaceBetween}>
                        <View style={[globalStyles.flexRow, {width: screenWidth(48)}]}>
                            <Avatar
                                resizeMode={"contain"}
                                empireId={empire_id}
                                empireImage={empire_image}
                                size={screenWidth(14)}
                                league={league}
                                showBackgroundColor={false}
                                onPress={() =>
                                    navigation.navigate("ProfileModal", {profile_id: city.user_id})
                                }
                            />
                            <View style={{marginLeft: 10, width: screenWidth(30)}}>
                                <View style={globalStyles.flexRow}>
                                    <TooltipDropdown
                                        options={getCityNames()}
                                        onSelect={onCityChange}
                                        onIconPress={() => navigation.navigate("VillageSettings")}
                                        paddingHorizontal={0}
                                        dropdownWidth={65}
                                        selectedIndex={selectedCity}>
                                        <View style={globalStyles.flexRow}>
                                            <AppText2
                                                text={city.name}
                                                type="h3"
                                                color={getThemeColor("villageName", theme)}
                                            />
                                            <Image
                                                source={NewImages.themeIcons[theme].listArrowDown}
                                                style={styles.arrowIcon}
                                            />
                                        </View>
                                    </TooltipDropdown>
                                </View>
                                <AppText2
                                    text={userName}
                                    style={{marginTop: 3}}
                                    type={"h4"}
                                    color={getThemeColor("textColor", theme)}
                                />
                                <View style={[globalStyles.flexRowSpaceBetween, {marginTop: 5}]}>
                                    <AppText2
                                        text={lang[user.lang].common.level + " " + city.level}
                                        type={"caption2"}
                                        color={getThemeColor("textColor", theme)}
                                    />
                                    <AppText2
                                        text={`${renderNumbers(
                                            city.current_exp,
                                            true,
                                            0,
                                        )}/${renderNumbers(city.req_exp, true, 0)}`}
                                        type={"caption2"}
                                        color={getThemeColor("textColor", theme)}
                                    />
                                </View>
                                <Progress.Bar
                                    color={"#661C13"}
                                    unfilledColor={"#2C2F30"}
                                    borderColor={"#5D666B"}
                                    borderRadius={0}
                                    borderWidth={1.5}
                                    progress={city.current_exp / city.req_exp}
                                    width={screenWidth(30)}
                                />
                            </View>
                        </View>
                        <TooltipContainer
                            content={
                                <BeginnerTutorial
                                    quests={quests}
                                    hasTutorial={hasTutorial}
                                    tutorial={tutorial}
                                    onQuestsPressed={getQuests}
                                />
                            }>
                            <CopilotStep
                                order={6}
                                text={lang[user.lang].walkthroughSteps[6]}
                                name={"beginnerTutorial"}>
                                <CopilotView>
                                    <ImageBackground
                                        resizeMode={"contain"}
                                        source={NewImages.icons.bookTutorial}
                                        style={{
                                            width: screenWidth(18),
                                            height: screenWidth(18),
                                            alignItems: "center",
                                            justifyContent: "flex-end",
                                        }}>
                                        <View
                                            style={[
                                                {
                                                    backgroundColor: getThemeColor(
                                                        "mainBackground",
                                                        theme,
                                                    ),
                                                    borderColor: getThemeColor(
                                                        "strokeBadge",
                                                        theme,
                                                    ),
                                                },
                                                styles.tutorialTextContainer,
                                            ]}>
                                            <AppText2
                                                text={getCompletedTutorials()}
                                                type={"h4"}
                                                highlightWords={
                                                    hasTutorial ? [my_tutorial?.tutorial_id] : [""]
                                                }
                                                highlight
                                                highlightStyle={{color: "#2A7A17"}}
                                            />
                                        </View>
                                    </ImageBackground>
                                </CopilotView>
                            </CopilotStep>
                        </TooltipContainer>
                    </View>
                    <View style={globalStyles.flexRowSpaceBetween}>
                        <View
                            style={[globalStyles.flexRow, {marginLeft: styleConstants.primaryGap}]}>
                            <TooltipContainer content={<AttackDefenceBonuses />}>
                                <View style={globalStyles.flexRow}>
                                    <Image
                                        source={NewImages.icons.sword}
                                        style={{width: 16, height: 16}}
                                    />
                                    <AppText2
                                        text={city_details.attack_power}
                                        number
                                        type={"caption1"}
                                        style={{marginLeft: 3}}
                                    />
                                    <Image
                                        source={NewImages.themeIcons[theme].shield}
                                        style={{width: 16, height: 16, marginLeft: 8}}
                                    />
                                    <AppText2
                                        number
                                        text={city_details.defence_power}
                                        type={"caption1"}
                                        style={{marginLeft: 3}}
                                    />
                                </View>
                            </TooltipContainer>
                            <TooltipContainer
                                content={
                                    <ProductionBonuses production_bonuses={productionBonuses} />
                                }
                                children={
                                    productionBonuses && (
                                        <View style={globalStyles.flexRow}>
                                            <Image
                                                source={NewImages.themeIcons[theme].bonus}
                                                style={{width: 22, height: 22, marginLeft: 8}}
                                            />
                                            <AppText2
                                                text={`${(
                                                    productionBonuses?.production_bonus * 100
                                                ).toFixed(0)}%`}
                                                type={"caption1"}
                                                style={{marginLeft: 3}}
                                            />
                                        </View>
                                    )
                                }
                            />
                        </View>
                        <SeasonWinners />
                    </View>
                </>
            )}
            {view !== VIEWS.MAP && (
                <ResourceContainer city={city} production_bonuses={productionBonuses} />
            )}
        </View>
    );
};

export default CityTopPanel;

const styles = StyleSheet.create({
    container: {
        padding: styleConstants.primaryGap,
    },
    arrowIcon: {
        height: 12,
        width: 12,
        marginLeft: 3,
        marginTop: 2,
    },
    tutorialTextContainer: {
        width: 44,
        padding: 1,
        borderRadius: 10,
        borderWidth: 1,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 10,
    },
});
