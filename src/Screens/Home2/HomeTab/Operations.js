import React, {useEffect, useRef, useState} from "react";
import {FlatList, Image, RefreshControl, ScrollView, TouchableOpacity, View} from "react-native";

import {useDispatch, useSelector} from "react-redux";

import {AEAAlert2, AppText2, Divider, Prompt2} from "../../../Components";
import {aeaAxios, globalStyles, styleConstants} from "../../../Helpers";
import {lang, NewImages} from "../../../Assets";
import {getThemeColor, showToast} from "../../../Helpers/globalFunctions";
import {authActions} from "../../../Redux/Actions";
import {getOperations, UPGRADE_TYPES} from "./logic";
import * as Apis from "../../../Apis";
import * as commonActions from "../../../Redux/Actions/commonActions";
import {cancelUnitTraining} from "../../../Redux/Actions/commonActions";

const Operations = () => {
    const dispatch = useDispatch();
    const theme = useSelector(state => state.uiReducer.theme);
    const gameValues = useSelector(state => state.commonReducer.gameValues);
    const user = useSelector(state => state.authReducer.user);
    const city = useSelector(state => state.authReducer.city);
    const cityDetails = useSelector(state => state.authReducer.cityDetails);
    const homePageRefreshing = useSelector(state => state.authReducer.homePageRefreshing);

    const [showQuickening, setShowQuickening] = useState(false);
    const [quickeningDetails, setQuickeningDetails] = useState({});
    const [showCancelUnitTraining, setShowCancelUnitTraining] = useState(false);
    const selectedUnit = useRef("");

    useEffect(() => {
        dispatch(authActions.setNewOperations(false));
    }, []);

    function getPatients() {
        let patientsList = [];
        cityDetails.patients.forEach(patient => {
            patientsList.push({
                ...patient,
                type: 4,
            });
        });
        return patientsList;
    }

    function getEmeraldQuickeningDetails(item) {
        let dbPriceKey = "finish_building_price_per_minute",
            messageKey = "buildingFinish";
        let minOrAmount =
            item.type === UPGRADE_TYPES.UNIT_TRAINING || item.type === UPGRADE_TYPES.PATIENCE
                ? item.amount
                : item.duration;
        switch (item.type) {
            case UPGRADE_TYPES.RESEARCH:
                dbPriceKey = "research_finish_price";
                messageKey = "researchFinish";
                break;
            case UPGRADE_TYPES.UNIT_TRAINING:
                dbPriceKey = "unit_finish_price";
                messageKey = "unitFinish";
                break;
            case UPGRADE_TYPES.PATIENCE:
                dbPriceKey = "patient_heal_price";
                messageKey = "patientFinish";
                break;
        }
        const emeraldCost = gameValues[dbPriceKey] * minOrAmount;
        return {
            emeraldCost,
            message: lang[user.lang].cityComponent[messageKey] + emeraldCost,
            type: item.type,
            id: item.id,
        };
    }

    function quickenStuff() {
        switch (quickeningDetails?.type) {
            case UPGRADE_TYPES.BUILDING:
                return finishBuildingUpgrade(quickeningDetails?.id, quickeningDetails?.emeraldCost);
            case UPGRADE_TYPES.UNIT_TRAINING:
                return finishUnitTraining(quickeningDetails?.id);
            case UPGRADE_TYPES.RESEARCH:
                return finishResearch(quickeningDetails?.id);
            case UPGRADE_TYPES.PATIENCE:
                return healPatientsWithEmerald(quickeningDetails?.id);
        }
        setQuickeningDetails(false);
    }

    function finishUnitTraining(id) {
        dispatch(commonActions.finishUnitTraining(id));
    }

    function finishResearch(id) {
        dispatch(commonActions.finishResearch(id));
    }

    function finishBuildingUpgrade(id, emeraldCost) {
        aeaAxios
            .post("finish_building_upgrade", {
                user_id: user.id,
                upgrade_id: id,
                emerald_cost: emeraldCost,
            })
            .then(res => {
                const {result, message} = res.data;
                if (result) {
                    showToast(result);
                    dispatch(authActions.refresh());
                } else {
                    showToast(message);
                }
            });
    }

    function healPatientsWithEmerald(id) {
        Apis.healPatientWithEmerald(user, id).then(res => {
            const data = res.data;
            if (data.message) {
                return showToast(data.message);
            }
            showToast(data.result);
            dispatch(authActions.refresh());
        });
    }

    const cityAttacks = cityDetails.attacks;
    const cityActions = cityDetails.actions;
    const unitTrainings = getOperations(city.upgactions, UPGRADE_TYPES.UNIT_TRAINING);
    const constructions = getOperations(city.upgactions, UPGRADE_TYPES.BUILDING);
    const researches = getOperations(city.upgactions, UPGRADE_TYPES.RESEARCH);
    const patients = getPatients();

    return (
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
            {/* ATTACKS TO CITY */}
            <FlatList
                scrollEnabled={false}
                style={{marginBottom: cityAttacks.length > 0 ? styleConstants.primaryGap : 0}}
                ListHeaderComponent={
                    cityAttacks.length > 0 && (
                        <AppText2
                            text={lang[user.lang].home.attackstocity}
                            type={"caption1"}
                            style={{marginBottom: styleConstants.sizeM}}
                            color={getThemeColor("errorMessageColor", theme)}
                        />
                    )
                }
                data={cityAttacks}
                renderItem={({item, index}) => <ActionItem item={item} LL={user.lang} />}
                ItemSeparatorComponent={() => <Divider />}
            />

            {/* ACTIONS */}
            <FlatList
                scrollEnabled={false}
                style={{marginBottom: cityActions.length > 0 ? styleConstants.primaryGap : 0}}
                ListHeaderComponent={
                    cityActions.length > 0 && (
                        <AppText2
                            text={lang[user.lang].home.operations}
                            type={"caption1"}
                            style={{marginBottom: styleConstants.sizeM}}
                        />
                    )
                }
                data={cityActions}
                renderItem={({item, index}) => <ActionItem item={item} LL={user.lang} />}
                ItemSeparatorComponent={() => <Divider />}
            />

            {/* UNIT TRAINING */}
            <FlatList
                scrollEnabled={false}
                style={{marginBottom: unitTrainings.length > 0 ? styleConstants.primaryGap : 0}}
                ListHeaderComponent={
                    unitTrainings.length > 0 && (
                        <AppText2
                            text={lang[user.lang].home.units}
                            type={"caption1"}
                            style={{marginBottom: styleConstants.sizeM}}
                        />
                    )
                }
                data={unitTrainings}
                renderItem={({item, index}) => (
                    <BuildingAndResearchItem
                        item={item}
                        onQuickeningPressed={() => {
                            setQuickeningDetails(getEmeraldQuickeningDetails(item));
                            setShowQuickening(true);
                        }}
                        LL={user.lang}
                        onCancel={() => {
                            selectedUnit.current = item;
                            setShowCancelUnitTraining(true);
                        }}
                    />
                )}
                ItemSeparatorComponent={() => <Divider />}
            />

            {/* BUILDINGS */}
            <FlatList
                scrollEnabled={false}
                style={{marginBottom: constructions.length > 0 ? styleConstants.primaryGap : 0}}
                ListHeaderComponent={
                    constructions.length > 0 && (
                        <AppText2
                            text={lang[user.lang].home.buildings}
                            type={"caption1"}
                            style={{marginBottom: styleConstants.sizeM}}
                        />
                    )
                }
                data={constructions}
                renderItem={({item, index}) => (
                    <BuildingAndResearchItem
                        item={item}
                        onQuickeningPressed={() => {
                            setQuickeningDetails(getEmeraldQuickeningDetails(item));
                            setShowQuickening(true);
                        }}
                        LL={user.lang}
                    />
                )}
                ItemSeparatorComponent={() => <Divider />}
            />

            {/* RESEARCH */}
            <FlatList
                scrollEnabled={false}
                style={{marginBottom: researches.length > 0 ? styleConstants.primaryGap : 0}}
                ListHeaderComponent={
                    researches.length > 0 && (
                        <AppText2
                            text={lang[user.lang].home.researches}
                            type={"caption1"}
                            style={{marginBottom: styleConstants.sizeM}}
                        />
                    )
                }
                data={researches}
                renderItem={({item, index}) => (
                    <BuildingAndResearchItem
                        item={item}
                        onQuickeningPressed={() => {
                            setQuickeningDetails(getEmeraldQuickeningDetails(item));
                            setShowQuickening(true);
                        }}
                        LL={user.lang}
                    />
                )}
                ItemSeparatorComponent={() => <Divider />}
            />
            {/* INJURED UNITS */}
            <FlatList
                scrollEnabled={false}
                style={{marginBottom: patients.length > 0 ? styleConstants.primaryGap : 0}}
                ListHeaderComponent={
                    patients.length > 0 && (
                        <AppText2
                            text={lang[user.lang].home.injuredUnits}
                            type={"caption1"}
                            style={{marginBottom: styleConstants.sizeM}}
                        />
                    )
                }
                data={patients}
                renderItem={({item, index}) => (
                    <PatientItem
                        item={item}
                        onQuickeningPressed={() => {
                            setQuickeningDetails(getEmeraldQuickeningDetails(item));
                            setShowQuickening(true);
                        }}
                        LL={user.lang}
                    />
                )}
                ItemSeparatorComponent={() => <Divider />}
            />
            <AEAAlert2
                prompt
                isVisible={showQuickening}
                text={quickeningDetails.message}
                onAccept={quickenStuff}
                onClose={() => setShowQuickening(false)}
                buttonText={lang[user.lang].common.finish}
            />
            <Prompt2
                onPress={amount => {
                    if (!isNaN(amount)) {
                        setShowCancelUnitTraining(false);
                        dispatch(cancelUnitTraining(selectedUnit.current.id, amount));
                    }
                }}
                value={selectedUnit.current ? selectedUnit.current.amount : ""}
                placeholder=""
                buttonText={lang[user.lang].cityComponent.cancelTraining}
                description={lang[user.lang].cityComponent.cancelUnitProductionWarn}
                maxLength={5}
                visible={showCancelUnitTraining}
                onClose={() => setShowCancelUnitTraining(false)}
            />
        </ScrollView>
    );
};

