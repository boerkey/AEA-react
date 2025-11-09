import React, {useEffect, useState} from "react";
import {FlatList, Image, View, StyleSheet, TouchableOpacity} from "react-native";

import {useDispatch, useSelector} from "react-redux";

import {authActions} from "../../../Redux/Actions";
import {lang, NewImages} from "../../../Assets";
import {AEALoader, AppText2, ImageColorfulBackground} from "../../../Components";
import {getThemeColor, renderNumber, showToast} from "../../../Helpers/globalFunctions";
import {styleConstants} from "../../../Helpers/globalConstants";
import {aeaAxios, globalFunctions, globalStyles, screenWidth} from "../../../Helpers";

const Researches = () => {
    const dispatch = useDispatch();
    const user = useSelector(state => state.authReducer.user);
    const city = useSelector(state => state.authReducer.city);
    const researches = useSelector(state => state.authReducer.researches);
    const selectedCity = useSelector(state => state.authReducer.selectedCity);

    useEffect(() => {
        getResearches();
    }, []);

    function getResearches() {
        dispatch(authActions.getDataFromApi("get_researches"));
    }

    function startResearch(item) {
        aeaAxios
            .post("research", {
                userid: user.id,
                research: item,
                lang: user.lang,
                token: user.login_token,
                cityid: city.id,
            })
            .then(res => {
                const {result, message} = res.data;
                if (message) {
                    showToast(message);
                } else {
                    dispatch(authActions.setNewOperations(true));
                    showToast(result);
                    dispatch(authActions.refresh());
                    globalFunctions.playMusic("map");
                }
            })
            .catch(e => console.log(e));
    }

    return (
        <View style={{paddingHorizontal: 26, marginBottom: 10, width: "100%"}}>
            <FlatList
                showsVerticalScrollIndicator={false}
                data={researches[selectedCity]}
                initialNumToRender={4}
                ListEmptyComponent={<AEALoader size={50} style={{marginTop: "40%"}} />}
                renderItem={({item, index}) => (
                    <ResearchItem item={item} LL={user.lang} onPress={() => startResearch(item)} />
                )}
            />
        </View>
    );
};

export default Researches;

