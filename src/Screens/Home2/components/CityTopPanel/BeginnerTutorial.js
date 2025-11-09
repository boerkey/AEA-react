import React, {useState} from "react";
import {Image, ScrollView, TouchableOpacity, View} from "react-native";

import {useDispatch, useSelector} from "react-redux";

import {AppText2, BackgroundView} from "../../../../Components";
import {lang, NewImages} from "../../../../Assets";
import {getThemeColor, showToast} from "../../../../Helpers/globalFunctions";
import {aeaAxios, globalStyles, screenWidth, styleConstants} from "../../../../Helpers";
import BGButton2 from "../../../../Components/BGButton2";
import {authActions} from "../../../../Redux/Actions";

const height = 363;

const BeginnerTutorial = ({tutorial, hasTutorial, quests, onQuestsPressed}) => {
    const {tutorial_info, my_tutorial} = tutorial;
    const dispatch = useDispatch();
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);

    const [rewardLoading, setRewardLoading] = useState(false);
    const [view, setView] = useState(hasTutorial ? "tutorial" : "quests");

    function getRewardIcon(type) {
        let icons = NewImages.icons,
            iconName = "";
        switch (type) {
            case 1:
                iconName = "food";
                break;
            case 2:
                iconName = "wood";
                break;
            case 3:
                iconName = "stone";
                break;
            case 4:
                iconName = "iron";
                break;
            case 5:
                iconName = "gold";
                break;
            case 6:
                iconName = "science";
                break;
            case 7:
                return NewImages.themeIcons[theme].inventoryInactive;
            case 10:
                iconName = "emerald";
                break;
        }

        return icons[iconName];
    }

    function renderTutorials() {
        let renderedTutorials = [];
        for (let i = 0; i <= 5; i++) {
            let reward = "q" + i + "_reward_amount";
            let name = tutorial_info[`q${i}_${user.lang}_name`] || tutorial_info[`q${i}_en_name`];
            let my_count = my_tutorial["q" + i + "_count"];
            let req_amount = tutorial_info["q" + i + "_req_amount"];
            let reward_amount = tutorial_info["q" + i + "_reward_amount"];
            let reward_type = tutorial_info["q" + i + "_reward_type"];

            const isAvailable = my_count >= req_amount;
            const activeColor = getThemeColor("secondary", theme);
            const passiveColor = "#777777";

            const next_reward = tutorial_info[`q${i + 1}_reward_amount`];

            if (tutorial_info[reward] > 0) {
                renderedTutorials.push(
                    <TouchableOpacity key={i}>
                        <View style={globalStyles.flexRowSpaceBetweenOnly}>
                            <AppText2
                                text={`${i}) ${name}`}
                                color={isAvailable ? activeColor : passiveColor}
                                type={"body"}
                                style={{maxWidth: "55%"}}
                            />
                            <View style={globalStyles.flexRowSpaceBetweenOnly}>
                                <AppText2
                                    text={`${lang[user.lang].home.reward}: ${reward_amount}`}
                                    color={isAvailable ? activeColor : passiveColor}
                                    type={"body"}
                                />
                                <Image
                                    source={getRewardIcon(reward_type)}
                                    style={{width: 18, height: 18, marginLeft: 4}}
                                />
                            </View>
                        </View>
                        {next_reward && (
                            <Image
                                source={NewImages.icons.divider}
                                style={{
                                    width: 100,
                                    height: 15,
                                    marginVertical: 10,
                                    alignSelf: "center",
                                }}
                                resizeMode={"contain"}
                            />
                        )}
                    </TouchableOpacity>,
                );
            }
        }
        return renderedTutorials;
    }

    function renderQuests() {
        return quests.map((item, i) => {
            const possibleToClaim = item.current_amount >= item.wanted_amount;
            const nextQuest = quests[i + 1];
            return (
                <TouchableOpacity key={item.id}>
                    <View style={globalStyles.flexRowSpaceBetween}>
                        <AppText2
                            text={`${i + 1}. ${item.name} (${item.current_amount}/${
                                item.wanted_amount
                            })`}
                            color={getThemeColor("secondary", theme)}
                        />
                        <AppText2
                            text={`${lang[user.lang].home.reward}:`}
                            color={getThemeColor("secondary", theme)}
                        />
                    </View>
                    <View
                        style={[
                            globalStyles.flexRowSpaceBetweenOnly,
                            {marginVertical: styleConstants.sizeM},
                        ]}>
                        <AppText2
                            text={`${item.description}`}
                            type={"textContent3"}
                            color={getThemeColor("secondary", theme)}
                            style={{width: "80%"}}
                        />
                        <View>
                            <View style={globalStyles.flexRow}>
                                <Image
                                    source={getRewardIcon(item.reward1_type)}
                                    style={[globalStyles.tinyIcon, {marginRight: 5}]}
                                />
                                <AppText2
                                    text={item.reward1_amount}
                                    color={getThemeColor("secondary", theme)}
                                />
                            </View>
                            <View style={globalStyles.flexRow}>
                                <Image
                                    source={getRewardIcon(item.reward2_type)}
                                    style={[globalStyles.tinyIcon, {marginRight: 5}]}
                                />
                                <AppText2
                                    text={item.reward2_amount}
                                    color={getThemeColor("secondary", theme)}
                                />
                            </View>
                        </View>
                    </View>
                    <BGButton2
                        type={"secondary"}
                        text={lang[user.lang].quests.claim}
                        disabled={!possibleToClaim}
                        style={{alignSelf: "center"}}
                        onPress={() => claimQuestReward(item.id)}
                    />
                    {nextQuest && (
                        <Image
                            source={NewImages.icons.divider}
                            style={{
                                width: 100,
                                height: 15,
                                marginVertical: 10,
                                alignSelf: "center",
                            }}
                            resizeMode={"contain"}
                        />
                    )}
                </TouchableOpacity>
            );
        });
    }

    function claimTutorialRewards() {
        if (tutorial.reward_ready && !rewardLoading) {
            setRewardLoading(true);
            aeaAxios
                .post("claim_tutorial_rewards", {
                    user_id: user.id,
                })
                .then(res => {
                    dispatch(authActions.refresh());
                })
                .finally(() => setRewardLoading(false));
        }
    }

    function claimQuestReward(quest_id) {
        if (!rewardLoading) {
            setRewardLoading(true);
            aeaAxios
                .post("claim_quest", {
                    user_id: user.id,
                    quest_id,
                })
                .then(res => {
                    onQuestsPressed();
                    showToast(res.data.result);
                    dispatch(authActions.refresh());
                })
                .catch(e => console.log(e))
                .finally(() => setRewardLoading(false));
        }
    }

    const isTutorial = view === "tutorial";

    return (
        <BackgroundView
            style={{
                width: screenWidth(95),
                minHeight: height,
                padding: styleConstants.primaryGap,
                alignSelf: "center",
            }}
            imageStyle={{borderRadius: styleConstants.borderRadiusLarge}}>
            {hasTutorial && (
                <View
                    style={[
                        globalStyles.flexRowSpaceBetween,
                        {marginTop: styleConstants.sizeM, marginBottom: styleConstants.sizeML},
                    ]}>
                    <TouchableOpacity
                        hitSlop={globalStyles.hitSlop}
                        onPress={() => setView("tutorial")}>
                        <AppText2
                            text={lang[user.lang].home.tutorial}
                            color={getThemeColor(isTutorial ? "secondary" : "lineColor", theme)}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity
                        hitSlop={globalStyles.hitSlop}
                        onPress={() => setView("quests")}>
                        <AppText2
                            onPress={() => {
                                setView("quests");
                                onQuestsPressed();
                            }}
                            text={lang[user.lang].leftDrawer.quests + `(${user.quest_amount})`}
                            color={getThemeColor(!isTutorial ? "secondary" : "lineColor", theme)}
                        />
                    </TouchableOpacity>
                </View>
            )}
            <AppText2
                centered
                text={
                    hasTutorial
                        ? isTutorial
                            ? my_tutorial.tutorial_id + ") " + lang[user.lang].home.tutorial
                            : lang[user.lang].leftDrawer.quests
                        : lang[user.lang].leftDrawer.quests
                }
                type={"title"}
                color={getThemeColor("secondary", theme)}
            />
            <Image
                source={NewImages.icons.spiral}
                style={{
                    width: 335,
                    height: 15,
                    marginVertical: styleConstants.primaryGap,
                    alignSelf: "center",
                }}
                resizeMode={"stretch"}
            />
            <View style={{height: isTutorial ? height * 0.35 : height * 0.6}}>
                <ScrollView showsVerticalScrollIndicator={false}>
                    {isTutorial ? renderTutorials() : renderQuests()}
                </ScrollView>
            </View>
            {isTutorial && (
                <BGButton2
                    type={"secondary"}
                    text={lang[user.lang].quests.claim}
                    disabled={!tutorial.reward_ready || rewardLoading}
                    style={{
                        alignSelf: "center",
                        marginTop: 40,
                    }}
                    onPress={claimTutorialRewards}
                />
            )}
        </BackgroundView>
    );
};

export default BeginnerTutorial;
