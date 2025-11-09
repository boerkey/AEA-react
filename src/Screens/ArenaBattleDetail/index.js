import React, {useEffect, useState} from "react";
import {Image, View, StyleSheet, TouchableOpacity} from "react-native";

import {useDispatch, useSelector} from "react-redux";
import {useRoute} from "@react-navigation/native";

import {AEALoader, AppText2, Header2, Prompt2, ScreenContainer} from "../../Components";
import {commonActions} from "../../Redux/Actions";
import {globalStyles, Images, lang, styleConstants} from "../../Helpers";
import HeroStatsContainer from "./HeroStatsContainer";
import BattleMessages from "./BattleMessages";
import {NewImages} from "../../Assets";
import {getThemeColor} from "../../Helpers/globalFunctions";
import BetsModal from "./BetsModal";

const ArenaBattleDetail = () => {
    const route = useRoute();
    const battleId = route.params.battleId;
    const dispatch = useDispatch();

    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);
    const arenaBattleDetailLoading = useSelector(
        state => state.commonReducer.arenaBattleDetailLoading,
    );
    const battle = useSelector(state => state.commonReducer.arenaBattle);
    const arenaTimer = useSelector(state => state.commonReducer.arenaTimer);
    const heroes = useSelector(state => state.commonReducer.arenaBattleHeroes);
    const myHero = useSelector(state => state.commonReducer.myHero);
    const gameValues = useSelector(state => state.commonReducer.gameValues);

    const [winnerId, setWinnerId] = useState(0);
    const [showBetPrompt, setShowBetPrompt] = useState(false);
    const [showBetsModal, setShowBetsModal] = useState(false);

    const firstHero = heroes[0];
    const secondHero = heroes[1];

    useEffect(() => {
        getArenaBattleDetail();
    }, []);

    function getArenaBattleDetail() {
        dispatch(commonActions.getArenaBattleDetail(battleId));
    }

    function playBet(amount) {
        setShowBetPrompt(false);
        dispatch(commonActions.putBetOnArena(winnerId, battle.id, amount));
    }

    return (
        <ScreenContainer>
            <Header2
                title={firstHero?.name + " vs " + secondHero?.name}
                rightsource={NewImages.icons.emerald}
                rightIcon
                onRight={() => setShowBetsModal(true)}
            />
            {arenaBattleDetailLoading ? (
                <AEALoader style={{marginTop: "45%"}} />
            ) : (
                <View style={{padding: styleConstants.primaryGap}}>
                    <HeroStatsContainer />
                    {battle.status < 2 && (
                        <View
                            style={[
                                globalStyles.flexRowSpaceBetween,
                                {marginTop: styleConstants.sizeM},
                            ]}>
                            <TouchableOpacity
                                onPress={() => {
                                    setWinnerId(battle.hero_id_1);
                                    setShowBetPrompt(true);
                                }}
                                style={[
                                    styles.betContainer,
                                    {
                                        backgroundColor: getThemeColor("mainBackground", theme),
                                    },
                                ]}>
                                <Image
                                    source={NewImages.icons.add}
                                    style={globalStyles.smallIcon}
                                />
                                <AppText2
                                    text={
                                        lang[user.lang].arena.betRate +
                                        ": " +
                                        battle.hero_bet_rate_1.toFixed(2)
                                    }
                                    style={{marginLeft: styleConstants.sizeM}}
                                />
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={() => {
                                    setWinnerId(battle.hero_id_2);
                                    setShowBetPrompt(true);
                                }}
                                style={[
                                    styles.betContainer,
                                    {
                                        backgroundColor: getThemeColor("mainBackground", theme),
                                    },
                                ]}>
                                <AppText2
                                    text={
                                        lang[user.lang].arena.betRate +
                                        ": " +
                                        battle.hero_bet_rate_1.toFixed(2)
                                    }
                                />
                                <Image
                                    source={NewImages.icons.add}
                                    style={[
                                        globalStyles.smallIcon,
                                        {marginLeft: styleConstants.sizeM},
                                    ]}
                                />
                            </TouchableOpacity>
                        </View>
                    )}
                    <BattleMessages battleId={battleId} />
                </View>
            )}
            <Prompt2
                titleIcon={NewImages.icons.emerald}
                onPress={amount => {
                    if (!isNaN(amount) && amount <= gameValues.arena_max_bet_amount) {
                        playBet(amount);
                    }
                }}
                keyboardType={"numeric"}
                placeholder={
                    lang[user.lang].arena.maxBetAmount + ": " + gameValues.arena_max_bet_amount
                }
                buttonText={lang[user.lang].arena.putBets}
                maxLength={4}
                visible={showBetPrompt}
                onClose={() => setShowBetPrompt(false)}
            />
            <BetsModal isVisible={showBetsModal} onClose={() => setShowBetsModal(false)} />
        </ScreenContainer>
    );
};

export default ArenaBattleDetail;

const styles = StyleSheet.create({
    betContainer: {
        width: "49%",
        height: 42,
        borderRadius: 8,
        alignItems: "center",
        flexDirection: "row",
        paddingHorizontal: styleConstants.sizeL,
    },
});
