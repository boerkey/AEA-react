import React, {useRef, useState, useCallback} from "react";
import {
    Image,
    ImageBackground,
    ScrollView,
    TouchableOpacity,
    View,
    StyleSheet,
    Platform,
} from "react-native";

import {FlashList} from "@shopify/flash-list";
import {useDispatch, useSelector} from "react-redux";

import {FULL_SH, globalStyles, screenWidth, SH, styleConstants, SW} from "../../../Helpers";
import {lang, NewImages} from "../../../Assets";
import {AEALoader, AppText2, CombatModal} from "../../../Components";
import MapItem from "./MapItem";
import {authActions} from "../../../Redux/Actions";
import BGButton2 from "../../../Components/BGButton2";
import MapModal from "./MapModal";
import MapsOverview from "./MapsOverview";
import {getLocationOfTheEntity} from "../../../Helpers/globalFunctions";
import MapsOverviewList from "./MapsOverviewList";
import WarsModal from "./WarsModal";

const Map = () => {
    const dispatch = useDispatch();
    const theme = useSelector(state => state.uiReducer.theme);
    const currentMap = useSelector(state => state.authReducer.maps);
    const mapsLoading = useSelector(state => state.authReducer.mapsLoading);
    const user = useSelector(state => state.authReducer.user);
    const city = useSelector(state => state.authReducer.city);

    const [showMapModal, setShowMapModal] = useState(false);
    const [showCombatModal, setShowCombatModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [showOverview, setShowOverview] = useState(-1);

    const scrollViewRef = useRef(null);
    const flatListRef = useRef(null);

    const hasMyVillage = city.cor_x === currentMap[0].cor_x && city.cor_y === currentMap[0].cor_y;

    function scrollToMyVillage() {
        if (hasMyVillage) {
            let x = city.cor_z % 12;
            x = x === 0 ? 12 : x;
            x = x === 1 ? 0 : x;
            let y = Math.ceil(city.cor_z / 12).toFixed(0);
            y = parseInt(y) - 1;

            scrollViewRef.current?.scrollTo({x: x * 35 * SW, animated: true});
            flatListRef.current?.scrollToOffset({offset: y * 10 * SH, animated: true});
        }
    }

    function changeMap(direction) {
        dispatch(authActions.changeMap(direction, currentMap[0].cor_x, currentMap[0].cor_y));
    }

    function openInfoModal(item) {
        const {type, type_id, spot_info, grade, city_info, resource_amount, user_info, clan_info} =
            item;
        let name, shortName, explanation;

        if (type === 0 && type_id !== 2) {
            return false;
        }

        if (type === 2) {
            if (city_info.id === city.id) {
                return false;
            }
        }

        if (type === 0) {
            name = lang[user.lang].home.emptyspot;
            explanation = lang[user.lang].home.emptyspotExplanation;
        }

        if (type === 1) {
            explanation = lang[user.lang].home.resexplain;
            switch (type_id) {
                case 1:
                    name = lang[user.lang].home.pasturearea;
                    break;
                case 2:
                    name = lang[user.lang].home.woodland;
                    break;
                case 3:
                    name = lang[user.lang].home.stonequarry;
                    break;
                case 4:
                    name = lang[user.lang].home.ironmine;
                    break;
                case 5:
                    name = lang[user.lang].home.goldmine;
                    break;
                case 10:
                    name = lang[user.lang].home.banditcamp;
                    explanation = lang[user.lang].home.banditExplanation;
                    break;
                case 11:
                    name = lang[user.lang].home.emeraldMine;
                    explanation = lang[user.lang].home.emeraldMineExplanation;
                    break;
            }
            if (spot_info) {
                switch (spot_info.spot_type) {
                    case 1:
                        let bigger = user.lang === "tr" ? "Gelişmiş" : "Improved";
                        name = bigger + " " + name;
                        explanation = lang[user.lang].mapModel.mineInfo;
                        break;
                    case 2:
                        name = user.lang === "tr" ? "Bölge Kalesi" : "Area Castle";
                        explanation = lang[user.lang].mapModel.areaCastleInfo;
                        break;
                    case 3:
                        name = user.lang === "tr" ? "Kıta Kalesi" : "Continent Castle";
                        explanation = lang[user.lang].mapModel.continentCastleInfo;
                        break;
                    case 4:
                        let clan_name = item.clan_info ? item.clan_info.name : "";
                        name =
                            user.lang === "tr"
                                ? `Klan kalesi (${clan_name})`
                                : `Clan Castle (${clan_name})`;
                        explanation = lang[user.lang].mapModel.clanCastleInfo;
                        break;
                }
            }
        }

        if (type === 2) {
            name = user_info.name + " (" + city_info.name + ")";
            shortName = user_info.name + " (" + city_info.name + ")";
            if (clan_info) {
                name = name + clan_info?.name;
            }
            explanation = lang[user.lang].home.villagexplain;
            if (user_info.id === user.id) {
                explanation = lang[user.lang].home.myVillageExplain;
            }
        }

        setSelectedItem({
            ...item,
            name,
            shortName,
            explanation,
        });
        setShowMapModal(true);
    }

    const keyExtractor = item => item.id.toString();
    const renderMapItem = ({item}) => <MapItem item={item} onPress={openInfoModal} />;

    return (
        <View style={styles.container}>
            {showOverview !== -1 ? (
                showOverview === 5 ? (
                    <MapsOverview
                        onSelect={setShowOverview}
                        selectedCoordinates={getLocationOfTheEntity(currentMap[1])}
                    />
                ) : (
                    <MapsOverviewList
                        onBack={() => setShowOverview(5)}
                        onClose={() => setShowOverview(-1)}
                        onSelect={(corX, corY) => {
                            dispatch(authActions.getCurrentMap(corX, corY));
                            setShowOverview(-1);
                        }}
                        selectedLocation={showOverview}
                    />
                )
            ) : (
                <>
                    {!mapsLoading ? (
                        <>
                            <View
                                style={[
                                    globalStyles.flexRowSpaceBetween,
                                    {marginHorizontal: styleConstants.primaryGap * 2},
                                ]}>
                                <AppText2
                                    text={`${currentMap[0]?.cor_x}X / ${currentMap[0]?.cor_y}Y`}
                                    type={"subTitle"}
                                />
                                <AppText2
                                    onPress={() => setShowOverview(5)}
                                    text={lang[user.lang].mapModel.openOverview}
                                    type={"subTitle"}
                                    style={{textDecorationLine: "underline"}}
                                />
                            </View>
                            <ImageBackground
                                resizeMode={"stretch"}
                                source={NewImages.mapIcons.map1}
                                style={styles.mapContainer}>
                                <ScrollView
                                    contentContainerStyle={{
                                        height: "100%",
                                        width: screenWidth(160),
                                    }}
                                    ref={scrollViewRef}
                                    directionalLockEnabled={false}
                                    showsHorizontalScrollIndicator={false}
                                    showsVerticalScrollIndicator={false}
                                    horizontal>
                                    <FlashList
                                        data={currentMap}
                                        keyExtractor={keyExtractor}
                                        renderItem={renderMapItem}
                                        ref={flatListRef}
                                        estimatedItemSize={screenWidth(14)}
                                        contentContainerStyle={{
                                            paddingBottom: 20,
                                        }}
                                        removeClippedSubviews={true}
                                        showsHorizontalScrollIndicator={false}
                                        showsVerticalScrollIndicator={false}
                                        directionalLockEnabled={false}
                                        numColumns={12}
                                    />
                                </ScrollView>
                            </ImageBackground>
                            <View
                                style={{
                                    marginTop: styleConstants.primaryGap,
                                    alignItems: "center",
                                }}>
                                <TouchableOpacity
                                    onPress={() => changeMap(3)}
                                    hitSlop={globalStyles.hitSlop}
                                    style={{position: "absolute", right: 15, top: 25}}>
                                    <Image
                                        source={NewImages.themeIcons[theme].arrowRight}
                                        style={[globalStyles.smallIcon]}
                                    />
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={() => changeMap(1)}
                                    hitSlop={globalStyles.hitSlop}
                                    style={{position: "absolute", left: 15, top: 25}}>
                                    <Image
                                        source={NewImages.themeIcons[theme].arrowRight}
                                        style={[
                                            globalStyles.smallIcon,

                                            {transform: [{rotate: "180deg"}], alignSelf: "center"},
                                        ]}
                                    />
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={() => changeMap(2)}
                                    style={[globalStyles.normalIcon]}>
                                    <Image
                                        source={NewImages.themeIcons[theme].arrowRight}
                                        style={[
                                            globalStyles.smallIcon,
                                            {transform: [{rotate: "270deg"}]},
                                        ]}
                                    />
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={() => changeMap(4)}
                                    style={[globalStyles.normalIcon]}>
                                    <Image
                                        source={NewImages.themeIcons[theme].arrowRight}
                                        style={[
                                            globalStyles.smallIcon,
                                            {
                                                transform: [{rotate: "90deg"}],
                                                marginTop: styleConstants.sizeL,
                                            },
                                        ]}
                                    />
                                </TouchableOpacity>
                            </View>
                            <View
                                style={[
                                    globalStyles.flexRowSpaceEvenly,
                                    {marginTop: screenWidth(15)},
                                ]}>
                                <BGButton2
                                    onPress={() =>
                                        hasMyVillage
                                            ? scrollToMyVillage()
                                            : dispatch(
                                                  authActions.getCurrentMap(city.cor_x, city.cor_y),
                                              )
                                    }
                                    type={"rectangle"}
                                    text={lang[user.lang].mapModel[hasMyVillage ? "align" : "back"]}
                                    style={{width: screenWidth(40)}}
                                    resizeMode={"stretch"}
                                />
                                <BGButton2
                                    onPress={() =>
                                        dispatch(
                                            authActions.getCurrentMap(
                                                currentMap[0]?.cor_x,
                                                currentMap[0]?.cor_y,
                                            ),
                                        )
                                    }
                                    type={"rectangle"}
                                    text={lang[user.lang].mapModel.refresh}
                                    style={{width: screenWidth(40)}}
                                    resizeMode={"stretch"}
                                />
                            </View>
                        </>
                    ) : (
                        <AEALoader style={{marginTop: "40%"}} />
                    )}
                </>
            )}
            <MapModal
                item={selectedItem}
                isVisible={showMapModal}
                onClose={() => {
                    setShowMapModal(false);
                    setSelectedItem(null);
                }}
                onSelect={() => {
                    setShowMapModal(false);
                    setTimeout(() => setShowCombatModal(true), 400);
                }}
            />

            <CombatModal
                mapSpot={selectedItem}
                isVisible={showCombatModal}
                onClose={() => setShowCombatModal(false)}
            />

            <WarsModal />
        </View>
    );
};

export default Map;

const styles = StyleSheet.create({
    container: {
        padding: styleConstants.primaryGap,
    },
    mapContainer: {
        width: screenWidth(95),
        height: screenWidth(Platform.OS === "android" ? (FULL_SH > 730 ? 95 : 100) : 110),
        alignSelf: "center",
        padding: 30,
    },
});
