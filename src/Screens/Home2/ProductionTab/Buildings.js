import React, {useEffect, useState} from "react";
import {FlatList, View, StyleSheet, Image, TouchableOpacity} from "react-native";

import {useDispatch, useSelector} from "react-redux";

import {authActions} from "../../../Redux/Actions";
import {
    aeaAxios,
    globalFunctions,
    globalStyles,
    lang,
    screenWidth,
    styleConstants,
} from "../../../Helpers";
import {AEALoader, AppText2, ImageColorfulBackground} from "../../../Components";
import {getThemeColor, renderNumber, showToast} from "../../../Helpers/globalFunctions";
import {NewImages} from "../../../Assets";

const Buildings = () => {
    const dispatch = useDispatch();
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);
    const selectedCity = useSelector(state => state.authReducer.selectedCity);
    const buildings = useSelector(state => state.authReducer.buildings)[selectedCity];

    const [filterType, setFilterType] = useState(0);

    useEffect(() => {
        getBuildings();
    }, []);

    function getBuildings() {
        dispatch(authActions.getDataFromApi("get_buildings"));
    }

    function sortBuildings() {
        if (!buildings) {
            return [];
        }
        switch (filterType) {
            case 0:
                return buildings;
            case 1:
                return buildings.filter(item => item.type === 1);
            case 2:
                return buildings.filter(item => item.type === 3);
            case 3:
                return buildings.filter(item => item.type === 2 || item.type === 4);
        }
    }

    function getFilterTexts() {
        let text = "",
            texts = [];
        for (let i = 0; i <= 3; i++) {
            switch (i) {
                case 0:
                    text = lang[user.lang].home.all;
                    break;
                case 1:
                    text = lang[user.lang].home.production;
                    break;
                case 2:
                    text = lang[user.lang].home.administrative;
                    break;
                case 3:
                    text = lang[user.lang].home.army;
                    break;
            }
            texts.push(
                <AppText2
                    key={i}
                    onPress={() => setFilterType(i)}
                    text={text}
                    type={"subTitle"}
                    color={i === filterType && getThemeColor("primary", theme)}
                    divideAndCutLength={10}
                />,
            );
        }
        return texts;
    }

    function build(item) {
        aeaAxios
            .post("build", {
                token: user.login_token,
                details: item,
                cityid: item.city_id,
                buildingid: item.id,
                userid: item.user_id,
                lang: user.lang,
            })
            .then(res => {
                const {result, message} = res.data;
                showToast(result ? result : message);
                if (result) {
                    globalFunctions.playMusic("pickaxe");
                    dispatch(authActions.refresh());
                    dispatch(authActions.setNewOperations(true));
                }
            })
            .catch(e => console.log(e));
    }

    return (
        <View
            style={{
                paddingHorizontal: styleConstants.sizeL,
                paddingVertical: styleConstants.sizeM,
            }}>
            <View style={globalStyles.flexRowSpaceBetween}>{getFilterTexts()}</View>
            <FlatList
                showsVerticalScrollIndicator={false}
                numColumns={1}
                initialNumToRender={5}
                style={{marginTop: styleConstants.primaryGap, height: "95%"}}
                ListEmptyComponent={<AEALoader size={50} style={{marginTop: "40%"}} />}
                data={sortBuildings()}
                renderItem={({item, index}) => (
                    <BuildingItem
                        index={index}
                        item={item}
                        LL={user.lang}
                        onPress={() => build(item)}
                    />
                )}
            />
        </View>
    );
};

export default Buildings;

