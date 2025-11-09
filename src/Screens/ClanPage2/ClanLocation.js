import React, {useEffect, useState} from "react";
import {View, Image, TouchableOpacity, StyleSheet, ScrollView} from "react-native";

import {useSelector} from "react-redux";

import {lang, NewImages} from "../../Assets";
import {AppText2, BackgroundView, BGButton2} from "../../Components";
import {aeaAxios, globalStyles, screenWidth, styleConstants} from "../../Helpers";
import {getThemeColor, showToast} from "../../Helpers/globalFunctions";
import MapsOverviewList from "../Home2/MapTab/MapsOverviewList";

const ClanLocation = ({clanDetails, getClans}) => {
    const user = useSelector(state => state.authReducer.user);
    const [overviewVisible, setOverviewVisible] = useState(false);

    return (
        <ScrollView nestedScrollEnabled style={{marginBottom: styleConstants.sizeL * 3}}>
            <AppText2
                text={lang[user.lang].clanPage.clanCastles}
                style={{marginVertical: styleConstants.primaryGap}}
                centered
            />
            <View style={globalStyles.flexRow}>
                <Image
                    source={NewImages.mapIcons.castle}
                    style={[globalStyles.smallIcon, {marginRight: styleConstants.sizeS}]}
                />
                <AppText2
                    text={`${lang[user.lang].clanPage.castleAmount}: ${clanDetails.castles.length}`}
                />
            </View>
            <View style={[globalStyles.flexRow, {marginTop: styleConstants.sizeM}]}>
                <Image
                    source={NewImages.mapIcons.castle}
                    style={[globalStyles.smallIcon, {marginRight: styleConstants.sizeS}]}
                />
                <AppText2
                    text={`${lang[user.lang].clanPage.ownedAreaAmount}: ${
                        clanDetails.owned_area_amount
                    }`}
                />
            </View>
            <View style={[globalStyles.flexRow, {marginTop: styleConstants.sizeM}]}>
                <Image
                    source={NewImages.mapIcons.castle}
                    style={[globalStyles.smallIcon, {marginRight: styleConstants.sizeS}]}
                />
                <AppText2
                    text={`${lang[user.lang].clanPage.connectedAreaAmount}: ${
                        clanDetails.connected_area_amount
                    }`}
                />
            </View>
            {!overviewVisible && (
                <WonderBuildContainer
                    LL={user.lang}
                    wonder={clanDetails.wonder}
                    wonderBuildRequirements={clanDetails.wonder_requirements}
                    buildingWonder={clanDetails.building_wonder}
                    getClans={getClans}
                />
            )}
            <LocationContainer
                setOverView={setOverviewVisible}
                owner_id={clanDetails.owner_id}
                getClans={getClans}
            />
        </ScrollView>
    );
};

export default ClanLocation;

const WonderBuildContainer = ({buildingWonder, wonder, wonderBuildRequirements, LL, getClans}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);

    const [showDetails, setShowDetails] = useState(false);

    const [
        reqEmerald,
        reqCoin,
        reqKnowledge,
        requiredAreaAmount,
        requiredConnectedArea,
        buildTime,
        [trName, enName],
        [trDetails, enDetails],
    ] = wonderBuildRequirements;

    function buildWonder() {
        aeaAxios
            .post("build_clan_wonder", {
                user_id: user.id,
                clan_id: user.clan_id,
            })
            .then(res => {
                if (res.data.message) {
                    showToast(res.data.message);
                } else {
                    getClans();
                    showToast(res.data.result);
                }
            });
    }

    function getButtonText() {
        let text = "",
            mins = lang[LL].common.min;
        if (buildingWonder) {
            text =
                lang[LL].home.buildingnow + " " + buildingWonder.duration.toString() + " " + mins;
        } else {
            text = !wonder
                ? lang[LL].home.build
                : lang[LL].home.upgradeto + " " + parseInt(wonder.level + 1);
        }
        return text;
    }

    return (
        <TouchableOpacity
            onPress={() => setShowDetails(prev => !prev)}
            style={{
                padding: styleConstants.primaryGap,
                backgroundColor: getThemeColor("mainBackground", theme),
                marginTop: styleConstants.sizeM,
                borderRadius: styleConstants.borderRadiusXLarge,
            }}>
            <AppText2 text={LL === "tr" ? trName : enName} centered />
            <Image
                source={NewImages.themeIcons[theme].listArrowDown}
                style={[globalStyles.tinyIcon, {position: "absolute", right: 15, top: 15}]}
            />
            {showDetails && (
                <View style={{marginVertical: styleConstants.sizeM}}>
                    {LL === "tr"
                        ? trDetails.map((each, i) => (
                              <AppText2
                                  text={`Sv ${i + 1}) ${each}`}
                                  type={"textContent3"}
                                  style={{marginBottom: styleConstants.sizeS}}
                              />
                          ))
                        : enDetails.map((each, i) => (
                              <AppText2
                                  text={`LvL ${i + 1}) ${each}`}
                                  type={"textContent3"}
                                  style={{marginBottom: styleConstants.sizeS}}
                              />
                          ))}
                </View>
            )}
            <View
                style={[
                    globalStyles.flexRowSpaceBetween,
                    {
                        paddingHorizontal: "10%",
                        marginTop: showDetails ? 0 : styleConstants.primaryGap,
                    },
                ]}>
                <View style={{alignItems: "center"}}>
                    <Image source={NewImages.icons.coin} style={globalStyles.smallIcon} />
                    <AppText2
                        text={reqCoin}
                        number={2}
                        type={"caption1"}
                        style={{marginTop: styleConstants.sizeS}}
                        color={getThemeColor("textColor", theme)}
                    />
                </View>
                <View style={{alignItems: "center"}}>
                    <Image source={NewImages.icons.emerald} style={globalStyles.smallIcon} />
                    <AppText2
                        text={reqEmerald}
                        number={2}
                        type={"caption1"}
                        style={{marginTop: styleConstants.sizeS}}
                        color={getThemeColor("textColor", theme)}
                    />
                </View>
                <View style={{alignItems: "center"}}>
                    <Image source={NewImages.icons.science} style={globalStyles.smallIcon} />
                    <AppText2
                        text={reqKnowledge}
                        number={2}
                        type={"caption1"}
                        style={{marginTop: styleConstants.sizeS}}
                        color={getThemeColor("textColor", theme)}
                    />
                </View>
                <View style={{alignItems: "center"}}>
                    <Image source={NewImages.mapIcons.castle} style={globalStyles.smallIcon} />
                    <AppText2
                        text={requiredAreaAmount}
                        number={2}
                        type={"caption1"}
                        style={{marginTop: styleConstants.sizeS}}
                        color={getThemeColor("textColor", theme)}
                    />
                </View>
                <View style={{alignItems: "center"}}>
                    <Image
                        source={NewImages.mapIcons.castle}
                        style={[
                            globalStyles.smallIcon,
                            {padding: 1, borderWidth: 1, borderColor: "#CB6256"},
                        ]}
                    />
                    <AppText2
                        text={requiredConnectedArea}
                        number={2}
                        type={"caption1"}
                        style={{marginTop: styleConstants.sizeS}}
                    />
                </View>
                <View style={{alignItems: "center"}}>
                    <Image source={NewImages.icons.time} style={globalStyles.smallIcon} />
                    <AppText2
                        text={buildTime}
                        number={2}
                        type={"caption1"}
                        style={{marginTop: styleConstants.sizeS}}
                        color={getThemeColor("textColor", theme)}
                    />
                </View>
            </View>
            <BGButton2
                onPress={buildWonder}
                text={getButtonText()}
                style={{alignSelf: "center", marginTop: styleConstants.sizeML}}
            />
        </TouchableOpacity>
    );
};

