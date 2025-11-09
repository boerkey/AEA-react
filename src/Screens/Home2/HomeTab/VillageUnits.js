import React, {useState} from "react";
import {FlatList, RefreshControl, ScrollView, View} from "react-native";

import {useDispatch, useSelector} from "react-redux";

import {authActions} from "../../../Redux/Actions";
import {getThemeColor, renderNumbers, showToast} from "../../../Helpers/globalFunctions";
import {aeaAxios, globalStyles, styleConstants} from "../../../Helpers";
import {
    AppText2,
    Divider,
    ImageColorfulBackground,
    Prompt2,
    TooltipDropdown,
} from "../../../Components";
import {lang, NewImages} from "../../../Assets";
import * as commonActions from "../../../Redux/Actions/commonActions";

const VillageUnits = () => {
    const dispatch = useDispatch();
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);
    const cityDetails = useSelector(state => state.authReducer.cityDetails);
    const city = useSelector(state => state.authReducer.city);
    const homePageRefreshing = useSelector(state => state.authReducer.homePageRefreshing);

    const [showUnitDisband, setShowUnitDisband] = useState(false);
    const [selectedUnit, setSelectedUnit] = useState({});

    const [showUnitToCallBack, setShowUnitToCallBack] = useState(false);

    function disbandUnit(amount) {
        if (amount < 1 || isNaN(amount)) {
            return false;
        }

        aeaAxios
            .post("remove_unit", {
                id: selectedUnit.id,
                city_id: city.id,
                user_id: user.id,
                token: user.login_token,
                lang: user.lang,
                amount,
            })
            .then(res => {
                const {message, result} = res.data;

                if (result) {
                    showToast(result);
                    dispatch(authActions.refresh());
                } else {
                    showToast(message);
                }
            });
    }

    function callUnitsBack(id, amount) {
        aeaAxios
            .post("call_units_back", {
                token: user.login_token,
                id,
                amount,
                user_id: user.id,
            })
            .then(res => {
                dispatch(authActions.refresh());
            });
    }

    function callUnitsBackFromCityDeployment(id, amount) {
        aeaAxios
            .post("call_units_back_from_deployment", {
                token: user.login_token,
                amount,
                id,
                user_id: user.id,
                city_id: city.id,
            })
            .then(res => {
                dispatch(authActions.refresh());
            });
    }

    return (
        <>
            <ScrollView
                style={{paddingHorizontal: styleConstants.sizeL}}
                refreshControl={
                    <RefreshControl
                        refreshing={homePageRefreshing}
                        onRefresh={() => dispatch(authActions.refresh())}
                        tintColor={getThemeColor("white", theme)}
                        colors={[getThemeColor("white", theme)]}
                    />
                }>
                {/* MY UNITS */}
                <FlatList
                    numColumns={2}
                    scrollEnabled={false}
                    data={cityDetails.my_armies}
                    renderItem={({item, index}) => (
                        <VillageUnit
                            item={item}
                            LL={user.lang}
                            type={TYPES.MY_ARMIES}
                            onDisband={item => {
                                setSelectedUnit(item);
                                setShowUnitDisband(true);
                            }}
                        />
                    )}
                    ItemSeparatorComponent={() => (
                        <View style={{marginTop: styleConstants.sizeM}} />
                    )}
                />
                {cityDetails.deployed_units.length > 0 && <Divider />}
                {/* DEPLOYED UNITS */}
                <FlatList
                    scrollEnabled={false}
                    data={cityDetails.deployed_units}
                    renderItem={({item, index}) => (
                        <VillageUnit
                            item={item}
                            LL={user.lang}
                            type={TYPES.DEPLOYED_UNITS_IN_OTHER_CITY}
                            onCallBack={() => {
                                setSelectedUnit({
                                    ...item.info,
                                    DEPLOY_TYPE: TYPES.DEPLOYED_UNITS_IN_OTHER_CITY,
                                });
                                setShowUnitToCallBack(true);
                            }}
                            onCallAllUnitsBack={() => {
                                dispatch(commonActions.callAllUnitsBackFromCityDeployment(city.id));
                            }}
                        />
                    )}
                    ItemSeparatorComponent={() => (
                        <View style={{marginTop: styleConstants.sizeM}} />
                    )}
                />

                {cityDetails.spot_units.length > 0 && <Divider />}
                {/* SPOT UNITS */}
                <FlatList
                    scrollEnabled={false}
                    data={cityDetails.spot_units}
                    renderItem={({item, index}) => (
                        <VillageUnit
                            item={item}
                            LL={user.lang}
                            type={TYPES.SPOT_UNITS}
                            onCallBack={() => {
                                setSelectedUnit({
                                    ...item,
                                    DEPLOY_TYPE: TYPES.SPOT_UNITS,
                                });
                                setShowUnitToCallBack(true);
                            }}
                            onCallAllUnitsBack={() => {
                                dispatch(commonActions.callAllUnitsBackFromSpot(city.id));
                            }}
                        />
                    )}
                    ItemSeparatorComponent={() => (
                        <View style={{marginTop: styleConstants.sizeM}} />
                    )}
                />

                {cityDetails.deployed_units_in_my_city.length > 0 && <Divider />}
                {/* DEPLOYED UNITS IN MY CITY */}
                <FlatList
                    scrollEnabled={false}
                    data={cityDetails.deployed_units_in_my_city}
                    renderItem={({item, index}) => (
                        <VillageUnit
                            item={item}
                            LL={user.lang}
                            type={TYPES.DEPLOYED_UNITS_IN_MY_CITY}
                        />
                    )}
                    ItemSeparatorComponent={() => (
                        <View style={{marginTop: styleConstants.sizeM}} />
                    )}
                />
                <Prompt2
                    title={
                        selectedUnit?.[user.lang + "_name"] +
                        " ---> " +
                        lang[user.lang].home.villager
                    }
                    value={selectedUnit?.amount ?? ""}
                    visible={showUnitDisband}
                    onClose={() => setShowUnitDisband(false)}
                    onPress={amount => disbandUnit(amount)}
                    placeholder={lang[user.lang].home.unitToRemove}
                    buttonText={lang[user.lang].common.disband}
                    keyboardType={"numeric"}
                    maxLength={4}
                />
                <Prompt2
                    title={selectedUnit?.[user.lang + "_name"] + " ---> " + city.name}
                    value={selectedUnit?.amount ?? ""}
                    visible={showUnitToCallBack}
                    onClose={() => setShowUnitToCallBack(false)}
                    onPress={amount => {
                        if (selectedUnit?.DEPLOY_TYPE === TYPES.DEPLOYED_UNITS_IN_OTHER_CITY) {
                            return callUnitsBackFromCityDeployment(selectedUnit.id, amount);
                        }
                        callUnitsBack(selectedUnit.id, amount);
                    }}
                    placeholder={lang[user.lang].home.unitToRemove}
                    buttonText={lang[user.lang].cityComponent.callBack}
                    keyboardType={"numeric"}
                    maxLength={4}
                />
            </ScrollView>
            <AppText2
                style={{alignSelf: "flex-end", marginRight: styleConstants.sizeM}}
                text={`${lang[user.lang].home.unitSendLimit}: ${
                    cityDetails.city_details.unit_send_limit
                }, ${lang[user.lang].home.maxCombatLimit}: ${
                    cityDetails.city_details.combat_limit
                }`}
                type={"textContent3"}
                color={getThemeColor("textColor", theme)}
            />
        </>
    );
};

