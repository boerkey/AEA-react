import React, {useEffect, useState} from "react";
import {Image, Platform, ScrollView, View} from "react-native";

import {useDispatch, useSelector} from "react-redux";
import Modal from "react-native-modal";
import {walkthroughable, CopilotStep} from "react-native-copilot";

import {lang, NewImages} from "../../../Assets";
import {
    aeaAxios,
    FULL_SH,
    getScreenHeight,
    globalStyles,
    screenWidth,
    styleConstants,
} from "../../../Helpers";
import {
    AEAInput2,
    AppText2,
    BackgroundView,
    BGButton2,
    Prompt2,
    TooltipDropdown,
} from "../../../Components";
import {getThemeColor, showToast} from "../../../Helpers/globalFunctions";
import {authActions} from "../../../Redux/Actions";

const Population = () => {
    const dispatch = useDispatch();
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);
    const details = useSelector(state => state.authReducer.details);
    const selectedCity = useSelector(state => state.authReducer.selectedCity);
    const population_data = useSelector(state => state.authReducer.population_data);

    const {populations: population} = user.cities[selectedCity];
    const {
        city_details: {max_housing},
    } = details[selectedCity];

    const [removePopulationType, setRemovePopulationType] = useState(false);
    const [removePopulationName, setRemovePopulationName] = useState("");
    const [selectedPopulation, setSelectedPopulation] = useState("");
    const [showPopulationToEducate, setShowPopulationToEducate] = useState(false);
    const [populationToEducate, setPopulationToEducate] = useState({});

    useEffect(() => {
        dispatch(authActions.getDataFromApi("get_population_data"));
    }, []);

    function getPopulationList(startIndex, endIndex) {
        let popArr = [];

        for (let i = startIndex; i <= endIndex; i++) {
            let name,
                value,
                onPress,
                id = i,
                options = [
                    {leftIcon: NewImages.icons.train, name: lang[user.lang].home.train, id: 1},
                    {
                        leftIcon: NewImages.icons.disband,
                        name: lang[user.lang].common.disband,
                        id: 2,
                    },
                ];
            switch (i) {
                case 1:
                    name = lang[user.lang].home.villager;
                    value = population.worker;
                    options = [];
                    break;
                case 2:
                    name = lang[user.lang].home.hunter;
                    value = population.hunter;
                    onPress = "hunter";
                    break;
                case 3:
                    name = lang[user.lang].home.farmer;
                    value = population.farmer;
                    onPress = "farmer";
                    break;
                case 4:
                    name = lang[user.lang].home.woodcutter;
                    value = population.woodcutter;
                    onPress = "woodcutter";
                    id = 5;
                    break;
                case 5:
                    name = lang[user.lang].home.stonemason;
                    value = population.stone_miner;
                    onPress = "stone_miner";
                    id = 6;
                    break;
                case 6:
                    name = lang[user.lang].home.ironminer;
                    value = population.iron_miner;
                    onPress = "iron_miner";
                    id = 7;
                    break;
                case 7:
                    name = lang[user.lang].home.goldminer;
                    value = population.gold_miner;
                    onPress = "gold_miner";
                    id = 8;
                    break;
                case 8:
                    name = lang[user.lang].home.researcher;
                    value = population.researcher;
                    onPress = "researcher";
                    id = 9;
                    break;
                case 9:
                    name = lang[user.lang].home.builder;
                    value = population.builder;
                    onPress = "builder";
                    id = 17;
                    break;

                case 10:
                    name = lang[user.lang].home.breeder;
                    value = population.barn_worker;
                    onPress = "barn_worker";
                    id = 4;
                    break;
                case 11:
                    name = lang[user.lang].home.soldier;
                    value = population.soldier;
                    onPress = "soldier";
                    id = 10;
                    break;
                case 12:
                    name = lang[user.lang].home.spy;
                    value = population.spy;
                    onPress = "spy";
                    id = 11;
                    break;
                case 13:
                    name = lang[user.lang].home.priest;
                    value = population.priest;
                    onPress = "priest";
                    id = 12;
                    break;
                case 14:
                    name = lang[user.lang].home.prophet;
                    value = population.prophet;
                    onPress = "prophet";
                    id = 13;
                    break;
                case 15:
                    name = lang[user.lang].home.caravan;
                    value = population.caravan;
                    onPress = "caravan";
                    id = 14;
                    break;
                case 16:
                    name = lang[user.lang].home.horse;
                    value = population.horse;
                    options = value
                        ? [
                              {
                                  leftIcon: NewImages.icons.food,
                                  name: lang[user.lang].home.slaughter,
                                  id: 1,
                              },
                          ]
                        : [];

                    id = 16;
                    break;
                case 17:
                    name = lang[user.lang].home.cow;
                    value = population.cow;
                    options = value
                        ? [
                              {
                                  leftIcon: NewImages.icons.food,
                                  name: lang[user.lang].home.slaughter,
                                  id: 1,
                              },
                          ]
                        : [];
                    id = 15;
                    break;
                case 18:
                    name = lang[user.lang].home.doctor;
                    value = population.doctor;
                    onPress = "doctor";
                    break;
                case 19:
                    name = lang[user.lang].home.blacksmith;
                    value = population.blacksmith;
                    onPress = "blacksmith";
                    break;
                case 20:
                    name = lang[user.lang].home.crafter;
                    value = population.crafter;
                    onPress = "crafter";
                    break;
            }
            options = value < 1 ? options.filter(each => each.id === 1) : options;
            const isSelected = selectedPopulation === name;

            popArr.push(
                <TooltipDropdown
                    selectedIndex={-1}
                    onToolTipVisibilityChange={val => setSelectedPopulation(val ? name : "")}
                    onSelect={(i, item) => {
                        if (item.id === 2) {
                            setRemovePopulationType(onPress);
                            setRemovePopulationName(name);
                        } else {
                            setShowPopulationToEducate(true);
                            setPopulationToEducate(population_data.find(each => each.id === id));
                        }
                        setSelectedPopulation("");
                    }}
                    options={options}
                    dropdownWidth={"45%"}
                    childContentSpacing={-25}
                    paddingHorizontal={0}>
                    <View
                        style={[
                            globalStyles.flexRow,
                            {
                                marginBottom: getScreenHeight(
                                    Platform.OS === "ios" ? 1.4 : 0.8,
                                    true,
                                ),
                                paddingBottom: getScreenHeight(
                                    Platform.OS === "ios" ? 0.3 : 0.2,
                                    true,
                                ),
                            },
                        ]}>
                        <View
                            onPress={() => {
                                setRemovePopulationType(onPress);
                                setRemovePopulationName(name);
                            }}
                            key={i}
                            style={[
                                globalStyles.flexRowSpaceBetween,
                                {
                                    borderBottomWidth: 1,
                                    width: screenWidth(32),
                                    borderColor: getThemeColor(
                                        isSelected ? "primary" : "lineColor",
                                        theme,
                                    ),
                                },
                            ]}>
                            <AppText2
                                text={name}
                                type={"textContent1"}
                                divideAndCutLength={14}
                                color={getThemeColor(isSelected ? "primary" : "textColor", theme)}
                            />
                            <AppText2
                                text={value}
                                type={"textContent1"}
                                color={getThemeColor(isSelected ? "primary" : "textColor", theme)}
                            />
                        </View>

                        {options.length > 0 && (
                            <Image
                                source={NewImages.themeIcons[theme].listArrowDownSetting}
                                style={{
                                    width: 12,
                                    height: 12,
                                    marginLeft: 3,
                                    opacity: 0.5,

                                    transform: [{rotate: isSelected ? "180deg" : "0deg"}],
                                }}
                            />
                        )}
                    </View>
                </TooltipDropdown>,
            );
        }

        return popArr;
    }

    function removePopulation(amount) {
        if (amount < 1 || isNaN(amount) === true) {
            return false;
        }

        aeaAxios
            .post("change_population", {
                city_id: population.city_id,
                type: removePopulationType,
                amount: amount,
            })
            .then(res => {
                const {data} = res;
                if (data.result) {
                    dispatch(authActions.refresh());
                    showToast(data.result);
                } else {
                    showToast(data.message);
                }
            });
    }

    return (
        <ScrollView contentContainerStyle={{paddingBottom: 30}} showsVerticalScrollIndicator={false}>
            <View
                style={[
                    globalStyles.flexRowSpaceBetween,
                    {paddingTop: 5, paddingHorizontal: styleConstants.sizeL},
                ]}>
                <View>{getPopulationList(1, 10)}</View>
                <View>{getPopulationList(11, 20)}</View>
                <Prompt2
                    title={removePopulationName + " ---> " + lang[user.lang].home.villager}
                    visible={!!removePopulationType}
                    onClose={() => setRemovePopulationType(false)}
                    onPress={val => removePopulation(val)}
                    placeholder={lang[user.lang].home.populationToRemove}
                    buttonText={lang[user.lang].home.remove}
                    keyboardType={"numeric"}
                    maxLength={3}
                />
            </View>
            <AppText2
                style={{marginTop: styleConstants.sizeS}}
                text={population.total_population + "/" + max_housing}
                color={getThemeColor("primary", theme)}
                centered
                type={"title"}
            />
            <PopulationEducateModal
                population={populationToEducate}
                isVisible={showPopulationToEducate}
                onClose={() => setShowPopulationToEducate(false)}
                LL={user.lang}
            />
        </ScrollView>
    );
};

