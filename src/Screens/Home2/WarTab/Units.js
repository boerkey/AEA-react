import React, {useState} from "react";
import {FlatList, Image, StyleSheet, TouchableOpacity, View} from "react-native";

import {useDispatch, useSelector} from "react-redux";

import {AEALoader, AppText2, ImageColorfulBackground, Prompt2} from "../../../Components";
import {getThemeColor, renderNumber, showToast} from "../../../Helpers/globalFunctions";
import {aeaAxios, globalStyles, screenWidth, styleConstants} from "../../../Helpers";
import {lang, NewImages} from "../../../Assets";
import {Images} from "../../../Images";
import {authActions} from "../../../Redux/Actions";

const Units = () => {
    const dispatch = useDispatch();
    const details = useSelector(state => state.authReducer.details);
    const user = useSelector(state => state.authReducer.user);
    const selectedCity = useSelector(state => state.authReducer.selectedCity);
    const theme = useSelector(state => state.uiReducer.theme);

    const [sortType, setSortType] = useState(0);
    const [selectedUnitId, setSelectedUnitId] = useState(0);
    const [loading, setLoading] = useState(false);

    const city = user.cities[selectedCity];

    function sortUnits(data, unitSortType) {
        switch (unitSortType) {
            case 0:
                return data;
            case 1:
                return data.filter(item => item.req_age === 1);
            case 2:
                return data.filter(item => item.req_age === 2);
            case 3:
                return data.filter(item => item.req_age === 3);
            case 4:
                return data.filter(item => item.req_age === 4);
        }
    }

    function getUnitAmount(item, units) {
        const hasUnit = units.find(unit => unit.unit_id === item.id);
        return hasUnit ? hasUnit.amount : 0;
    }

    function train(amount, unitId) {
        if (amount > 0) {
            const unit = details[selectedCity].units.find(unit => unit.id === unitId);
            setLoading(true);

            aeaAxios
                .post("train", {
                    userid: user.id,
                    lang: user.lang,
                    unitid: unitId,
                    cityid: city.id,
                    unit,
                    amount,
                })
                .then(res => {
                    let data = res.data;
                    if (data.message) {
                        showToast(data.message);
                    } else {
                        showToast(data.result);
                        dispatch(authActions.setNewOperations(true));
                        dispatch(authActions.refresh());
                    }
                })
                .catch(e => console.log(e))
                .finally(() => setLoading(false));
        }
    }

    return (
        <View style={{alignItems: "center"}}>
            <View
                style={[
                    globalStyles.flexRowSpaceBetween,
                    {paddingHorizontal: 26, marginBottom: 10, width: "100%"},
                ]}>
                <AppText2
                    text={lang[user.lang].home.all}
                    onPress={() => setSortType(0)}
                    color={getThemeColor(sortType === 0 ? "primary" : "lineColor", theme)}
                    type={"subTitle"}
                />
                <AppText2
                    text={"I - " + lang[user.lang].home.age}
                    onPress={() => setSortType(1)}
                    color={getThemeColor(sortType === 1 ? "primary" : "lineColor", theme)}
                    type={"subTitle"}
                />
                <AppText2
                    text={"II - " + lang[user.lang].home.age}
                    onPress={() => setSortType(2)}
                    color={getThemeColor(sortType === 2 ? "primary" : "lineColor", theme)}
                    type={"subTitle"}
                />
                <AppText2
                    text={"III - " + lang[user.lang].home.age}
                    onPress={() => setSortType(3)}
                    color={getThemeColor(sortType === 3 ? "primary" : "lineColor", theme)}
                    type={"subTitle"}
                />
                <AppText2
                    text={"IV - " + lang[user.lang].home.age}
                    onPress={() => setSortType(4)}
                    color={getThemeColor(sortType === 4 ? "primary" : "lineColor", theme)}
                    type={"subTitle"}
                />
            </View>
            {loading ? (
                <AEALoader size={60} style={{marginTop: "35%"}} />
            ) : (
                <FlatList
                    numColumns={1}
                    initialNumToRender={5}
                    style={{width: "100%", paddingHorizontal: 25, marginBottom: 20}}
                    data={sortUnits(details[selectedCity].units, sortType)}
                    renderItem={({item, index}) => (
                        <UnitItem
                            item={item}
                            index={index}
                            LL={user.lang}
                            unitAmount={getUnitAmount(item, details[selectedCity].my_armies)}
                            city={city}
                            onPress={unitId => setSelectedUnitId(unitId)}
                        />
                    )}
                />
            )}

            <Prompt2
                keyboardType="numeric"
                onPress={amount => train(amount, selectedUnitId)}
                title={lang[user.lang].home.amounttotrain}
                placeholder={`${lang[user.lang].home.soldier}: ${
                    details[selectedCity].populations.soldier
                }`}
                buttonText={lang[user.lang].home.train}
                maxLength={4}
                visible={selectedUnitId > 0}
                onClose={() => setSelectedUnitId(0)}
            />
        </View>
    );
};

export default Units;

