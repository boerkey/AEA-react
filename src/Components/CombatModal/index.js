import React, {useEffect, useState} from "react";
import {View, StyleSheet, Image, ScrollView, TouchableOpacity} from "react-native";

import Modal from "react-native-modal";
import {useDispatch, useSelector} from "react-redux";
import Toast from "react-native-toast-message";
import FastImage from "react-native-fast-image";

import {AEALoader, AppText2, BackgroundView, TooltipDropdown, BGButton2} from "../index";
import {lang, NewImages} from "../../Assets";
import {
    getScreenHeight,
    globalFunctions,
    globalStyles,
    screenWidth,
    styleConstants,
} from "../../Helpers";
import {calculateDistance2, getThemeColor, showToast} from "../../Helpers/globalFunctions";
import {
    calculateFoodConsumption,
    getCityList,
    getResourcesList,
    getSpeed,
    getTargetLocationDetails,
} from "./logic";
import {authActions} from "../../Redux/Actions";
import UnitItem from "./UnitItem";
import PopulationItem from "./PopulationItem";
import {actionApis} from "../../Apis";
import {toastConfig} from "../../../App";
import {COMBAT_GOALS} from "../../Helpers/enums";

const CombatModal = ({isVisible, onClose, mapSpot, coordinates}) => {
    const dispatch = useDispatch();
    const user = useSelector(state => state.authReducer.user);
    const cityDetails = useSelector(state => state.authReducer.cityDetails);
    const selectedCity = useSelector(state => state.authReducer.selectedCity);
    const theme = useSelector(state => state.uiReducer.theme);
    const keyboardOpen = useSelector(state => state.uiReducer.keyboardOpen);
    const city = useSelector(state => state.authReducer.city);
    const currentMap = useSelector(state => state.authReducer.maps);
    const gameValues = useSelector(state => state.commonReducer.gameValues);

    const [locationIndex, setLocationIndex] = useState(0);
    const [targetLocationDetails, setTargetLocationDetails] = useState([]);
    const [selectedPopulations, setSelectedPopulations] = useState([]);
    const [selectedUnits, setSelectedUnits] = useState([]);
    const [resourceType, setResourceType] = useState(0);

    const selectedLocation = targetLocationDetails[locationIndex];
    const caravanCarryAmount = cityDetails.city_details.caravan_carry_amount;

    useEffect(() => {
        if (isVisible) {
            setTargetLocationDetails(
                getTargetLocationDetails(
                    coordinates,
                    currentMap,
                    user.cities,
                    mapSpot ? mapSpot : null,
                ),
            );
        } else {
            resetState();
        }
    }, [isVisible]);

    function resetState() {
        setSelectedUnits([]);
        setSelectedPopulations([]);
        setLocationIndex(0);
    }

    function apiResultRefresh() {
        resetState();
        dispatch(authActions.refresh());
    }

    function startAction() {
        globalFunctions.playMusic("march");
        if (mapSpot.warId) {
            return actionApis
                .sendUnitsToWar({
                    war_id: mapSpot.warId,
                    side_id: mapSpot.sideId,
                    units: selectedUnits.filter(each => each.amount > 0),
                })
                .then(res => {
                    const {message, result} = res.data;
                    showToast(message ? message : result);
                })
                .catch(console.warn);
        } else if (!selectedLocation.units) {
            actionApis
                .startPopulationCombat(
                    selectedPopulations,
                    selectedLocation.goal,
                    city.id,
                    mapSpot.cor_x,
                    mapSpot.cor_y,
                    mapSpot.cor_z,
                )
                .then(res => {
                    const {message, result} = res.data;
                    showToast(result ? result : message);
                    if (result) {
                        dispatch(authActions.setNewOperations(true));
                        apiResultRefresh();
                    }
                })
                .catch(e => showToast("Error CombatModal-StartAction-1"));
        } else if (selectedLocation.units && selectedLocation.warType) {
            actionApis
                .startConstantWar({
                    units: selectedUnits.filter(each => each.amount > 0),
                    cor_x: mapSpot.cor_x,
                    cor_y: mapSpot.cor_y,
                    cor_z: mapSpot.cor_z,
                    war_type: selectedLocation.warType,
                    war_goal: selectedLocation.goal,
                })
                .then(res => {
                    const {message, result, war_id} = res.data;
                    if (war_id) {
                        actionApis
                            .sendUnitsToWar({
                                war_id,
                                units: selectedUnits.filter(each => each.amount > 0),
                                side_id: 1,
                            })
                            .then(res => {
                                const {message, result} = res.data;
                                showToast(result ? result : message);
                                if (result) {
                                    dispatch(authActions.setNewOperations(true));
                                    apiResultRefresh();
                                }
                            });
                    } else {
                        showToast(result ? result : message);
                        if (result) {
                            dispatch(authActions.setNewOperations(true));
                            apiResultRefresh();
                        }
                    }
                })
                .catch(e => showToast("Error CombatModal-StartAction-2"));
        } else {
            actionApis
                .startUnitCombat(
                    selectedUnits,
                    selectedLocation.goal,
                    city.id,
                    mapSpot.cor_x,
                    mapSpot.cor_y,
                    mapSpot.cor_z,
                )
                .then(res => {
                    const {message, result} = res.data;
                    showToast(result ? result : message);
                    if (result) {
                        apiResultRefresh();
                    }
                })
                .catch(e => showToast("Error CombatModal-StartAction-3"));
        }
    }

    function changeUnitAmount(unit, amount) {
        const {id} = unit;
        if (amount < 1) {
            setSelectedUnits([...selectedUnits.filter(each => each.id !== id)]);
        } else {
            const newSelectedUnits = [...selectedUnits];
            const index = newSelectedUnits.findIndex(each => each.id === id);
            if (index !== -1) {
                newSelectedUnits[index].amount = amount;
            } else {
                newSelectedUnits.push({...unit, amount});
            }
            setSelectedUnits(newSelectedUnits);
        }
    }

    function changePopulationAmount(key, amount, extraKey, extraValue) {
        if (amount < 1) {
            setSelectedPopulations([...selectedPopulations.filter(each => each.key !== key)]);
        } else {
            const newSelectedPopulations = [...selectedPopulations];
            const index = selectedPopulations.findIndex(each => each.key === key);
            if (index !== -1) {
                newSelectedPopulations[index].amount = amount;
                if (extraKey) {
                    newSelectedPopulations[index][extraKey] = extraValue;
                    newSelectedPopulations[index].payload = amount * caravanCarryAmount;
                }
            } else {
                newSelectedPopulations.push({
                    key,
                    amount,
                });
                if (extraKey) {
                    newSelectedPopulations[0][extraKey] = extraValue;
                    newSelectedPopulations[0].payload = amount * caravanCarryAmount;
                }
            }
            setSelectedPopulations(newSelectedPopulations);
        }
    }

    function getTargetGoals() {
        let goals = [];
        targetLocationDetails.forEach(each => {
            goals.push({
                name: lang[user.lang].combatModal.goals[each.goal].name,
            });
        });
        return goals;
    }

    function getTotalAmount() {
        let amount = 0;
        selectedPopulations.forEach(each => (amount += parseInt(each.amount)));
        selectedUnits.forEach(each => (amount += parseInt(each.amount)));
        return amount;
    }

    function chooseAllUnits() {
        const units = [];
        cityDetails.my_armies.forEach(each => {
            units.push({...each, amount: each.amount});
        });
        setSelectedUnits(units);
    }

    function renderSelectedPopulations() {
        if (!selectedLocation?.units && selectedLocation) {
            return Object.keys(cityDetails.populations)
                .filter(key => selectedLocation.population?.includes(key))
                .map(key => {
                    return (
                        <PopulationItem
                            key={key}
                            populationKey={key}
                            LL={user.lang}
                            amount={selectedPopulations.find(each => each.key === key)?.amount || 0}
                            onAmountChange={amount =>
                                changePopulationAmount(key, amount, "payload_id", resourceType + 1)
                            }
                        />
                    );
                });
        }
    }

    return (
        <Modal
            onBackdropPress={onClose}
            onBackButtonPress={onClose}
            isVisible={isVisible}
            style={{
                margin: 0,
                alignSelf: "center",
                marginBottom: keyboardOpen ? getScreenHeight(17, false) : 0,
            }}>
            <BackgroundView source={NewImages.backgrounds.combatModal} style={styles.container}>
                <AppText2
                    text={lang[user.lang].combatModal.combat}
                    type={"title"}
                    color={getThemeColor("secondary", theme)}
                />
                {mapSpot ? (
                    <View style={{width: "100%"}}>
                        <AppText2
                            text={lang[user.lang].combatModal.village}
                            style={{marginTop: styleConstants.sizeL, marginBottom: 5}}
                            color={getThemeColor("lineColor", theme)}
                        />
                        <TooltipDropdown
                            paddingHorizontal={0}
                            selectedIndex={selectedCity}
                            options={getCityList(user)}
                            childContentSpacing={-15}
                            onSelect={index =>
                                dispatch(authActions.setHomeTab("selectedCity", index))
                            }
                            dropdownWidth={"75%"}>
                            <View
                                style={[
                                    styles.itemContainer,
                                    {
                                        borderColor: getThemeColor("secondary", theme),
                                    },
                                ]}>
                                <Image
                                    source={NewImages.themeIcons[theme].combatModalFrom}
                                    style={{
                                        marginRight: styleConstants.primaryGap,
                                        width: 26,
                                        height: 6,
                                    }}
                                />
                                <AppText2
                                    text={`${city.name} (${city.cor_x}x ${city.cor_y}y ${city.cor_z}z)`}
                                    color={getThemeColor("contrastColor", theme)}
                                />
                                <FastImage
                                    source={NewImages.icons.arrowDown}
                                    style={[
                                        globalStyles.tinyIcon,
                                        {position: "absolute", right: styleConstants.primaryGap},
                                    ]}
                                />
                            </View>
                        </TooltipDropdown>
                        <FastImage
                            source={NewImages.themeIcons[theme].combatModalArrowDown}
                            style={{height: 15.5, width: 7.5, alignSelf: "center", marginTop: 7}}
                        />
                        <AppText2
                            text={lang[user.lang].combatModal.destination}
                            style={{marginBottom: 5}}
                            color={getThemeColor("lineColor", theme)}
                        />
                        <View
                            style={[
                                styles.itemContainer,
                                {
                                    borderColor: getThemeColor("secondary", theme),
                                },
                            ]}>
                            <FastImage
                                source={NewImages.themeIcons[theme].combatModalTo}
                                style={{
                                    marginRight: styleConstants.primaryGap,
                                    width: 26,
                                    height: 6,
                                }}
                            />
                            <AppText2
                                text={`${mapSpot?.shortName ?? mapSpot.name} (${mapSpot?.cor_x}x ${
                                    mapSpot?.cor_y
                                }y ${mapSpot?.cor_z}z)`}
                                minifyLength={40}
                                color={getThemeColor("contrastColor", theme)}
                            />
                        </View>
                        <AppText2
                            text={lang[user.lang].combatModal.combatGoal}
                            style={{marginTop: styleConstants.sizeL, marginBottom: 5}}
                            color={getThemeColor("lineColor", theme)}
                        />
                        <TooltipDropdown
                            selectedIndex={locationIndex}
                            childContentSpacing={-15}
                            onSelect={setLocationIndex}
                            options={getTargetGoals()}
                            dropdownWidth={"75%"}
                            paddingHorizontal={0}>
                            <View
                                style={[
                                    styles.itemContainer,
                                    {
                                        borderColor: getThemeColor("secondary", theme),
                                    },
                                ]}>
                                <FastImage
                                    resizeMode={"contain"}
                                    source={NewImages.themeIcons[theme].combatAction}
                                    style={{
                                        marginRight: styleConstants.primaryGap,
                                        width: 24,
                                        height: 24,
                                    }}
                                />
                                <AppText2
                                    text={
                                        selectedLocation &&
                                        lang[user.lang].combatModal.goals[selectedLocation.goal]
                                            .name
                                    }
                                    color={getThemeColor("contrastColor", theme)}
                                />
                                {targetLocationDetails.length > 1 && (
                                    <Image
                                        source={NewImages.icons.arrowDown}
                                        style={[
                                            globalStyles.tinyIcon,
                                            {
                                                position: "absolute",
                                                right: styleConstants.primaryGap,
                                            },
                                        ]}
                                    />
                                )}
                            </View>
                        </TooltipDropdown>
                        <View
                            style={[
                                globalStyles.flexRowSpaceBetween,
                                {marginTop: styleConstants.sizeL, marginBottom: 5},
                            ]}>
                            <AppText2
                                text={
                                    lang[user.lang].combatModal[
                                        selectedLocation?.units ? "chooseUnits" : "chooseWorkers"
                                    ]
                                }
                                color={getThemeColor("lineColor", theme)}
                            />
                            {selectedLocation?.units && (
                                <TouchableOpacity onPress={() => chooseAllUnits()}>
                                    <AppText2
                                        text={lang[user.lang].home.chooseAll}
                                        color={getThemeColor("secondary", theme)}
                                    />
                                </TouchableOpacity>
                            )}
                        </View>
                        <ScrollView showsVerticalScrollIndicator={false} style={{height: "27%"}}>
                            {selectedLocation?.units &&
                                cityDetails.my_armies.map((unit, i) => (
                                    <UnitItem
                                        unit={unit}
                                        LL={user.lang}
                                        key={i}
                                        onAmountChange={amount => changeUnitAmount(unit, amount)}
                                        amount={
                                            selectedUnits.find(each => each.id === unit.id)?.amount
                                        }
                                    />
                                ))}
                            {renderSelectedPopulations()}
                            {selectedLocation?.goal === COMBAT_GOALS.RESOURCE_TRANSPORTATION && (
                                <View>
                                    <AppText2
                                        text={lang[user.lang].home.resources}
                                        style={{marginTop: styleConstants.sizeL, marginBottom: 5}}
                                        color={getThemeColor("lineColor", theme)}
                                    />
                                    <View style={globalStyles.flexRowSpaceBetween}>
                                        <TooltipDropdown
                                            dropdownHeight={150}
                                            dropdownWidth={"45%"}
                                            selectedIndex={resourceType}
                                            childContentSpacing={-5}
                                            onSelect={i => {
                                                setResourceType(i);
                                                changePopulationAmount(
                                                    "caravan",
                                                    selectedPopulations[0]?.amount ?? 0,
                                                    "payload_id",
                                                    i + 1,
                                                );
                                            }}
                                            paddingHorizontal={0}
                                            options={getResourcesList(user.lang)}>
                                            <View
                                                style={{
                                                    height: 40,
                                                    borderWidth: 1,
                                                    borderRadius: styleConstants.borderRadius,
                                                    paddingHorizontal: styleConstants.primaryGap,
                                                    alignItems: "center",
                                                    flexDirection: "row",
                                                    justifyContent: "space-between",
                                                    borderColor: getThemeColor("secondary", theme),
                                                    width: screenWidth(33),
                                                }}>
                                                <Image
                                                    source={
                                                        getResourcesList(user.lang)[resourceType]
                                                            .image
                                                    }
                                                    style={globalStyles.smallIcon}
                                                />
                                                <Image
                                                    source={NewImages.icons.arrowDown}
                                                    style={[
                                                        globalStyles.tinyIcon,
                                                        {
                                                            position: "absolute",
                                                            right: styleConstants.primaryGap,
                                                        },
                                                    ]}
                                                />
                                            </View>
                                        </TooltipDropdown>

                                        <View
                                            style={{
                                                height: 40,
                                                borderWidth: 1,
                                                borderRadius: styleConstants.borderRadius,
                                                paddingHorizontal: styleConstants.primaryGap,
                                                alignItems: "center",
                                                flexDirection: "row",
                                                justifyContent: "space-between",
                                                borderColor: getThemeColor("secondary", theme),
                                                width: screenWidth(33),
                                            }}>
                                            <AppText2
                                                text={
                                                    (selectedPopulations[0]?.amount ?? 0) *
                                                        caravanCarryAmount ?? "0"
                                                }
                                                color={getThemeColor("lineColor", theme)}
                                            />
                                        </View>
                                    </View>
                                </View>
                            )}
                        </ScrollView>
                        <View style={{marginTop: styleConstants.sizeL}}>
                            <View style={globalStyles.flexRow}>
                                <AppText2
                                    text={`${
                                        lang[user.lang].home.reqfoodforjourney
                                    }: ${calculateFoodConsumption(
                                        cityDetails,
                                        city,
                                        getTotalAmount(),
                                        mapSpot,
                                        5,
                                        selectedLocation?.goal === 2 ? 6 : getSpeed(selectedUnits),
                                    )}`}
                                    color={getThemeColor("secondary", theme)}
                                    type={"caption2"}
                                />
                                <Image
                                    source={NewImages.icons.food}
                                    style={[globalStyles.tinyIcon, {marginLeft: 3}]}
                                />
                            </View>
                            {selectedLocation?.warType && (
                                <View style={globalStyles.flexRow}>
                                    <AppText2
                                        text={`${lang[user.lang].common.requiredEmerald}: ${
                                            gameValues.constant_war_start_price
                                        }`}
                                        color={getThemeColor("secondary", theme)}
                                        type={"caption2"}
                                    />
                                    <Image
                                        source={NewImages.icons.emerald}
                                        style={[globalStyles.tinyIcon, {marginLeft: 3}]}
                                    />
                                </View>
                            )}
                            <AppText2
                                text={`${
                                    lang[user.lang].home.journeyduration
                                }: ${calculateDistance2(
                                    cityDetails,
                                    city,
                                    mapSpot.cor_x,
                                    mapSpot.cor_y,
                                    mapSpot.cor_z,
                                    selectedLocation?.goal === 2 ? 6 : getSpeed(selectedUnits),
                                )} ${lang[user.lang].common.min}`}
                                color={getThemeColor("secondary", theme)}
                                type={"caption2"}
                            />
                            <View
                                style={[
                                    globalStyles.flexRowSpaceBetween,
                                    {marginTop: styleConstants.primaryGap},
                                ]}>
                                <BGButton2
                                    onPress={onClose}
                                    text={lang[user.lang].common.cancel}
                                    type={"rectangleRed"}
                                    resizeMode={"stretch"}
                                    style={{width: screenWidth(34)}}
                                    textColor={getThemeColor("navIconsColor", theme)}
                                />
                                <BGButton2
                                    disabled={!getTotalAmount()}
                                    onPress={startAction}
                                    text={lang[user.lang].common.send}
                                    type={"rectangleBlue"}
                                    resizeMode={"stretch"}
                                    style={{width: screenWidth(34)}}
                                    textColor={getThemeColor("navIconsColor", theme)}
                                />
                            </View>
                        </View>
                    </View>
                ) : (
                    <AEALoader />
                )}
            </BackgroundView>

            <Toast config={toastConfig} />
        </Modal>
    );
};

export default CombatModal;

const styles = StyleSheet.create({
    container: {
        padding: styleConstants.sizeL,
        width: screenWidth(86),
        height: getScreenHeight(75),
        alignItems: "center",
    },
    itemContainer: {
        height: 40,
        borderWidth: 1,
        borderRadius: styleConstants.borderRadius,
        paddingHorizontal: styleConstants.primaryGap,
        alignItems: "center",
        flexDirection: "row",
    },
});
