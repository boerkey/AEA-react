import React, {useEffect, useState} from "react";
import {FlatList, Image, Platform, ScrollView, TouchableOpacity, View} from "react-native";

import {useDispatch, useSelector} from "react-redux";

import {
    aeaAxios,
    globalFunctions,
    globalStyles,
    screenWidth,
    styleConstants,
} from "../../../Helpers";
import {lang, NewImages} from "../../../Assets";
import {authActions} from "../../../Redux/Actions";
import {getThemeColor, renderNumbers, showToast} from "../../../Helpers/globalFunctions";
import MarketSaleModal from "./MarketSaleModal";
import {
    AEAAlert2,
    AEALoader,
    AppText2,
    BGButton2,
    ImageColorfulBackground,
    Prompt2,
} from "../../../Components";

const MarketSaleList = () => {
    const dispatch = useDispatch();
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);
    const city = useSelector(state => state.authReducer.city);
    const cityDetails = useSelector(state => state.authReducer.cityDetails);
    const details = useSelector(state => state.authReducer.details);
    const selectedCity = useSelector(state => state.authReducer.selectedCity);

    const [marketDetails, setMarketDetails] = useState([]);
    const [sortType, setSortType] = useState(-1);
    const [selectedMarketItem, setSelectedMarketItem] = useState({});
    const [showAuctionPrompt, setShowAuctionPrompt] = useState(false);

    const [showSaleModal, setShowSaleModal] = useState(false);
    const [showAlert, setShowAlert] = useState(false);
    const [alertText, setAlertText] = useState("");

    useEffect(() => {
        getMarket();
    }, []);

    function getMarket(sortType) {
        aeaAxios
            .get("get_market", {
                params: {
                    type: sortType,
                },
            })
            .then(res => {
                setMarketDetails(res.data);
            });
    }

    function buyProduct() {
        if (selectedMarketItem?.user_id !== user.id) {
            let required_caravan = Math.ceil(
                selectedMarketItem.sale_amount / cityDetails.city_details.caravan_carry_amount,
            );

            if (selectedMarketItem.price > user.coin && selectedMarketItem.price_type === 1) {
                return showToast(lang[user.lang].marketList.notEnoughCoin);
            }

            if (selectedMarketItem.price > user.emerald && selectedMarketItem.price_type === 2) {
                return showToast(lang[user.lang].marketList.notEnoughEmerald);
            }

            if (required_caravan > city.populations.caravan) {
                return showToast(lang[user.lang].marketList.notEnoughCaravan + required_caravan);
            }
        }

        aeaAxios
            .post("buy_from_market", {
                user_id: user.id,
                city_id: city.id,
                market_id: selectedMarketItem.id,
            })
            .then(res => {
                if (res.data.result) {
                    showToast(res.data.result);
                    dispatch(authActions.refresh());
                    getMarket();
                } else {
                    showToast(res.data.message);
                }
            })
            .catch(e => {});
    }

    function removeFromMarket() {
        return aeaAxios
            .post("remove_from_market", {
                user_id: user.id,
                city_id: city.id,
                market_id: selectedMarketItem.id,
            })
            .then(res => {
                if (res.data.result) {
                    showToast(res.data.result);
                    dispatch(authActions.refresh());
                    getMarket();
                } else {
                    showToast(res.data.message);
                }
            })
            .catch(e => {});
    }

    function putBidOnProduct(bidValue) {
        const {isValid, value: bidPrice} = globalFunctions.verifyNumber(bidValue);
        if (isValid) {
            aeaAxios
                .post("bid_market_auction", {
                    bid_price: bidPrice,
                    market_id: selectedMarketItem.id,
                    city_id: city.id,
                })
                .then(res => {
                    const {
                        data: {message, result},
                    } = res;
                    if (message) {
                        showToast(message);
                    } else {
                        showToast(result);
                        dispatch(authActions.refresh());
                    }
                })
                .catch(e => {
                    globalFunctions.showAlert(e?.message);
                });
        }
    }

    function showActionMessage(item) {
        const {type, type_id, sale_type, price_type} = item;
        let name;

        if (type === 1) {
            switch (type_id) {
                case 1:
                    name = lang[user.lang].home.food;
                    break;
                case 2:
                    name = lang[user.lang].home.wood;
                    break;
                case 3:
                    name = lang[user.lang].home.stone;
                    break;
                case 4:
                    name = lang[user.lang].home.iron;
                    break;
                case 5:
                    name = lang[user.lang].home.gold;
                    break;
                case 6:
                    name = lang[user.lang].home.science;
                    break;
            }
        }
        if (type === 2) {
            switch (type_id) {
                case 1:
                    name = lang[user.lang].home.villager;
                    break;
                case 2:
                    name = lang[user.lang].home.hunter;
                    break;
                case 3:
                    name = lang[user.lang].home.woodcutter;
                    break;
                case 4:
                    name = lang[user.lang].home.stonemason;
                    break;
                case 5:
                    name = lang[user.lang].home.soldier;
                    break;
                case 6:
                    name = lang[user.lang].home.horse;
                    break;
                case 7:
                    name = lang[user.lang].home.cow;
                    break;
            }
        }

        if (type === 3) {
            name = lang[user.lang].home.units;
        }
        let message = lang[user.lang].marketList.buyCheck;

        message = message.replace("{amount}", item.sale_amount);
        message = message.replace("{product}", name);
        message = message.replace("{price}", item.price);
        message = message.replace(
            "{priceType}",
            price_type === 1 ? lang[user.lang].common.coin : lang[user.lang].common.emerald,
        );

        if (item.user_id === user.id) {
            message = lang[user.lang].marketList.yourItemWillBeRemoved;

            setSelectedMarketItem(item);
            setShowAlert(true);
            setAlertText(message);
        } else {
            if (sale_type === 2) {
                setSelectedMarketItem(item);
                return setShowAuctionPrompt(true);
            }
            setSelectedMarketItem(item);
            setShowAlert(true);
            setAlertText(message);
        }
    }

    function renderSaleType(type, type_id, item) {
        let source;
        if (type === 1) {
            switch (type_id) {
                case 1:
                    source = NewImages.icons.food;
                    break;
                case 2:
                    source = NewImages.icons.wood;
                    break;
                case 3:
                    source = NewImages.icons.stone;
                    break;
                case 4:
                    source = NewImages.icons.iron;
                    break;
                case 5:
                    source = NewImages.icons.gold;
                    break;
                case 6:
                    source = NewImages.icons.science;
                    break;
            }
        }
        if (type === 2) {
            switch (type_id) {
                case 1:
                    source = lang[user.lang].home.villager;
                    break;
                case 2:
                    source = lang[user.lang].home.hunter;
                    break;
                case 3:
                    source = lang[user.lang].home.woodcutter;
                    break;
                case 4:
                    source = lang[user.lang].home.stonemason;
                    break;
                case 5:
                    source = lang[user.lang].home.soldier;
                    break;
                case 6:
                    source = lang[user.lang].home.horse;
                    break;
                case 7:
                    source = lang[user.lang].home.cow;
                    break;
            }
        }

        if (type === 1) {
            return (
                <View style={globalStyles.flexRow}>
                    <Image source={source} style={[globalStyles.tinyIcon, {marginRight: 5}]} />
                    <AppText2 number text={item.sale_amount} />
                </View>
            );
        }
        if (type === 2) {
            return (
                <View style={globalStyles.flexRow}>
                    <AppText2
                        minifyLength={10}
                        text={source}
                        postText={` (${renderNumbers(item.sale_amount)})`}
                    />
                </View>
            );
        }
        if (type === 3) {
            return (
                <View style={globalStyles.flexRow}>
                    <ImageColorfulBackground
                        source={NewImages.units[item.type_id]}
                        style={[{marginRight: 5}]}
                        size={25}
                    />
                    <AppText2 number text={item.sale_amount} minifyLength={10} />
                </View>
            );
        }
        if (type === 4) {
            return (
                <View style={globalStyles.flexRow}>
                    <AppText2
                        text={item[`${user.lang}_name`]}
                        divideAndCutLength={4}
                        minifyLength={13}
                        postText={` (${renderNumbers(item.sale_amount)})`}
                        centered
                    />
                </View>
            );
        }
    }

    function renderMarketItem(item) {
        const {price_type, sale_type, price, my_offer_price, duration, type, type_id} = item;
        const isMyItem = item.user_id === user.id;
        return (
            <TouchableOpacity
                onPress={() => showActionMessage(item)}
                style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: styleConstants.primaryGap,
                }}>
                <View style={{width: "25%"}}>
                    <AppText2
                        text={item.city_name}
                        divideAndCutLength={6}
                        color={isMyItem && getThemeColor("errorMessageColor", theme)}
                    />
                </View>
                <View style={{width: "25%", alignItems: "center"}}>
                    {renderSaleType(type, type_id, item)}
                </View>
                <View style={{width: "25%", alignItems: "center"}}>
                    <View style={globalStyles.flexRow}>
                        <Image
                            source={
                                price_type === 1 ? NewImages.icons.coin : NewImages.icons.emerald
                            }
                            style={globalStyles.tinyIcon}
                        />
                        <AppText2
                            text={`${sale_type === 2 ? "" : globalFunctions.renderNumbers(price)}`}
                            style={{marginLeft: 3}}
                        />
                        {sale_type === 2 && (
                            <AppText2
                                text={`${
                                    my_offer_price
                                        ? globalFunctions.renderNumbers(my_offer_price)
                                        : "?"
                                } / ${duration} h`}
                            />
                        )}
                    </View>
                </View>
                <View style={{width: "25%", alignItems: "flex-end"}}>
                    <AppText2
                        text={`~ ${globalFunctions.calculateDistance(
                            details,
                            user,
                            selectedCity,
                            item.cor_x,
                            item.cor_y,
                            item.cor_z,
                        )} ${lang[user.lang].home.min}`}
                    />
                </View>
            </TouchableOpacity>
        );
    }

    function getFilterList() {
        let filters = [],
            name;
        for (let i = 0; i <= 9; i++) {
            let filterType = i;
            switch (i) {
                case 0:
                    filterType = 10;
                    name = lang[user.lang].marketList.private;
                    break;
                case 1:
                    name = lang[user.lang].marketList.foods;
                    break;
                case 2:
                    name = lang[user.lang].marketList.woods;
                    break;
                case 3:
                    name = lang[user.lang].marketList.stones;
                    break;
                case 4:
                    name = lang[user.lang].marketList.irons;
                    break;
                case 5:
                    name = lang[user.lang].marketList.golds;
                    break;
                case 6:
                    name = lang[user.lang].marketList.knowledge;
                    break;
                case 7:
                    name = lang[user.lang].marketList.populations;
                    break;
                case 8:
                    name = lang[user.lang].marketList.units;
                    break;
                case 9:
                    name = lang[user.lang].marketList.products;
                    break;
            }
            filters.push(
                <AppText2
                    onPress={() => {
                        setSortType(filterType);
                        getMarket(filterType);
                    }}
                    text={name}
                    style={{marginRight: styleConstants.primaryGap}}
                    color={getThemeColor(filterType === sortType ? "primary" : "lineColor", theme)}
                />,
            );
        }
        return filters;
    }

    return (
        <View>
            <View style={{height: Platform.OS === "ios" ? "90%" : "87%"}}>
                <FlatList
                    contentContainerStyle={{paddingBottom: styleConstants.sizeL}}
                    style={{height: "90%"}}
                    ListEmptyComponent={<AEALoader size={50} style={{marginTop: "40%"}} />}
                    ListHeaderComponent={
                        <View
                            style={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                                marginTop: styleConstants.primaryGap,
                            }}>
                            <View style={{width: "25%"}}>
                                <AppText2
                                    text={lang[user.lang].marketList.seller}
                                    color={getThemeColor("textColor", theme)}
                                />
                            </View>
                            <View style={{width: "25%"}}>
                                <AppText2
                                    centered
                                    text={lang[user.lang].marketList.product}
                                    color={getThemeColor("textColor", theme)}
                                />
                            </View>
                            <View style={{width: "25%"}}>
                                <AppText2
                                    centered
                                    text={lang[user.lang].marketList.price}
                                    color={getThemeColor("textColor", theme)}
                                />
                            </View>
                            <View style={{width: "25%", alignItems: "flex-end"}}>
                                <AppText2
                                    text={lang[user.lang].marketList.distance}
                                    color={getThemeColor("textColor", theme)}
                                />
                            </View>
                        </View>
                    }
                    data={
                        sortType === 10
                            ? marketDetails.filter(each => each.private_id)
                            : marketDetails
                    }
                    renderItem={({item, index}) => renderMarketItem(item)}
                />
                <ScrollView horizontal style={{paddingVertical: styleConstants.primaryGap}}>
                    {getFilterList()}
                </ScrollView>
            </View>
            <View style={globalStyles.flexRowSpaceBetween}>
                <BGButton2
                    onPress={() => {
                        setMarketDetails([]);
                        getMarket(sortType);
                    }}
                    text={lang[user.lang].marketList.refresh}
                    type={"rectangle"}
                    style={{width: screenWidth(35)}}
                    resizeMode={"stretch"}
                />
                <BGButton2
                    onPress={() => setShowSaleModal(true)}
                    text={lang[user.lang].marketModal.putOnSale}
                    type={"rectangle"}
                    style={{width: screenWidth(35)}}
                    resizeMode={"stretch"}
                />
            </View>
            <MarketSaleModal isVisible={showSaleModal} onClose={() => setShowSaleModal(false)} />
            <Prompt2
                keyboardType="numeric"
                onPress={value => putBidOnProduct(value)}
                buttonText={lang[user.lang].marketList.placeBid}
                placeholder={lang[user.lang].marketList.enterBidAmount}
                visible={showAuctionPrompt}
                maxLength={7}
                onClose={() => setShowAuctionPrompt(false)}
            />
            <AEAAlert2
                text={alertText}
                isVisible={showAlert}
                onClose={() => setShowAlert(false)}
                onAccept={() =>
                    selectedMarketItem.user_id === user.id ? removeFromMarket() : buyProduct()
                }
                prompt
            />
        </View>
    );
};

export default MarketSaleList;
