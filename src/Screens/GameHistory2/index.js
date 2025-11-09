import React, {useEffect, useState} from "react";
import {Image, ScrollView, View} from "react-native";

import {useSelector} from "react-redux";
import Swiper from "react-native-swiper";

import {AppText2, EasyButton2, Header2, ScreenContainer} from "../../Components";
import {aeaAxios, getScreenHeight, globalStyles, styleConstants} from "../../Helpers";
import {lang, NewImages} from "../../Assets";
import {getThemeColor} from "../../Helpers/globalFunctions";

const GameHistory = () => {
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);
    const [view, setView] = useState(1);
    const [histories, setHistories] = useState([]);

    useEffect(() => {
        aeaAxios
            .get("get_game_history")
            .then(res => {
                setHistories(res.data);
            })
            .catch(e => console.warn(e));
    }, []);
    function getSeasonDate(history) {
        const {user_histories} = history;
        const date = new Date(user_histories[0].created_at);
        const season = user_histories[0].season;
        const day = date.getDate();

        // Create start and end dates by adjusting exactly 3 months
        const startDate = new Date(date);
        const endDate = new Date(date);
        endDate.setMonth(date.getMonth() + 3);

        // Ensure the days are consistent, adjust if out of bounds
        if (endDate.getDate() !== day) {
            endDate.setDate(0); // set to last day of the previous month if necessary
        }

        // Format the dates
        const startDay = startDate.getDate();
        const startMonth = (startDate.getMonth() + 1).toString().padStart(2, "0");
        const startYear = startDate.getFullYear();

        const endDay = endDate.getDate();
        const endMonth = (endDate.getMonth() + 1).toString().padStart(2, "0");
        const endYear = endDate.getFullYear();

        // Return the formatted range
        return `${season}.Season - ${startDay}.${startMonth}.${startYear} - ${endDay}.${endMonth}.${endYear}`;
    }

    function renderItem(item, index) {
        return (
            <View
                style={{
                    padding: styleConstants.primaryGap,
                    backgroundColor: getThemeColor("mainBackground", theme),
                    height: 64,
                    marginBottom: styleConstants.primaryGap,
                    borderRadius: styleConstants.borderRadiusXLarge,
                    borderWidth: 1,
                    borderColor: getThemeColor("primary", theme),
                    alignItems: "center",
                    flexDirection: "row",
                    justifyContent: "space-between",
                }}>
                <AppText2 text={`${index + 1}. ${item.name}`} style={{width: "35%"}} />
                <View style={{alignItems: "center"}}>
                    <Image source={NewImages.icons.sword} style={globalStyles.tinyIcon} />
                    <AppText2
                        text={item.arm_rank}
                        number={1}
                        color={getThemeColor("textColor", theme)}
                        type={"caption1"}
                    />
                </View>
                <View style={{alignItems: "center"}}>
                    <Image source={NewImages.icons.productionPage} style={globalStyles.tinyIcon} />
                    <AppText2
                        text={item.eco_rank}
                        number={1}
                        color={getThemeColor("textColor", theme)}
                        type={"caption1"}
                    />
                </View>
                <View style={{alignItems: "center"}}>
                    <Image source={NewImages.icons.scienceRanks} style={globalStyles.tinyIcon} />
                    <AppText2
                        text={item.res_rank}
                        number={1}
                        color={getThemeColor("textColor", theme)}
                        type={"caption1"}
                    />
                </View>
                <View style={{alignItems: "center"}}>
                    <Image
                        source={NewImages.icons.crown}
                        style={globalStyles.tinyIcon}
                        resizeMode={"contain"}
                    />
                    <AppText2
                        text={item.total_rank}
                        number={1}
                        color={getThemeColor("textColor", theme)}
                        type={"caption1"}
                    />
                </View>
            </View>
        );
    }

    return (
        <ScreenContainer>
            <Header2 title={lang[user.lang].leftDrawer.gameHistory} />
            <View style={{padding: styleConstants.primaryGap, flex: 1}}>
                <View style={globalStyles.flexRowSpaceEvenly}>
                    <EasyButton2
                        text={lang[user.lang].gameHistory.players}
                        backgroundColor={view === 1 ? "primary" : "mainBackground"}
                        textColor={view === 1 ? "contrastColor" : "textColor"}
                        onPress={() => setView(1)}
                    />
                    <EasyButton2
                        text={lang[user.lang].gameHistory.clans}
                        backgroundColor={view === 2 ? "primary" : "mainBackground"}
                        textColor={view === 2 ? "contrastColor" : "textColor"}
                        onPress={() => setView(2)}
                    />
                </View>
                <Swiper
                    key={histories.length}
                    loop={true}
                    activeDotColor={getThemeColor("primary", theme)}
                    dotColor={getThemeColor("mainBackground", theme)}>
                    {histories.map((history, i) => {
                        return (
                            <View key={i}>
                                <AppText2
                                    text={getSeasonDate(history)}
                                    centered
                                    style={{marginVertical: styleConstants.primaryGap}}
                                />
                                <ScrollView style={{height: "85%"}}>
                                    {history[view === 1 ? "user_histories" : "clan_histories"].map(
                                        (each, index) => renderItem(each, index),
                                    )}
                                </ScrollView>
                            </View>
                        );
                    })}
                </Swiper>
            </View>
        </ScreenContainer>
    );
};

export default GameHistory;
