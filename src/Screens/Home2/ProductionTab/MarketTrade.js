import React, {useEffect, useState} from "react";
import {Image, TextInput, View, StyleSheet} from "react-native";

import {useDispatch, useSelector} from "react-redux";

import {aeaAxios, getScreenHeight, globalStyles, styleConstants} from "../../../Helpers";
import {AppText2, TooltipDropdown} from "../../../Components";
import {Fonts, lang, NewImages} from "../../../Assets";
import {getThemeColor, renderNumbers, showToast} from "../../../Helpers/globalFunctions";
import BGButton2 from "../../../Components/BGButton2";
import {authActions} from "../../../Redux/Actions";

const MarketTrade = () => {
    const dispatch = useDispatch();
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);
    const city = useSelector(state => state.authReducer.city);
    const cityDetails = useSelector(state => state.authReducer.cityDetails);

    const [selling_amount, setSelling_amount] = useState(0);
    const [selling_type, setSelling_type] = useState(1);
    const [buying_type, setBuying_type] = useState(1);
    const [buying_amount, setBuying_amount] = useState(0);

    useEffect(() => {
        renderBuyingAmount();
    }, [selling_amount, selling_type, buying_type]);

    function resetStates() {
        setSelling_amount(0);
        setSelling_type(1);
        setBuying_type(1);
        setBuying_amount(0);
    }

    function renderBuyingAmount() {
        const {
            city_details: {city_market_multipliers},
        } = cityDetails;

        const sell_multiplier = city_market_multipliers[selling_type - 1];
        let buy_multiplier = 0;

        if (buying_type === 0 || selling_type === 0 || selling_amount === 0) {
            return;
        }

        switch (buying_type) {
            case 1:
                buy_multiplier = 1;
                break;
            case 2:
                buy_multiplier = 2;
                break;
            case 3:
                buy_multiplier = 2;
                break;
            case 4:
                buy_multiplier = 3;
                break;
            case 5:
                buy_multiplier = 5;
                break;
            case 6:
                buy_multiplier = 6;
                break;
        }

        setBuying_amount(((selling_amount * sell_multiplier) / buy_multiplier).toFixed(0));
    }

    function getProductList() {
        return [
            {name: lang[user.lang].home.food},
            {name: lang[user.lang].home.wood},
            {name: lang[user.lang].home.stone},
            {name: lang[user.lang].home.iron},
            {name: lang[user.lang].home.gold},
            {name: lang[user.lang].login.science},
        ];
    }

    function getSelectedIcon(i) {
        switch (i) {
            case 1:
                return NewImages.icons.food;
            case 2:
                return NewImages.icons.wood;
            case 3:
                return NewImages.icons.stone;
            case 4:
                return NewImages.icons.iron;
            case 5:
                return NewImages.icons.gold;
            case 6:
                return NewImages.icons.science;
        }
    }

    function sellProducts() {
        if (
            selling_amount === 0 ||
            buying_type === 0 ||
            selling_type === 0 ||
            buying_amount === 0
        ) {
            return showToast(lang[user.lang].home.fillAllTrade);
        }

        if (selling_type === buying_type) {
            return showToast(lang[user.lang].home.cantTradeSame);
        }

        aeaAxios
            .post("sell_products", {
                user_id: user.id,
                city_id: city.id,
                market_array: {selling_type, selling_amount, buying_type, buying_amount},
            })
            .then(res => {
                const {result, message} = res.data;

                if (result) {
                    showToast(result);
                    resetStates();
                    dispatch(authActions.refresh());
                } else {
                    showToast(message);
                }
            });
    }

    return (
        <View style={{marginTop: styleConstants.primaryGap * 2}}>
            <View style={globalStyles.flexRowSpaceBetween}>
                <View>
                    <AppText2 text={lang[user.lang].home.selling} type={"textContent3"} />
                    <TooltipDropdown
                        paddingHorizontal={0}
                        options={getProductList()}
                        onSelect={index => setSelling_type(index + 1)}
                        dropdownWidth={"60%"}
                        selectedIndex={selling_type - 1}>
                        <View
                            style={[
                                styles.dropdownContainer,
                                {
                                    borderColor: getThemeColor("primary", theme),
                                },
                            ]}>
                            <Image
                                source={getSelectedIcon(selling_type)}
                                style={globalStyles.smallIcon}
                            />
                            <Image
                                source={NewImages.themeIcons[theme].listArrowDown}
                                style={globalStyles.tinyIcon}
                            />
                        </View>
                    </TooltipDropdown>
                </View>
                <View>
                    <AppText2 text={lang[user.lang].home.amount} type={"textContent3"} />
                    <View
                        style={[
                            styles.inputContainer,
                            {
                                borderColor: getThemeColor("primary", theme),
                            },
                        ]}>
                        <TextInput
                            returnKeyType={"done"}
                            onChangeText={value => {
                                const sanitizedInput = value
                                    .replace(/[^0-9]/g, "")
                                    .replace(/^0+/, "");
                                setSelling_amount(sanitizedInput);
                            }}
                            value={selling_amount.toString()}
                            style={{
                                color: getThemeColor("white", theme),
                                fontFamily: Fonts.MontserratSemibold,
                            }}
                            maxLength={6}
                            keyboardType={"number-pad"}
                        />
                    </View>
                </View>
                <Image
                    source={NewImages.icons.right}
                    style={[globalStyles.normalIcon, {alignSelf: "flex-end", marginBottom: 5}]}
                />
                <View>
                    <AppText2 text={lang[user.lang].home.buying} type={"textContent3"} />
                    <TooltipDropdown
                        paddingHorizontal={0}
                        options={getProductList()}
                        onSelect={index => {
                            setBuying_type(index + 1);
                        }}
                        dropdownWidth={"60%"}
                        selectedIndex={buying_type - 1}>
                        <View
                            style={[
                                styles.dropdownContainer,
                                {
                                    borderColor: getThemeColor("primary", theme),
                                },
                            ]}>
                            <Image
                                source={getSelectedIcon(buying_type)}
                                style={globalStyles.smallIcon}
                            />
                            <Image
                                source={NewImages.themeIcons[theme].listArrowDown}
                                style={globalStyles.tinyIcon}
                            />
                        </View>
                    </TooltipDropdown>
                </View>
                <View>
                    <AppText2 text={lang[user.lang].home.amount} type={"textContent3"} />
                    <View
                        style={[
                            styles.inputContainer,
                            {
                                borderColor: getThemeColor("primary", theme),
                            },
                        ]}>
                        <TextInput
                            returnKeyType={"done"}
                            value={renderNumbers(buying_amount, true, 1).toString()}
                            editable={false}
                            style={{
                                color: getThemeColor("white", theme),
                                fontFamily: Fonts.MontserratSemibold,
                            }}
                            maxLength={6}
                            keyboardType={"number-pad"}
                        />
                    </View>
                </View>
            </View>
            <View
                style={{
                    height: getScreenHeight(25),
                }}
            />
            <BGButton2
                text={lang[user.lang].home.trade}
                style={{
                    alignSelf: "center",
                }}
                onPress={sellProducts}
            />
        </View>
    );
};

export default MarketTrade;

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
        paddingHorizontal: 5,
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