export default Operations;

const ActionItem = ({item, LL}) => {
    const dispatch = useDispatch();
    const user = useSelector(state => state.authReducer.user);
    const theme = useSelector(state => state.uiReducer.theme);
    const text = item[LL + "_name"] ?? item.name;

    const isGoing = item.status === 1;

    function cancelCombat() {
        aeaAxios
            .post("cancel_combat", {
                action_id: item.id,
                user_id: user.id,
            })
            .then(res => {
                dispatch(authActions.refresh());
            });
    }

    return (
        <View style={globalStyles.flexRowSpaceBetween}>
            <View style={globalStyles.flexRow}>
                <Image
                    source={NewImages.icons[isGoing ? "from" : "to"]}
                    style={[
                        globalStyles.smallIcon,
                        {
                            transform: [{rotate: !isGoing ? "180deg" : "0deg"}],
                        },
                    ]}
                    resizeMode={"contain"}
                />
                <AppText2
                    text={`${text}`}
                    color={getThemeColor("textColor", theme)}
                    style={{width: "78%", marginLeft: styleConstants.sizeM}}
                    type={"textContent3"}
                />
            </View>
            <View>
                <AppText2
                    text={`${item.duration} ${lang[LL].common.min}`}
                    color={getThemeColor("textColor", theme)}
                    type={"textContent3"}
                />
                {isGoing && (
                    <TouchableOpacity onLongPress={cancelCombat} style={{alignItems: "flex-end"}}>
                        <AppText2
                            text={lang[LL].home.cancel}
                            color={getThemeColor("errorMessageColor", theme)}
                            type={"textContent3"}
                        />
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
};

const BuildingAndResearchItem = ({item, onQuickeningPressed, onCancel, LL}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const text = item[LL + "_name"] ?? item.name;
    const amount = item.amount > 1 ? item.amount : "";
    return (
        <View style={globalStyles.flexRowSpaceBetween}>
            <View style={globalStyles.flexRow}>
                <TouchableOpacity
                    onPress={onQuickeningPressed}
                    style={{marginRight: 5}}
                    hitSlop={globalStyles.hitSlop}>
                    <Image source={NewImages.icons.emerald} style={globalStyles.tinyIcon} />
                </TouchableOpacity>
                <AppText2
                    text={`${amount} ${text}`}
                    color={getThemeColor("textColor", theme)}
                    style={{width: "75%"}}
                    type={"textContent3"}
                />
            </View>
            <View>
                <AppText2
                    text={`${item.max_duration ? item.max_duration : item.duration} ${
                        lang[LL].common.min
                    }`}
                    color={getThemeColor("textColor", theme)}
                    type={"textContent3"}
                />
                {item.type === 3 && (
                    <TouchableOpacity onPress={onCancel} style={{alignItems: "flex-end"}}>
                        <AppText2
                            text={lang[LL].home.cancel}
                            color={getThemeColor("errorMessageColor", theme)}
                            type={"textContent3"}
                        />
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
};

const PatientItem = ({item, LL, onQuickeningPressed}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const text = item[LL + "_name"] ?? item.name;
    return (
        <View style={globalStyles.flexRowSpaceBetween}>
            <View style={globalStyles.flexRow}>
                <TouchableOpacity
                    onPress={onQuickeningPressed}
                    style={{marginRight: 5}}
                    hitSlop={globalStyles.hitSlop}>
                    <Image source={NewImages.icons.emerald} style={globalStyles.tinyIcon} />
                </TouchableOpacity>
                <AppText2
                    text={`${text}`}
                    color={getThemeColor("textColor", theme)}
                    type={"textContent3"}
                />
            </View>
            <AppText2
                text={`${item.amount}`}
                color={getThemeColor("textColor", theme)}
                type={"textContent3"}
            />
        </View>
    );
};
