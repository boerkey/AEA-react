import React, {useEffect, useState} from "react";
import {Image, View} from "react-native";

import {LineChart} from "react-native-chart-kit";
import {useDispatch, useSelector} from "react-redux";

import {globalFunctions, globalStyles, screenWidth, styleConstants} from "../../../Helpers";
import {lang, NewImages} from "../../../Assets";
import {authActions} from "../../../Redux/Actions";
import {getThemeColor, showToast} from "../../../Helpers/globalFunctions";
import {AEALoader, BGButton2, Prompt2} from "../../../Components";
import * as Apis from "../../../Apis";

const MarketEmeraldTrade = () => {
    const dispatch = useDispatch();
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);
    const stockMarket = useSelector(state => state.authReducer.stockMarket);
    const gameValues = useSelector(state => state.commonReducer.gameValues);

    const [sellEmeraldPrompt, setSellEmeraldPrompt] = useState(false);
    const [buyEmeraldPrompt, setBuyEmeraldPrompt] = useState(false);

    useEffect(() => {
        getStockMarket();
    }, []);

    const chartConfig = {
        backgroundGradientFrom: getThemeColor("mainBackground", theme),
        backgroundGradientTo: getThemeColor("mainBackground", theme),
        color: (opacity = 1) => getThemeColor("textColor", theme),
        labelColor: (opacity = 1) => getThemeColor("textColor", theme),
        propsForDots: {
            r: "8",
            strokeWidth: "1",
            stroke: getThemeColor("textColor", theme),
        },
        decimalPlaces: 1, // optional, defaults to 2dp
    };

    function getStockMarket() {
        dispatch(authActions.getDataFromApi("get_stock_market"));
    }

    function getChartData() {
        let hours = [],
            datasets = [];

        stockMarket.map(item => {
            hours.push(item.created_at.substr(10, 3) + "h");
            datasets.push(item.price);
        });
        return {
            labels: hours,
            datasets: [
                {
                    data: datasets,
                    color: (opacity = 1) => getThemeColor("primary", theme),
                },
            ],
            legend: [
                lang[user.lang].home.coinEmeraldPrice +
                    " (" +
                    lang[user.lang].home.availableEmeraldAmount +
                    " " +
                    getEmeraldRates().availableAmount +
                    ")",
            ],
        };
    }

    function getEmeraldRates() {
        const marketLength = stockMarket.length;
        if (marketLength >= 1) {
            let currentEmeraldPrice = stockMarket[marketLength - 1]?.price;
            let availableAmount = globalFunctions.renderNumbers(
                stockMarket[marketLength - 1]?.available_amount,
            );
            let emeraldCoinPrice = lang[user.lang].home.emeraldCoinPrice;
            emeraldCoinPrice = emeraldCoinPrice.replace("{coin}", currentEmeraldPrice.toFixed(0));

            let emeraldSellPrice = lang[user.lang].home.emeraldCoinPrice;
            emeraldSellPrice = emeraldSellPrice.replace(
                "{coin}",
                (currentEmeraldPrice * gameValues.emerald_sell_rate).toFixed(0),
            );

            const emeraldSaleTaxRate = (1 - gameValues.emerald_sell_rate) * 100;
            return {
                emeraldSellPrice,
                emeraldSaleTaxRate,
                emeraldCoinPrice,
                availableAmount,
            };
        }
        return {
            emeraldSellPrice: 0,
            emeraldSaleTaxRate: 0,
            emeraldCoinPrice: 0,
            availableAmount: 0,
        };
    }

    function buyEmeraldFromStock(amount) {
        Apis.buyEmeraldWithCoin(user, amount).then(res => {
            const data = res.data;
            if (data.message) {
                return showToast(data.message);
            }
            showToast(data.result);
            dispatch(authActions.refresh());
        });
    }

    function sellEmeraldToStock(amount) {
        Apis.sellEmeraldToStockMarket(user, amount).then(res => {
            const data = res.data;
            if (data.message) {
                return showToast(data.message);
            }
            showToast(data.result);
            dispatch(authActions.refresh());
        });
    }

    return (
        <View style={{alignItems: "center", marginTop: styleConstants.primaryGap}}>
            {stockMarket.length > 0 ? (
                <>
                    <LineChart
                        data={getChartData()}
                        width={screenWidth(85)}
                        height={screenWidth(85 * 0.85)}
                        chartConfig={chartConfig}
                    />
                    <View
                        style={[
                            globalStyles.flexRowSpaceEvenly,
                            {width: screenWidth(85), marginTop: styleConstants.primaryGap},
                        ]}>
                        <BGButton2
                            onPress={() => setSellEmeraldPrompt(true)}
                            leftIcon={
                                <Image
                                    source={NewImages.icons.emerald}
                                    style={[globalStyles.tinyIcon, {marginRight: 5}]}
                                />
                            }
                            text={lang[user.lang].marketModal.sell}
                            type={"rectangle"}
                            style={{width: screenWidth(35)}}
                            resizeMode={"stretch"}
                        />
                        <BGButton2
                            onPress={() => setBuyEmeraldPrompt(true)}
                            leftIcon={
                                <Image
                                    source={NewImages.icons.emerald}
                                    style={[globalStyles.tinyIcon, {marginRight: 5}]}
                                />
                            }
                            text={lang[user.lang].marketModal.buy}
                            type={"rectangle"}
                            style={{width: screenWidth(35)}}
                            resizeMode={"stretch"}
                        />
                    </View>
                </>
            ) : (
                <AEALoader style={{marginTop: 25}} />
            )}
            <Prompt2
                title={lang[user.lang].home.trade}
                onPress={amount => buyEmeraldFromStock(amount)}
                placeholder={getEmeraldRates().emeraldCoinPrice}
                keyboardType="numeric"
                buttonText={lang[user.lang].home.buyEmerald}
                maxLength={6}
                visible={buyEmeraldPrompt}
                onClose={() => setBuyEmeraldPrompt(false)}
            />

            <Prompt2
                title={lang[user.lang].home.trade}
                onPress={amount => sellEmeraldToStock(amount)}
                placeholder={getEmeraldRates().emeraldSellPrice}
                keyboardType="numeric"
                buttonText={lang[user.lang].home.sellEmerald}
                maxLength={6}
                description={
                    lang[user.lang].home.sellEmeraldTax + "%" + getEmeraldRates().emeraldSaleTaxRate
                }
                visible={sellEmeraldPrompt}
                onClose={() => setSellEmeraldPrompt(false)}
            />
        </View>
    );
};

export default MarketEmeraldTrade;