const LocationContainer = ({setOverView, owner_id, getClans}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);
    const [selectedLocation, setSelectedLocation] = useState(-1);

    useEffect(() => {
        setOverView(selectedLocation > -1);
    }, [selectedLocation]);

    function buildCastle(cor_x, cor_y) {
        if (user.id !== owner_id) {
            return showToast(lang[user.lang].clanPage.onlyOwnerCanCreate);
        }

        aeaAxios
            .post("create_clan_castle", {
                token: user.login_token,
                user_id: user.id,
                clan_id: user.clan_id,
                cor_x: cor_x,
                cor_y: cor_y,
            })
            .then(res => {
                if (res.data.message) {
                    showToast(res.data.message);
                } else {
                    getClans();
                    showToast(res.data.result);
                }
            })
            .catch(e => console.warn(e));
    }

    return (
        <>
            {selectedLocation > -1 ? (
                <View
                    style={{
                        marginTop: styleConstants.primaryGap,
                        borderRadius: styleConstants.borderRadiusLarge,
                    }}>
                    <MapsOverviewList
                        onClose={() => setSelectedLocation(-1)}
                        onSelect={(corX, corY) => {
                            setSelectedLocation(-1);
                            buildCastle(corX, corY);
                        }}
                        selectedLocation={selectedLocation}
                    />
                    <AppText2
                        text={`(${lang[user.lang].clanPage.createClanCastle})`}
                        centered
                        type={"textContent3"}
                        style={{marginTop: -styleConstants.sizeL}}
                    />
                </View>
            ) : (
                <BackgroundView
                    resizeMode={"stretch"}
                    style={{
                        height: screenWidth(42),
                        width: "100%",
                        marginTop: styleConstants.sizeL,
                    }}
                    source={NewImages.backgrounds.locationMap}>
                    <View style={[globalStyles.flexRow, {width: "100%", height: "50%"}]}>
                        <TouchableOpacity
                            onPress={() => setSelectedLocation(0)}
                            style={[
                                styles.eachLocationContainer,
                                {
                                    borderTopLeftRadius: 16,
                                },
                            ]}>
                            <AppText2
                                text={lang[user.lang].home.northwest}
                                type={"body"}
                                color={getThemeColor("lineColor", theme)}
                            />
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => setSelectedLocation(1)}
                            style={[
                                styles.eachLocationContainer,
                                {
                                    borderTopRightRadius: 16,
                                },
                            ]}>
                            <AppText2
                                text={lang[user.lang].home.northeast}
                                type={"body"}
                                color={getThemeColor("lineColor", theme)}
                            />
                        </TouchableOpacity>
                    </View>
                    <TouchableOpacity
                        onPress={() => setSelectedLocation(2)}
                        style={[globalStyles.flexRow, {width: "100%", height: "50%"}]}>
                        <View
                            style={[
                                styles.eachLocationContainer,
                                {
                                    borderBottomLeftRadius: 16,
                                },
                            ]}>
                            <AppText2
                                text={lang[user.lang].home.southwest}
                                type={"body"}
                                color={getThemeColor("lineColor", theme)}
                            />
                        </View>
                        <TouchableOpacity
                            onPress={() => setSelectedLocation(3)}
                            style={[
                                styles.eachLocationContainer,
                                {
                                    borderBottomRightRadius: 16,
                                },
                            ]}>
                            <AppText2
                                text={lang[user.lang].home.southeast}
                                type={"body"}
                                color={getThemeColor("lineColor", theme)}
                            />
                        </TouchableOpacity>
                    </TouchableOpacity>
                </BackgroundView>
            )}
        </>
    );
};

const styles = StyleSheet.create({
    eachLocationContainer: {
        width: "50%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
    },
});
