import React, {useState} from "react";
import {Image, StyleSheet, TextInput, View} from "react-native";

import Modal from "react-native-modal";
import {useDispatch, useSelector} from "react-redux";
import Toast from "react-native-toast-message";

import {AppText2, BackgroundView, BGButton2, TooltipDropdown} from "../../../Components";
import {calculateSuggestedSalePrice} from "./logic";
import {Fonts, lang, NewImages} from "../../../Assets";
import {getThemeColor, showToast} from "../../../Helpers/globalFunctions";
import {aeaAxios, globalStyles, screenWidth, styleConstants} from "../../../Helpers";
import {toastConfig} from "../../../../App";
import {authActions} from "../../../Redux/Actions";

const MarketSaleModal = ({isVisible, onClose}) => {
    const dispatch = useDispatch();
    const theme = useSelector(state => state.uiReducer.theme);
    const gameValues = useSelector(state => state.commonReducer.gameValues);
    const user = useSelector(state => state.authReducer.user);
    const cityDetails = useSelector(state => state.authReducer.cityDetails);
    const city = useSelector(state => state.authReducer.city);

    const [saleSection, setSaleSection] = useState(1);
    const [sellingType, setSellingType] = useState(0);
    const [sellingAmount, setSellingAmount] = useState(0);
    const [salePrice, setSalePrice] = useState(0);

    const suggestedPrice = calculateSuggestedSalePrice(
        saleSection,
        sellingType,
        sellingAmount,
        0,
        gameValues?.market_values,
    );
    const maxSuggestedPrice = suggestedPrice * gameValues?.market_values.max_limit_multiplier;
    const minSuggestedPrice = suggestedPrice * gameValues?.market_values.min_limit_multiplier;

    function resetStates() {
        setSellingType(0);
        setSellingAmount(0);
        setSalePrice(0);
    }

    function getSaleSectionTexts() {
        let sections = [],
            text = "";
        for (let i = 1; i <= 4; i++) {
            switch (i) {
                case 1:
                    text = lang[user.lang].marketModal.sellProduct;
                    break;
                case 2:
                    text = lang[user.lang].marketModal.sellPopulation;
                    break;
                case 3:
                    text = lang[user.lang].marketModal.sellUnits;
                    break;
                case 4:
                    text = lang[user.lang].marketModal.sellItems;
                    break;
            }
            sections.push(
                <AppText2
                    onPress={() => {
                        setSaleSection(i);
                        resetStates();
                    }}
                    key={i}
                    text={text}
                    color={getThemeColor(i === saleSection ? "secondary" : "lineColor", theme)}
                />,
            );
        }
        return sections;
    }

    function getProductList() {
        let options = [];
        switch (saleSection) {
            case 1:
                options = [
                    {name: lang[user.lang].home.food, image: NewImages.icons.food, id: 1},
                    {name: lang[user.lang].home.wood, image: NewImages.icons.wood, id: 2},
                    {name: lang[user.lang].home.stone, image: NewImages.icons.stone, id: 3},
                    {name: lang[user.lang].home.iron, image: NewImages.icons.iron, id: 4},
                    {name: lang[user.lang].home.gold, image: NewImages.icons.gold, id: 5},
                    {name: lang[user.lang].login.science, image: NewImages.icons.science, id: 6},
                ];
                break;
            case 2:
                let populationsToSell = [
                    {name: lang[user.lang].home.villager, key: "worker", id: 1},
                    {name: lang[user.lang].home.hunter, key: "hunter", id: 2},
                    {name: lang[user.lang].home.woodcutter, key: "woodcutter", id: 3},
                    {name: lang[user.lang].home.stonemason, key: "stone_miner", id: 4},
                    {name: lang[user.lang].home.soldier, key: "soldier", id: 5},
                    {name: lang[user.lang].home.horse, key: "horse", id: 6},
                    {name: lang[user.lang].home.cow, key: "cow", id: 7},
                ];
                populationsToSell.forEach(item => {
                    if (city.populations[item.key] > 0) {
                        options.push({
                            name: `${item.name} (${city.populations[item.key]})`,
                            image: NewImages.themeIcons[theme].workers,
                            maxAmount: city.populations[item.key],
                            id: item.id,
                        });
                    }
                });
                break;
            case 3:
                cityDetails.armies.forEach(each =>
                    options.push({
                        name: `${each[user.lang + "_name"]} (${each.amount})`,
                        image: NewImages.units[each.unit_id],
                        maxAmount: each.amount,
                        id: each.id,
                    }),
                );
                break;
            case 4: {
                gameValues?.game_items.forEach(item => {
                    const hasItem = city.items.find(each => item.id === each.item_id);
                    if (hasItem && hasItem.amount > 0) {
                        options.push({
                            name: item[`${user.lang}_name`] + ` (${hasItem.amount})`,
                            maxAmount: hasItem.amount,
                            id: hasItem.item_id,
                        });
                    }
                });
            }
        }
        return options;
    }

    function getAuctionText() {
        let text = lang[user.lang].marketModal.auctionDescription;
        text = text.replace("{duration}", gameValues.market_values.auction_duration || "12");
        return text;
    }

    function renderSections() {
        switch (saleSection) {
            case 1:
            case 4:
                return (
                    <>
                        <View style={globalStyles.flexRowSpaceBetween}>
                            <View>
                                <AppText2
                                    text={lang[user.lang].home.selling}
                                    type={"textContent3"}
                                    color={getThemeColor("contrastColor", theme)}
                                />
                                <TooltipDropdown
                                    paddingHorizontal={0}
                                    options={getProductList()}
                                    onSelect={index => setSellingType(index)}
                                    dropdownWidth={"60%"}
                                    selectedIndex={sellingType}>
                                    <View
                                        style={[
                                            styles.dropdownContainer,
                                            {
                                                borderColor: getThemeColor("secondary", theme),
                                                width: saleSection === 4 ? 75 : 60,
                                            },
                                        ]}>
                                        {saleSection === 1 ? (
                                            <Image
                                                source={getProductList()[sellingType]?.image}
                                                style={globalStyles.smallIcon}
                                            />
                                        ) : (
                                            <AppText2
                                                text={getProductList()[sellingType]?.name}
                                                color={getThemeColor("contrastColor", theme)}
                                                divideAndCutLength={5}
                                            />
                                        )}
                                        <Image
                                            source={NewImages.icons.arrowDown}
                                            style={globalStyles.tinyIcon}
                                        />
                                    </View>
                                </TooltipDropdown>
                            </View>
                            <View>
                                <AppText2
                                    text={lang[user.lang].home.amount}
                                    type={"textContent3"}
                                    color={getThemeColor("contrastColor", theme)}
                                />
                                <View
                                    style={[
                                        styles.inputContainer,
                                        {
                                            borderColor: getThemeColor("secondary", theme),
                                        },
                                    ]}>
                                    <TextInput
                                        onChangeText={value => {
                                            const sanitizedInput = value
                                                .replace(/[^0-9]/g, "")
                                                .replace(/^0+/, "");
                                            setSellingAmount(sanitizedInput);
                                        }}
                                        value={sellingAmount.toString()}
                                        style={{
                                            color: getThemeColor("secondary", theme),
                                            fontFamily: Fonts.MontserratSemibold,
                                        }}
                                        maxLength={6}
                                        keyboardType={"number-pad"}
                                    />
                                </View>
                            </View>
                            <Image
                                source={NewImages.themeIcons[theme].modalArrowRight}
                                style={[
                                    globalStyles.normalIcon,
                                    {alignSelf: "flex-end", marginBottom: 5},
                                ]}
                            />
                            <View>
                                <AppText2
                                    text={lang[user.lang].marketModal.wantedCoinAmount}
                                    type={"textContent3"}
                                    color={getThemeColor("contrastColor", theme)}
                                />
                                <View
                                    style={[
                                        styles.inputContainer,
                                        {
                                            borderColor: getThemeColor("secondary", theme),
                                            flexDirection: "row",
                                            width: 80,
                                        },
                                    ]}>
                                    <TextInput
                                        onChangeText={value => {
                                            const sanitizedInput = value
                                                .replace(/[^0-9]/g, "")
                                                .replace(/^0+/, "");
                                            setSalePrice(sanitizedInput);
                                        }}
                                        value={salePrice.toString()}
                                        style={{
                                            color: getThemeColor("secondary", theme),
                                            fontFamily: Fonts.MontserratSemibold,
                                            width: "75%",
                                        }}
                                        maxLength={8}
                                        keyboardType={"number-pad"}
                                    />
                                    <Image
                                        source={NewImages.icons.coin}
                                        style={globalStyles.tinyIcon}
                                    />
                                </View>
                            </View>
                        </View>
                        <View
                            style={[
                                globalStyles.flexRow,
                                {marginTop: styleConstants.primaryGap, alignSelf: "flex-end"},
                            ]}>
                            <Image source={NewImages.icons.coin} style={globalStyles.tinyIcon} />
                            <AppText2
                                text={`${
                                    lang[user.lang].marketModal.suggestedPrice
                                }: (Min: ${minSuggestedPrice.toFixed(
                                    0,
                                )} / Max: ${maxSuggestedPrice.toFixed(0)})`}
                                color={getThemeColor("contrastColor", theme)}
                                type={"textContent3"}
                                style={{marginLeft: 5}}
                            />
                        </View>
                    </>
                );
            case 2:
            case 3:
                const indexOfUnit = getProductList().findIndex(each => each.id === sellingType);
                return (
                    <>
                        <View style={globalStyles.flexRowSpaceBetween}>
                            <View>
                                <AppText2
                                    text={
                                        lang[user.lang].marketModal[
                                            saleSection === 2 ? "sellPopulation" : "sellUnits"
                                        ]
                                    }
                                    type={"textContent3"}
                                    color={getThemeColor("contrastColor", theme)}
                                />
                                <TooltipDropdown
                                    paddingHorizontal={0}
                                    options={getProductList()}
                                    onSelect={(index, item) => {
                                        if (saleSection === 3) {
                                            return setSellingType(item.id);
                                        }
                                        setSellingType(index);
                                    }}
                                    dropdownWidth={"60%"}
                                    selectedIndex={saleSection === 3 ? indexOfUnit : sellingType}>
                                    <View
                                        style={[
                                            styles.dropdownContainer,
                                            {
                                                borderColor: getThemeColor("secondary", theme),
                                                width: screenWidth(40),
                                                justifyContent: "space-between",
                                                marginHorizontal: 5,
                                            },
                                        ]}>
                                        <AppText2
                                            text={
                                                getProductList()[
                                                    saleSection === 3 ? indexOfUnit : sellingType
                                                ]?.name
                                            }
                                            color={getThemeColor("contrastColor", theme)}
                                        />
                                        <Image
                                            source={NewImages.icons.arrowDown}
                                            style={globalStyles.tinyIcon}
                                        />
                                    </View>
                                </TooltipDropdown>
                            </View>
                            <View>
                                <AppText2
                                    text={lang[user.lang].home.amount}
                                    type={"textContent3"}
                                    color={getThemeColor("contrastColor", theme)}
                                />
                                <View
                                    style={[
                                        styles.inputContainer,
                                        {
                                            borderColor: getThemeColor("secondary", theme),
                                        },
                                    ]}>
                                    <TextInput
                                        onChangeText={value => {
                                            const sanitizedInput = value
                                                .replace(/[^0-9]/g, "")
                                                .replace(/^0+/, "");
                                            setSellingAmount(sanitizedInput);
                                        }}
                                        value={sellingAmount.toString()}
                                        style={{
                                            color: getThemeColor("secondary", theme),
                                            fontFamily: Fonts.MontserratSemibold,
                                        }}
                                        maxLength={6}
                                        keyboardType={"number-pad"}
                                    />
                                </View>
                            </View>
                        </View>
                        <AppText2
                            style={{marginTop: styleConstants.sizeL * 2}}
                            centered
                            text={getAuctionText()}
                            color={getThemeColor("secondary", theme)}
                        />
                    </>
                );
        }
    }

    function putOnSale() {
        const productList = getProductList();

        if (saleSection === 1 || saleSection === 4) {
            if (sellingAmount === 0 || salePrice === 0) {
                return showToast(lang[user.lang].marketModal.fillAllToTrade);
            }
            if (salePrice < minSuggestedPrice || salePrice > maxSuggestedPrice) {
                let notProperMessage = lang[user.lang].marketModal.notProperPrice;
                const suggest = minSuggestedPrice + " - " + maxSuggestedPrice;
                notProperMessage = notProperMessage.replace("{suggested}", suggest);
                return showToast(notProperMessage);
            }
        } else {
            if (saleSection !== 2 && (sellingType === 0 || sellingAmount === 0)) {
                return showToast(lang[user.lang].marketModal.fillAllToTrade);
            }
            if (saleSection === 2 && sellingAmount === 0) {
                return showToast(lang[user.lang].marketModal.fillAllToTrade);
            }
        }

        let failed = false;

        if (saleSection === 1) {
            switch (sellingType) {
                case 0:
                    if (sellingAmount > city.food) {
                        failed = true;
                    }
                    break;
                case 1:
                    if (sellingAmount > city.wood) {
                        failed = true;
                    }
                    break;
                case 2:
                    if (sellingAmount > city.stone) {
                        failed = true;
                    }
                    break;
                case 3:
                    if (sellingAmount > city.iron) {
                        failed = true;
                    }
                    break;
                case 4:
                    if (sellingAmount > city.gold) {
                        failed = true;
                    }
                    break;
                case 5:
                    if (sellingAmount > city.science) {
                        failed = true;
                    }
                    break;
            }

            if (failed) {
                return showToast(lang[user.lang].marketModal.notEnoughResourceToSell);
            }
        } else {
            let maxAmount = 0;
            if (saleSection === 3) {
                const index = productList.findIndex(item => item.id === sellingType);
                maxAmount = productList[index].maxAmount;
            } else {
                maxAmount = productList[sellingType].maxAmount;
            }
            switch (saleSection) {
                case 2:
                    if (sellingAmount > maxAmount) {
                        return showToast(lang[user.lang].marketModal.notEnoughPopulationToSell);
                    }
                    break;
                case 3:
                    if (sellingAmount > maxAmount) {
                        return showToast(lang[user.lang].marketModal.notEnoughUnitsToSell);
                    }
                    break;
                case 4:
                    if (sellingAmount > maxAmount) {
                        return showToast(lang[user.lang].marketModal.notEnoughItemsToSell);
                    }
                    break;
            }
        }

        const product = productList[sellingType];

        aeaAxios
            .post("put_on_sale", {
                token: user.login_token,
                city_id: city.id,
                user_id: user.id,
                type: saleSection,
                type_id: saleSection === 3 ? sellingType : product.id,
                sale_amount: sellingAmount,
                wanted_coin_amount: salePrice,
            })
            .then(res => {
                const {result, message} = res.data;
                if (result) {
                    showToast(result);
                    dispatch(authActions.refresh());
                } else {
                    showToast(message);
                }
            })
            .finally(() => resetStates());
    }

    return (
        <Modal isVisible={isVisible} onBackButtonPress={onClose} onBackdropPress={onClose}>
            <BackgroundView
                source={NewImages.backgrounds.mainLarge}
                style={{
                    height: screenWidth(90),
                    width: screenWidth(80),
                    alignSelf: "center",
                    padding: styleConstants.sizeL,
                }}>
                <View style={globalStyles.flexRowSpaceBetween}>{getSaleSectionTexts()}</View>
                <View style={{marginTop: styleConstants.sizeL, height: screenWidth(55)}}>
                    {renderSections()}
                </View>
                <BGButton2
                    onPress={putOnSale}
                    text={lang[user.lang].marketModal.putOnSale}
                    style={{
                        alignSelf: "center",
                    }}
                    type={"secondary"}
                />
            </BackgroundView>
            <Toast config={toastConfig} />
        </Modal>
    );
};

export default MarketSaleModal;

const styles = StyleSheet.create({
    dropdownContainer: {
        borderRadius: styleConstants.borderRadius,
        borderWidth: 1,
        width: 60,
        height: 40,
        flexDirection: "row",
        justifyContent: "space-evenly",
        alignItems: "center",
        marginTop: 5,
        paddingHorizontal: 8,
    },
    inputContainer: {
        borderRadius: styleConstants.borderRadius,
        borderWidth: 1,
        width: 65,
        height: 40,
        flexDirection: "row",
        justifyContent: "space-evenly",
        alignItems: "center",
        marginTop: 5,
        paddingHorizontal: 5,
    },
});
