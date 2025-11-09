import React, {useEffect, useRef, useState} from "react";
import {Image, TouchableOpacity, View, StyleSheet, ScrollView, FlatList} from "react-native";

import {useDispatch, useSelector} from "react-redux";

import {AEAAlert2, AEAInput2, AppText2, Divider, Prompt2} from "../../../Components";
import {getScreenHeight, globalStyles, lang, styleConstants} from "../../../Helpers";
import {NewImages} from "../../../Assets";
import {getThemeColor} from "../../../Helpers/globalFunctions";
import {commonActions} from "../../../Redux/Actions";
import {getPowerDiffRate, getPressureRate, getReqCoinToStartEmbargo} from "./logic";

const EconomicWar = () => {
    const dispatch = useDispatch();
    const user = useSelector(state => state.authReducer.user);
    const theme = useSelector(state => state.uiReducer.theme);
    const searchedUsers = useSelector(state => state.commonReducer.searchedUsers);
    const gameValues = useSelector(state => state.commonReducer.gameValues);
    const embargoes = useSelector(state => state.commonReducer.embargoes);

    const [searchView, setSearchView] = useState(false);
    const [showAlert, setShowAlert] = useState(false);
    const [embargoStartingPrompt, setEmbargoStartingPrompt] = useState(false);
    const [addEconomicPowerPrompt, setAddEconomicPowerPrompt] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);

    const inputValue = useRef("");

    useEffect(() => {
        dispatch(commonActions.getEmbargoes());
    }, []);

    function getEmbargoesList() {
        return embargoes?.latest_embargoes;
    }

    function getEmbargoDescription() {
        let text = lang[user.lang].war.ecoInfluenceDescription;
        text = text.replace("{embargo_duration}", gameValues.max_embargo_duration);
        text = text.replace("{max_required_x}", gameValues.req_rate_for_max_embargo);
        text = text.replace("{start_coin}", gameValues.embargo_start_price);
        text = text.replace("{return_lose_rate}", gameValues.embargo_return_lose_rate);
        return text;
    }

    function showEmbargoDescription() {
        setShowAlert(true);
    }

    function searchUser() {
        dispatch(commonActions.searchUser(inputValue.current));
    }

    function startEmbargoDescription() {
        let description = lang[user.lang].war.startEmbargoDescription;
        if (selectedUser) {
            const pressureRate = getPressureRate(user, selectedUser, gameValues);

            const diffRateString = getPowerDiffRate(user, selectedUser, gameValues, null, 0);
            description = description.replace(
                "{req_coin}",
                getReqCoinToStartEmbargo(user, selectedUser, gameValues),
            );
            description = description.replace("{production_drop}", pressureRate);
            description = description.replace("{diff_rate}", diffRateString);
        }

        return description;
    }

    return (
        <View style={{paddingHorizontal: 26, marginBottom: 10, width: "100%"}}>
            <TouchableOpacity
                onPress={() => setSearchView(prev => !prev)}
                style={{position: "absolute", left: 15, top: -35}}>
                <Image source={NewImages.themeIcons[theme].page} style={globalStyles.smallIcon} />
            </TouchableOpacity>
            <TouchableOpacity
                onPress={() => setAddEconomicPowerPrompt(true)}
                style={{
                    position: "absolute",
                    right: 15,
                    top: -35,
                }}>
                <Image source={NewImages.icons.add} style={globalStyles.smallIcon} />
            </TouchableOpacity>
            <TouchableOpacity
                onPress={showEmbargoDescription}
                style={{
                    position: "absolute",
                    right: 50,
                    top: -35,
                }}>
                <Image source={NewImages.icons.questionCircle} style={globalStyles.smallIcon} />
            </TouchableOpacity>
            {searchView ? (
                <>
                    <View style={[globalStyles.flexRowSpaceEvenly, {marginTop: 10}]}>
                        <View style={{alignItems: "center"}}>
                            <AppText2 text={lang[user.lang].war.treasury} type={"body"} />
                            <AppText2
                                text={user.coin}
                                number
                                type={"body"}
                                style={{marginTop: 7}}
                            />
                        </View>
                        <View style={{alignItems: "center"}}>
                            <AppText2 text={lang[user.lang].war.economicPower} type={"body"} />
                            <AppText2
                                text={user.eco_influence}
                                number
                                type={"body"}
                                style={{marginTop: 7}}
                            />
                        </View>
                    </View>
                    <AEAInput2
                        onChangeText={value => (inputValue.current = value)}
                        borderColor={getThemeColor("primary", theme)}
                        containerStyle={{marginTop: 18}}
                        placeholder={lang[user.lang].war.searchPlayer}
                        rightIcon={
                            <Image
                                source={NewImages.themeIcons[theme].arrowRight}
                                style={globalStyles.smallIcon}
                            />
                        }
                        onRightPressed={searchUser}
                    />
                    <Divider marginVertical={styleConstants.sizeML} />
                    <View style={globalStyles.flexRowSpaceBetween}>
                        <View style={styles.eachWidth}>
                            <AppText2 text={lang[user.lang].war.name} type={"body"} />
                        </View>
                        <View style={styles.eachWidth}>
                            <AppText2 text={lang[user.lang].war.ecoPower} type={"body"} centered />
                        </View>
                        <View style={styles.eachWidth}>
                            <AppText2
                                text={lang[user.lang].war.powerDiff}
                                type={"body"}
                                style={{textAlign: "right"}}
                            />
                        </View>
                    </View>
                    <ScrollView style={{height: 280}}>
                        {searchedUsers.map(searchedUser => (
                            <TouchableOpacity
                                onPress={() => {
                                    setSelectedUser(searchedUser);
                                    setEmbargoStartingPrompt(true);
                                }}
                                style={[globalStyles.flexRowSpaceBetween, {marginTop: 10}]}
                                key={searchedUser.id}>
                                <View style={styles.eachWidth}>
                                    <AppText2 text={searchedUser.name} type={"body"} />
                                </View>
                                <View style={styles.eachWidth}>
                                    <AppText2
                                        text={searchedUser.eco_influence}
                                        number
                                        type={"body"}
                                        centered
                                    />
                                </View>
                                <View style={styles.eachWidth}>
                                    <AppText2
                                        text={getPowerDiffRate(
                                            user,
                                            searchedUser,
                                            gameValues.req_rate_for_max_embargo,
                                        )}
                                        type={"body"}
                                        style={{textAlign: "right"}}
                                    />
                                </View>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </>
            ) : (
                <>
                    <AppText2
                        text={lang[user.lang].war.latestEmbargoes}
                        type={"subTitle"}
                        centered
                        style={{marginVertical: styleConstants.primaryGap}}
                        color={getThemeColor("nameTextInput", theme)}
                    />
                    <FlatList
                        showsVerticalScrollIndicator={false}
                        style={{height: getScreenHeight(48, true)}}
                        data={getEmbargoesList()}
                        keyExtractor={(item, index) => item.id}
                        renderItem={({item, index}) => {
                            const isMyAttack = item.attacker_id === user.id;
                            return (
                                <View
                                    style={{
                                        borderColor: getThemeColor("primary", theme),
                                        borderWidth: 1,
                                        paddingVertical: styleConstants.sizeM,
                                        width: "100%",
                                        borderRadius: styleConstants.borderRadius,
                                        marginBottom: styleConstants.sizeM,
                                        alignItems: !isMyAttack ? "center" : null,
                                    }}>
                                    <View style={globalStyles.flexRowSpaceBetweenOnly}>
                                        <View
                                            style={[
                                                globalStyles.alignCenter,
                                                {
                                                    paddingTop: 11,
                                                    marginLeft: isMyAttack ? "12.5%" : 0,
                                                },
                                            ]}>
                                            <View style={{flexDirection: "row"}}>
                                                <View style={globalStyles.alignCenter}>
                                                    <AppText2
                                                        text={item.attacker_name}
                                                        type={"subTitle"}
                                                    />
                                                    <AppText2
                                                        text={lang[user.lang].war.attacker}
                                                        type={"caption1"}
                                                        color={getThemeColor("lineColor", theme)}
                                                    />
                                                </View>
                                                <Image
                                                    source={
                                                        NewImages.themeIcons[theme].arrowEconomWar
                                                    }
                                                    style={[
                                                        globalStyles.tinyIcon,
                                                        {marginHorizontal: styleConstants.sizeL},
                                                    ]}
                                                />
                                                <View style={globalStyles.alignCenter}>
                                                    <AppText2
                                                        text={item.user_name}
                                                        type={"subTitle"}
                                                    />
                                                    <AppText2
                                                        text={lang[user.lang].war.defender}
                                                        type={"caption1"}
                                                        color={getThemeColor("lineColor", theme)}
                                                    />
                                                </View>
                                            </View>
                                            <View style={{flexDirection: "row"}}>
                                                <View style={globalStyles.alignCenter}>
                                                    <AppText2
                                                        postText={"%"}
                                                        text={getPressureRate(
                                                            "",
                                                            "",
                                                            gameValues,
                                                            item.influence_rate,
                                                        )}
                                                        type={"subTitle"}
                                                        number
                                                    />
                                                    <AppText2
                                                        text={lang[user.lang].war.embargoPower}
                                                        type={"caption1"}
                                                        color={getThemeColor("lineColor", theme)}
                                                    />
                                                </View>
                                                <View
                                                    style={[
                                                        globalStyles.alignCenter,
                                                        {marginLeft: 5},
                                                    ]}>
                                                    <AppText2
                                                        text={item.duration + "h"}
                                                        type={"subTitle"}
                                                    />
                                                    <AppText2
                                                        text={lang[user.lang].common.time}
                                                        type={"caption1"}
                                                        color={getThemeColor("lineColor", theme)}
                                                    />
                                                </View>
                                            </View>
                                        </View>
                                        {isMyAttack && (
                                            <TouchableOpacity
                                                onLongPress={() =>
                                                    dispatch(commonActions.cancelEmbargo(item.id))
                                                }
                                                style={[
                                                    styles.cancelEmbargoContainer,
                                                    {
                                                        backgroundColor: getThemeColor(
                                                            "errorMessageColor",
                                                            theme,
                                                        ),
                                                    },
                                                ]}>
                                                <Image
                                                    source={NewImages.icons.x}
                                                    style={globalStyles.tinyIcon}
                                                />
                                            </TouchableOpacity>
                                        )}
                                    </View>
                                </View>
                            );
                        }}
                    />
                </>
            )}
            <AEAAlert2
                isVisible={showAlert}
                onClose={() => setShowAlert(false)}
                text={getEmbargoDescription()}
                minHeight={360}
            />
            <Prompt2
                visible={addEconomicPowerPrompt}
                buttonText={lang[user.lang].war.convertCoins}
                onClose={() => setAddEconomicPowerPrompt(false)}
                description={lang[user.lang].war.coinTransferDescription}
                keyboardType="number-pad"
                maxLength={7}
                placeholder={lang[user.lang].common.amount}
                onPress={amount => {
                    if (amount !== "" && !isNaN(amount)) {
                        dispatch(commonActions.convertCoinToEcoInfluence(amount));
                    }
                }}
            />

            <Prompt2
                keyboardType="number-pad"
                onPress={hours => {
                    if (hours !== "" && !isNaN(hours)) {
                        dispatch(
                            commonActions.startEmbargo(
                                selectedUser.id,
                                hours,
                                getReqCoinToStartEmbargo(user, selectedUser, gameValues),
                            ),
                        );
                    }
                }}
                placeholder={lang[user.lang].war.typeDuration}
                buttonText={lang[user.lang].war.startEmbargo}
                description={startEmbargoDescription()}
                maxLength={2}
                visible={embargoStartingPrompt}
                onClose={() => setEmbargoStartingPrompt(false)}
            />
        </View>
    );
};

export default EconomicWar;

const styles = StyleSheet.create({
    eachWidth: {
        width: "30%",
    },
    cancelEmbargoContainer: {
        width: "25%",
        height: 63,
        borderTopRightRadius: styleConstants.borderRadius,
        borderBottomRightRadius: styleConstants.borderRadius,
        alignItems: "center",
        justifyContent: "center",
    },
});