export default Population;

const PopulationEducateModal = ({isVisible, population, LL, onClose}) => {
    const dispatch = useDispatch();

    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);
    const city = useSelector(state => state.authReducer.city);

    const [amount, setAmount] = useState("");

    const name = population[LL + "_name"];
    const description = population[LL + "_description"];

    useEffect(() => {
        if (!isVisible) {
            setAmount("");
        }
    }, [isVisible]);

    function getReqResourcesList() {
        let list = [],
            reqResource = 0,
            icon = "",
            cityHasThisResource = false,
            bonusAmount = amount !== "" ? amount : 1;
        for (let i = 1; i <= 6; i++) {
            switch (i) {
                case 1:
                    reqResource = population.req_food;
                    cityHasThisResource = city.food > reqResource * bonusAmount;
                    icon = NewImages.icons.food;
                    break;
                case 2:
                    reqResource = population.req_wood;
                    cityHasThisResource = city.wood > reqResource * bonusAmount;
                    icon = NewImages.icons.wood;
                    break;
                case 3:
                    reqResource = population.req_stone;
                    cityHasThisResource = city.stone > reqResource * bonusAmount;
                    icon = NewImages.icons.stone;
                    break;
                case 4:
                    reqResource = population.req_iron;
                    cityHasThisResource = city.iron > reqResource * bonusAmount;
                    icon = NewImages.icons.iron;
                    break;
                case 5:
                    reqResource = population.req_gold;
                    cityHasThisResource = city.gold > reqResource * bonusAmount;
                    icon = NewImages.icons.gold;
                    break;
                case 6:
                    reqResource = population.req_tech;
                    cityHasThisResource = city.science > reqResource * bonusAmount;
                    icon = NewImages.icons.science;
                    break;
            }
            reqResource *= bonusAmount;
            if (reqResource > 0) {
                list.push(
                    <View style={[globalStyles.flexRow, {marginLeft: 10}]} key={i}>
                        <AppText2
                            text={reqResource.toFixed(0)}
                            color={cityHasThisResource ? "#1F6C39" : "#D34433"}
                            style={{marginRight: 2}}
                            number={1}
                        />
                        <Image source={icon} style={globalStyles.tinyIcon} />
                    </View>,
                );
            }
        }
        return list;
    }

    function educate() {
        if (!amount || amount < 1) {
            return false;
        }

        onClose();

        aeaAxios
            .post("educate", {
                token: user.login_token,
                lang: user.lang,
                cityid: city.id,
                amount,
                selectedid: population.id,
                population,
            })
            .then(res => {
                const {message, result} = res.data;
                if (result) {
                    dispatch(authActions.refresh());
                }
                setTimeout(() => showToast(result ? result : message), 700);
            })
            .catch(e => console.log(e.response));
    }
    return (
        <Modal
            isVisible={isVisible}
            onBackdropPress={onClose}
            onbackdropPress={onClose}
            style={{justifyContent: "center", alignItems: "center"}}>
            <BackgroundView
                style={{
                    height: screenWidth(FULL_SH <= 720 ? 80 : 75 + description?.length / 10),
                    width: screenWidth(78),
                    padding: styleConstants.sizeL,
                }}
                imageStyle={{borderRadius: styleConstants.borderRadiusLarge}}>
                <AppText2
                    centered
                    type={"title"}
                    text={name}
                    color={getThemeColor("secondary", theme)}
                />
                <AEAInput2
                    value={amount.toString()}
                    containerStyle={{marginVertical: styleConstants.primaryGap}}
                    borderColor={getThemeColor("secondary", theme)}
                    backgroundColor={"transparent"}
                    inputwidth={"95%"}
                    keyboardType={"number-pad"}
                    placeholder={lang[LL].home.typeAmount}
                    onChangeText={setAmount}
                />
                <AppText2 centered text={description} color={getThemeColor("secondary", theme)} />
                <View
                    style={[
                        globalStyles.flexRow,
                        {
                            justifyContent: "center",
                            marginTop: styleConstants.primaryGap,
                            marginBottom: styleConstants.sizeL,
                        },
                    ]}>
                    {getReqResourcesList()}
                </View>
                <View style={{alignItems: "center"}}>
                    <BGButton2
                        onPress={educate}
                        type={"secondary"}
                        text={
                            lang[LL].home[
                                population.id === 15 || population.id === 16
                                    ? "slaughter"
                                    : "educate"
                            ]
                        }
                    />
                    <AppText2
                        onPress={onClose}
                        text={lang[LL].home.cancel}
                        style={{marginTop: styleConstants.primaryGap}}
                        color={getThemeColor("secondary", theme)}
                    />
                </View>
            </BackgroundView>
        </Modal>
    );
};
