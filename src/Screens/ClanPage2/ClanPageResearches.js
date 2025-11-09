import React from "react";
import {FlatList, Image, TouchableOpacity, View} from "react-native";

import {useSelector} from "react-redux";

import {getThemeColor, renderNumber, showToast} from "../../Helpers/globalFunctions";
import {lang, NewImages} from "../../Assets";
import {AppText2} from "../../Components";
import {aeaAxios, globalStyles, styleConstants} from "../../Helpers";

const ClanPageResearches = ({researches, currentResearch, getClans}) => {
    const user = useSelector(state => state.authReducer.user);

    function startClanResearch(item) {
        const {id, req_coin, production_time, next_level} = item;

        aeaAxios
            .post("start_clan_research", {
                token: user.login_token,
                user_id: user.id,
                research_id: id,
                clan_id: user.clan_id,
                req_coin,
                production_time,
                next_level,
            })
            .then(res => {
                if (res.data.message) {
                    showToast(res.data.message);
                } else {
                    showToast(res.data.result);
                    getClans();
                }
            })
            .catch(e => console.log(e));
    }

    return (
        <FlatList
            scrollEnabled={false}
            ListHeaderComponent={
                <AppText2
                    text={lang[user.lang].clanPage.clanResearches}
                    style={{marginBottom: styleConstants.primaryGap}}
                />
            }
            contentContainerStyle={{alignItems: "center", marginRight: 5}}
            numColumns={2}
            data={researches}
            renderItem={({item}) => (
                <ResearchItem
                    item={item}
                    currentResearch={currentResearch}
                    LL={user.lang}
                    onStart={() => startClanResearch(item)}
                />
            )}
        />
    );
};

export default ClanPageResearches;

const ResearchItem = ({item, currentResearch, onStart, LL}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    function getImage() {
        let source;
        switch (item.id) {
            case 1:
                source = NewImages.icons.food;
                break;
            case 2:
                source = NewImages.icons.wood;
                break;
            case 3:
                source = NewImages.icons.stone;
                break;
            case 4:
                source = NewImages.icons.iron;
                break;
            case 5:
                source = NewImages.icons.gold;
                break;
            case 6:
                source = NewImages.icons.science;
                break;
            case 7:
                source = NewImages.icons.crown;
                break;
            case 8:
                source = NewImages.icons.sword;
                break;
            case 9:
                source = NewImages.researches[8];
                break;
            case 10:
                source = NewImages.researches[8];
                break;
            case 11:
                source = NewImages.researches[10];
                break;
        }
        return source;
    }
    const itemName = item[LL + "_name"];
    const levelText = lang[LL].common.level;
    const name = item.next_level ? levelText + " " + item.next_level + " " + itemName : itemName;

    let currentBonusText = lang[LL].clanPage[item.type > 1 ? "currentBonus" : "currentProduction"];
    let nextBonusText = lang[LL].clanPage[item.type > 1 ? "nextBonus" : "nextProduction"];

    function getResearchTime() {
        const min = lang[LL].common.min;
        if (currentResearch?.type_id === item.id) {
            return `${lang[LL].clanPage.researchingNow}: ${currentResearch.duration} ${min}`;
        }
        return `${lang[LL].clanPage.researchTime}: ${item.production_time} ${min}`;
    }

    let bonusIcon = "";
    if (item.type === 3 && item.id !== 11) {
        bonusIcon = "%";
    }
    return (
        <View
            style={{
                height: 90,
                width: "47%",
                backgroundColor: getThemeColor("mainBackground", theme),
                borderRadius: styleConstants.borderRadiusXLarge,
                padding: styleConstants.sizeM,
                marginBottom: styleConstants.sizeM,
                marginLeft: styleConstants.sizeM,
                borderColor: getThemeColor("primary", theme),
                borderWidth: 1,
                flexDirection: "row",
                alignItems: "center",
            }}>
            {!currentResearch && (
                <TouchableOpacity
                    onPress={onStart}
                    style={{position: "absolute", right: -5, top: -5}}>
                    <Image
                        source={NewImages.themeIcons[theme].add}
                        style={globalStyles.smallIcon}
                    />
                </TouchableOpacity>
            )}
            <Image source={getImage()} style={globalStyles.normalIcon} resizeMode={"contain"} />
            <View
                style={{
                    marginLeft: styleConstants.sizeM,
                    justifyContent: "space-between",
                    height: 65,
                }}>
                <AppText2
                    text={name}
                    type={"caption1"}
                    color={getThemeColor("primary", theme)}
                    divideAndCutLength={15}
                />
                <AppText2
                    text={`${currentBonusText}: ${renderNumber(item.current_bonus)}${bonusIcon}`}
                    type={"caption1"}
                    divideAndCutLength={15}
                />
                <AppText2
                    text={`${nextBonusText}: ${renderNumber(item.next_bonus)}${bonusIcon}`}
                    type={"caption1"}
                    divideAndCutLength={15}
                />
                <AppText2
                    text={`${lang[LL].clanPage.reqCoin}: ${renderNumber(item.next_req_coin)}`}
                    type={"caption1"}
                    divideAndCutLength={15}
                />
                <AppText2
                    text={getResearchTime()}
                    type={"caption1"}
                    color={currentResearch?.type_id === item.id && getThemeColor("primary", theme)}
                    divideAndCutLength={15}
                />
            </View>
        </View>
    );
};