const ResearchItem = ({item, LL, onPress}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const city = useSelector(state => state.authReducer.city);
    const [showDetails, setShowDetails] = useState(false);

    function getReqResourcesList() {
        let list = [],
            reqResource = 0,
            icon = "",
            cityHasThisResource = false;
        for (let i = 1; i <= 6; i++) {
            switch (i) {
                case 1:
                    reqResource = item.req_food;
                    cityHasThisResource = city.food > reqResource;
                    icon = NewImages.icons.food;
                    break;
                case 2:
                    reqResource = item.req_wood;
                    cityHasThisResource = city.wood > reqResource;
                    icon = NewImages.icons.wood;
                    break;
                case 3:
                    reqResource = item.req_stone;
                    cityHasThisResource = city.stone > reqResource;
                    icon = NewImages.icons.stone;
                    break;
                case 4:
                    reqResource = item.req_iron;
                    cityHasThisResource = city.iron > reqResource;
                    icon = NewImages.icons.iron;
                    break;
                case 5:
                    reqResource = item.req_gold;
                    cityHasThisResource = city.gold > reqResource;
                    icon = NewImages.icons.gold;
                    break;
                case 6:
                    reqResource = item.req_tech;
                    cityHasThisResource = city.science > reqResource;
                    icon = NewImages.icons.science;
                    break;
            }
            if (reqResource > 0) {
                list.push(
                    <View style={[globalStyles.flexRow, {marginLeft: 10}]} key={i}>
                        <Image source={icon} style={styles.icon} />
                        <AppText2
                            text={reqResource.toFixed(0)}
                            type={"caption2"}
                            color={cityHasThisResource ? "#1F6C39" : "#D34433"}
                            style={{marginLeft: 2}}
                            number={1}
                        />
                    </View>,
                );
            }
        }
        return list;
    }

    function getResearchName() {
        if (item.level > 0) {
            return (
                item[LL + "_name"] +
                ` (${lang[LL].common.level} ${item.level} -> ${item.level + 1})`
            );
        }
        return item[LL + "_name"];
    }

    const isMaxLevel = item.level >= 4 * item.max_level;

    if (city.city_age > 3 && item.id === 11) {
        return;
    }

    function getResearchImage() {
        let image = NewImages.researches[item.image_id ? item.image_id : item.id];
        if (item.id === 11) {
            switch (city.city_age) {
                case 1:
                    image = NewImages.researches[11];
                    break;
                case 2:
                    image = NewImages.researches[111];
                    break;
                case 3:
                    image = NewImages.researches[1111];
                    break;
            }
        }
        return image;
    }

    return (
        <View
            style={[
                styles.researchItemContainer,
                {
                    backgroundColor: getThemeColor("mainBackground", theme),
                    borderColor: getThemeColor("primary", theme),
                    height: showDetails ? 145 : 108,
                },
            ]}>
            <View style={[globalStyles.flexRowOnly, {marginLeft: 10}]}>
                <ImageColorfulBackground source={getResearchImage()} size={50} />
                <View style={{marginLeft: 8, width: screenWidth(56)}}>
                    <View style={globalStyles.flexRowSpaceBetween}>
                        <AppText2
                            text={getResearchName()}
                            type={"subTitle"}
                            color={getThemeColor("primary", theme)}
                        />
                        <TouchableOpacity
                            onPress={() => setShowDetails(!showDetails)}
                            hitSlop={globalStyles.hitSlop}>
                            <Image
                                source={NewImages.themeIcons[theme].listArrowDown}
                                style={{
                                    width: 15,
                                    height: 15,
                                    transform: [{rotate: showDetails ? "180deg" : "0deg"}],
                                }}
                            />
                        </TouchableOpacity>
                    </View>
                    <View style={[globalStyles.flexRowOnly, {marginVertical: 5}]}>
                        <View style={globalStyles.flexRow}>
                            <Image
                                source={
                                    item.type === 3
                                        ? NewImages.icons.sword
                                        : NewImages.icons.productionPage
                                }
                                style={globalStyles.tinyIcon}
                            />
                            <AppText2
                                text={
                                    item.type === 1
                                        ? "+%" + renderNumber(item.bonus, 2) + " bonus"
                                        : "+" + renderNumber(item.bonus, 2) + " bonus"
                                }
                                type={"textContent3"}
                                style={{marginLeft: 5}}
                            />
                        </View>
                        <View style={[globalStyles.flexRow, {marginLeft: styleConstants.sizeM}]}>
                            <Image source={NewImages.icons.time} style={globalStyles.tinyIcon} />
                            <AppText2
                                text={`${item.duration} ${lang[LL].common.min}`}
                                type={"textContent3"}
                                style={{marginLeft: 5}}
                            />
                        </View>
                    </View>
                    {showDetails && (
                        <AppText2 text={item[LL + "_description"]} type={"textContent3"} />
                    )}
                </View>
            </View>
            <TouchableOpacity
                disabled={isMaxLevel}
                onPress={() => onPress(item.id)}
                style={[
                    styles.button,
                    {
                        backgroundColor: getThemeColor("primary", theme),
                        opacity: isMaxLevel ? 0.5 : 1,
                    },
                ]}>
                <AppText2
                    type={"button"}
                    text={isMaxLevel ? "MAX" : lang[LL].common.start.toUpperCase()}
                    color={getThemeColor("textColorButton", theme)}
                />
                <View style={[globalStyles.flexRow, {marginLeft: 2}]}>
                    {!isMaxLevel && getReqResourcesList()}
                </View>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    researchItemContainer: {
        marginBottom: styleConstants.primaryGap,
        paddingTop: styleConstants.primaryGap,
        borderRadius: styleConstants.borderRadiusXLarge,
        borderWidth: 1,
    },
    button: {
        width: "80%",
        height: 36,
        position: "absolute",
        bottom: 0,
        right: 0,
        borderBottomRightRadius: styleConstants.borderRadiusLarge,
        borderTopLeftRadius: styleConstants.borderRadiusXLarge,
        alignItems: "center",
        flexDirection: "row",
        paddingHorizontal: styleConstants.primaryGap,
    },
    icon: {
        width: 15,
        height: 15,
    },
});