export default VillageUnits;

const VillageUnit = ({item, LL, type, onDisband, onCallBack, onCallAllUnitsBack}) => {
    const finalItem = type === TYPES.DEPLOYED_UNITS_IN_OTHER_CITY ? item.info : item;
    const name = finalItem[LL + "_name"] ?? finalItem.name;
    const amount = finalItem.amount;
    const imageId = finalItem.type_id
        ? finalItem.type_id
        : finalItem.image_id
        ? finalItem.image_id
        : finalItem.unit_id;
    const image = NewImages.units[imageId];

    function getSubExtraText() {
        if (type === TYPES.DEPLOYED_UNITS_IN_OTHER_CITY) {
            return item.city_info?.name;
        } else if (type === TYPES.SPOT_UNITS) {
            return `\n(${item.cor_x}x ${item.cor_y}y ${item.cor_z}z)`;
        }
        return "";
    }

    function getLocationText() {
        switch (type) {
            case TYPES.MY_ARMIES:
                return lang[LL].home.inTheVillage;
            case TYPES.DEPLOYED_UNITS_IN_OTHER_CITY:
                return lang[LL].home.deployedInVillage;
            case TYPES.SPOT_UNITS:
                return lang[LL].home.deployedInSpot;
            case TYPES.DEPLOYED_UNITS_IN_MY_CITY:
                return lang[LL].home.friendlyUnit;
        }
    }

    function getColor() {
        switch (type) {
            case TYPES.DEPLOYED_UNITS_IN_OTHER_CITY:
                return "green";
            case TYPES.SPOT_UNITS:
                return "red";
            case TYPES.DEPLOYED_UNITS_IN_MY_CITY:
                return "green";
        }
    }

    function getDropdownOptions() {
        if (type === TYPES.DEPLOYED_UNITS_IN_MY_CITY) {
            return [];
        }
        if (type === TYPES.MY_ARMIES) {
            return [
                {
                    leftIcon: NewImages.icons.disband,
                    name: lang[LL].common.disband,
                    id: 1,
                },
            ];
        }
        return [
            {
                leftIcon: NewImages.icons.left,
                name: lang[LL].home.callUnitBack,
                id: 2,
            },
            {
                leftIcon: NewImages.icons.left,
                name: lang[LL].home.callAllBack,
                id: 3,
            },
        ];
    }

    return (
        <View style={[globalStyles.flexRowOnly, {width: "50%"}]}>
            <ImageColorfulBackground backgroundColor={getColor()} size={44} source={image} />
            <View style={{marginLeft: styleConstants.sizeM}}>
                <TooltipDropdown
                    selectedIndex={-1}
                    onSelect={(i, item) => {
                        if (item.id === 1) {
                            onDisband(finalItem);
                        }
                        if (item.id === 2) {
                            onCallBack();
                        }
                        if (item.id === 3) {
                            onCallAllUnitsBack();
                        }
                    }}
                    options={getDropdownOptions()}
                    dropdownWidth={"45%"}
                    childContentSpacing={-13}
                    paddingHorizontal={0}>
                    <View style={[globalStyles.flexRowOnly, {width: "99%", flexWrap: "wrap"}]}>
                        <AppText2
                            text={`${name}`}
                            type={"body"}
                            divideAndCutLength={12}
                            style={{flexShrink: 1}}
                        />
                        <AppText2 text={`(${renderNumbers(amount, true, 1)})`} type={"body"} />
                    </View>
                </TooltipDropdown>
                <AppText2
                    text={getLocationText() + " " + getSubExtraText()}
                    type={"textContent3"}
                />
            </View>
        </View>
    );
};

const TYPES = {
    MY_ARMIES: 1,
    DEPLOYED_UNITS_IN_OTHER_CITY: 2,
    SPOT_UNITS: 3,
    DEPLOYED_UNITS_IN_MY_CITY: 4,
};