const UnitItem = ({item, index, onPress, LL, unitAmount, city}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const [showDetails, setShowDetails] = useState(false);

    function getReqResourcesList() {
        let list = [],
            reqResource = 0,
            icon = "",
            cityHasThisResource = false;
        for (let i = 1; i <= 5; i++) {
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
            }
            if (reqResource > 0) {
                list.push(
                    <View style={[globalStyles.flexRow, {marginLeft: 10}]} key={i}>
                        <Image source={icon} style={styles.icon} />
                        <AppText2
                            text={reqResource.toFixed(0)}
                            type={"caption2"}
                            color={cityHasThisResource ? "#1F6C39" : "#D34433"}
                            style={{marginLeft: 3}}
                            number={1}
                        />
                    </View>,
                );
            }
        }
        return list;
    }

    return (
        <View
            style={{
                backgroundColor: getThemeColor("mainBackground", theme),
                marginBottom: styleConstants.primaryGap,
                minHeight: 98,
                borderRadius: styleConstants.borderRadiusXLarge,
                borderWidth: 1,
                borderColor: getThemeColor("primary", theme),
                justifyContent: "center",
                paddingTop: showDetails ? 20 : 0,
            }}>
            <View style={[globalStyles.flexRowOnly, {marginLeft: 10}]}>
                <ImageColorfulBackground
                    source={NewImages.units[item.image_id ? item.image_id : item.id]}
                    size={65}
                />
                <View style={{marginLeft: 8, width: screenWidth(52)}}>
                    <View style={globalStyles.flexRowSpaceBetween}>
                        <AppText2
                            text={`${item[LL + "_name"]} ${
                                unitAmount > 0 ? "(" + unitAmount + ")" : ""
                            }`}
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
                    {showDetails && (
                        <View style={[globalStyles.flexRow, {height: 90, paddingBottom: 15}]}>
                            <View style={{width: "45%"}}>
                                <AppText2
                                    text={`${lang[LL].home.atkpower}: ${item.atk_power}`}
                                    type={"caption1"}
                                    color={getThemeColor("textColor", theme)}
                                />
                                <AppText2
                                    text={`${lang[LL].home.atktype}: ${
                                        lang[LL].common.attackTypes[item.atk_type]
                                    }`}
                                    type={"caption1"}
                                    color={getThemeColor("textColor", theme)}
                                />
                                <AppText2
                                    text={`${lang[LL].home.defpower}: ${item.def_power}`}
                                    type={"caption1"}
                                    color={getThemeColor("textColor", theme)}
                                />
                                <AppText2
                                    text={`${lang[LL].home.endurance}: ${item.health}`}
                                    type={"caption1"}
                                    color={getThemeColor("textColor", theme)}
                                />
                                <AppText2
                                    text={`${lang[LL].home.movespeed}: ${item.speed}`}
                                    type={"caption1"}
                                    color={getThemeColor("textColor", theme)}
                                />
                                <AppText2
                                    text={`${lang[LL].ranks.point}: ${renderNumber(item.value, 1)}`}
                                    type={"caption1"}
                                    color={getThemeColor("textColor", theme)}
                                />
                            </View>
                            <View style={{width: "45%"}}>
                                <AppText2
                                    text={`${lang[LL].home.normaldef}: ${item.nor_def}`}
                                    type={"caption1"}
                                    color={getThemeColor("textColor", theme)}
                                />
                                <AppText2
                                    text={`${lang[LL].home.pierdef}: ${item.pier_def}`}
                                    type={"caption1"}
                                    color={getThemeColor("textColor", theme)}
                                />
                                <AppText2
                                    text={`${lang[LL].home.capacity}: ${item.capacity}`}
                                    type={"caption1"}
                                    color={getThemeColor("textColor", theme)}
                                />
                                <AppText2
                                    text={`${lang[LL].home.reqage}: ${item.req_age}`}
                                    type={"caption1"}
                                    color={getThemeColor("textColor", theme)}
                                />
                                <AppText2
                                    text={`${lang[LL].common.time}: ${item.production_time} ${lang[LL].home.min}`}
                                    type={"caption1"}
                                    color={getThemeColor("textColor", theme)}
                                />
                                <AppText2
                                    text={`${lang[LL].home.reqSoldier}: ${item.req_worker}`}
                                    type={"caption1"}
                                    color={getThemeColor("textColor", theme)}
                                />
                            </View>
                        </View>
                    )}
                    <View
                        style={[
                            globalStyles.flexRowSpaceBetween,
                            {marginTop: 4, width: screenWidth(45)},
                        ]}>
                        <View style={globalStyles.flexRow}>
                            <Image source={NewImages.icons.sword} style={{width: 18, height: 18}} />
                            <AppText2
                                text={`${item.atk_power.toFixed(1)}`}
                                type={"textContent3"}
                                style={{marginLeft: 8}}
                            />
                        </View>
                        <View style={globalStyles.flexRow}>
                            <Image
                                source={NewImages.themeIcons[theme].shield}
                                style={{width: 18, height: 18}}
                            />
                            <AppText2
                                text={`${item.def_power.toFixed(1)}`}
                                type={"textContent3"}
                                style={{marginLeft: 8}}
                            />
                        </View>
                        <View style={globalStyles.flexRow}>
                            <Image source={NewImages.icons.heart} style={{width: 18, height: 18}} />
                            <AppText2
                                text={`${item.health}`}
                                type={"textContent3"}
                                style={{marginLeft: 8}}
                            />
                        </View>
                    </View>
                </View>
            </View>
            <TouchableOpacity
                onPress={() => onPress(item.id)}
                style={[
                    styles.button,
                    {
                        backgroundColor: getThemeColor("primary", theme),
                        opacity: item.req_age > city.city_age ? 0.5 : 1,
                    },
                ]}>
                <AppText2
                    type={"button"}
                    text={lang[LL].home.train.toUpperCase()}
                    color={getThemeColor("textColorButton", theme)}
                />
                <View style={[globalStyles.flexRow, {marginLeft: 2}]}>{getReqResourcesList()}</View>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    button: {
        width: "75%",
        height: 32,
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