const BuildingItem = ({item, LL, onPress}) => {
    const user = useSelector(state => state.authReducer.user);
    const city = useSelector(state => state.authReducer.city);
    const theme = useSelector(state => state.uiReducer.theme);
    const [showDetails, setShowDetails] = useState(false);

    function getBuildingName() {
        if (item.level > 0) {
            return (
                item[LL + "_name"] +
                ` (${lang[LL].common.level} ${item.level} -> ${item.level + 1})`
            );
        }
        return item[LL + "_name"];
    }

    function renderProduction() {
        if (item.type === 1) {
            return (
                <View style={globalStyles.flexRow}>
                    <Image source={NewImages.icons.productionPage} style={globalStyles.tinyIcon} />
                    <AppText2
                        text={renderNumber((item?.production ?? 0) * 60, 2) + "/h"}
                        type={"textContent3"}
                        style={{marginLeft: 5}}
                    />
                </View>
            );
        }
        if (item.type === 3 && item.production) {
            return (
                <View style={globalStyles.flexRow}>
                    <Image source={NewImages.icons.productionPage} style={globalStyles.tinyIcon} />
                    <AppText2
                        text={"+" + renderNumber(item.production, 2)}
                        type={"textContent3"}
                        style={{marginLeft: 5}}
                    />
                </View>
            );
        }
    }

    function getReqResourcesList() {
        let list = [],
            reqResource = 0,
            icon = "",
            cityHasThisResource = false;
        for (let i = 1; i <= 7; i++) {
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
                case 7:
                    reqResource = item.req_emerald;
                    cityHasThisResource = user.emerald > reqResource;
                    icon = NewImages.icons.emerald;
                    break;
            }
            if (reqResource > 0) {
                list.push(
                    <View style={[globalStyles.flexRow, {marginLeft: 10}]} key={i}>
                        <Image source={icon} style={globalStyles.tinyIcon} />
                        <AppText2
                            text={renderNumber(reqResource, 0)}
                            type={"caption2"}
                            color={cityHasThisResource ? "#1F6C39" : "#D34433"}
                            style={{marginLeft: 2}}
                        />
                    </View>,
                );
            }
        }
        return list;
    }

    return (
        <View
            style={[
                styles.buildingItemContainer,
                {
                    backgroundColor: getThemeColor("mainBackground", theme),
                    borderColor: getThemeColor("primary", theme),
                    minHeight: showDetails ? 108 + item[LL + "_description"].length / 1.75 : 108,
                },
            ]}>
            <View style={[globalStyles.flexRowOnly, {marginLeft: 10}]}>
                <ImageColorfulBackground
                    source={NewImages.buildings[item.image_id ? item.image_id : item.id]}
                    size={65}
                />
                <View style={{marginLeft: 8, width: screenWidth(52)}}>
                    <View style={globalStyles.flexRowSpaceBetween}>
                        <AppText2
                            text={getBuildingName()}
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
                        {renderProduction()}
                        <View style={[globalStyles.flexRow, {marginLeft: styleConstants.sizeM}]}>
                            <Image source={NewImages.icons.time} style={globalStyles.tinyIcon} />
                            <AppText2
                                text={`${item.build_time} ${lang[LL].common.min}`}
                                type={"textContent3"}
                                style={{marginLeft: 5}}
                            />
                        </View>
                    </View>
                    {showDetails && (
                        <AppText2
                            text={item[LL + "_description"]}
                            type={"textContent3"}
                            style={{marginTop: 5}}
                        />
                    )}
                </View>
            </View>
            <TouchableOpacity
                onPress={onPress}
                style={[
                    styles.button,
                    {
                        backgroundColor: getThemeColor("primary", theme),
                    },
                ]}>
                <AppText2
                    type={"button"}
                    text={lang[LL].home.build.toUpperCase()}
                    color={getThemeColor("textColorButton", theme)}
                />
                <View style={[globalStyles.flexRow, {marginLeft: 2}]}>{getReqResourcesList()}</View>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    buildingItemContainer: {
        marginBottom: styleConstants.primaryGap,
        paddingTop: styleConstants.primaryGap,
        borderRadius: styleConstants.borderRadiusXLarge,
        borderWidth: 1,
        width: "100%",
    },
    button: {
        width: "77%",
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
});
