import React, {Component} from "react";
import {
    Image,
    ImageBackground,
    Linking,
    Platform,
    SafeAreaView,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import {connect} from "react-redux";
import {
    purchaseUpdatedListener,
    purchaseErrorListener,
    initConnection,
    endConnection,
    getProducts,
    getSubscriptions,
    flushFailedPurchasesCachedAsPendingAndroid,
    finishTransaction,
    acknowledgePurchaseAndroid,
    requestSubscription,
    requestPurchase,
} from "react-native-iap";
import AsyncStorage from "@react-native-community/async-storage";

import mapDispatchToProps from "../../Redux/Actions";
import {aeaAxios, FULL_SH, Images, lang, SH, SW} from "../../Helpers";
import {AEAAlert, AppText, BGButton, Header, Loader} from "../../Components";

import {
    DropdownSelectableList,
    renderBonusView,
    renderPremiumExplainTexts,
    renderPremiumImages,
} from "./components";
import {premiumApis} from "../../Apis";
import styles from "./styles";

const premiumTypesArray = [
    {hours: "24", price: 75, name: "GP", type: 1, id: 1},
    {hours: "72", price: 200, name: "GP", type: 1, id: 2},
    {hours: "168", price: 400, name: "GP", type: 1, id: 3},

    {hours: "24", price: 115, name: "WP", type: 1, id: 4},
    {hours: "72", price: 285, name: "WP", type: 1, id: 5},
    {hours: "168", price: 550, name: "WP", type: 1, id: 6},

    {hours: "24", price: 115, name: "BB", type: 1, id: 7},
    {hours: "72", price: 285, name: "BB", type: 1, id: 8},
    {hours: "168", price: 550, name: "BB", type: 1, id: 9},

    {hours: "24", price: 45, name: "BP", type: 1, id: 10},
    {hours: "72", price: 115, name: "BP", type: 1, id: 11},
    {hours: "168", price: 210, name: "BP", type: 1, id: 12},

    {hours: "24", price: 90, name: "LP", type: 1, id: 13},
    {hours: "72", price: 240, name: "LP", type: 1, id: 14},
    {hours: "168", price: 480, name: "LP", type: 1, id: 15},

    {hours: "24", price: 120, name: "ATK_B", type: 2, id: 16},
    {hours: "72", price: 300, name: "ATK_B", type: 2, id: 17},
    {hours: "168", price: 600, name: "ATK_B", type: 2, id: 18},

    {hours: "24", price: 100, name: "DEF_B", type: 2, id: 19},
    {hours: "72", price: 280, name: "DEF_B", type: 2, id: 20},
    {hours: "168", price: 560, name: "DEF_B", type: 2, id: 21},

    {hours: "24", price: 150, name: "DEF_B", type: 2, id: 22},
    {hours: "72", price: 375, name: "DEF_B", type: 2, id: 23},
    {hours: "168", price: 500, name: "DEF_B", type: 2, id: 24},

    {hours: "24", price: 750, name: "DEF_B", type: 2, id: 25},
];

class EmeraldShop extends Component {
    purchaseUpdateSubscription = null;
    purchaseErrorSubscription = null;

    constructor() {
        super();

        this.state = {
            view: 3,
            v2_tab: 1,
            loaded: false,
            selectedPriceTag: false,
            buttonPressed: false,
            array: [],
            alertVisibility: false,
            premiumType: 0,
            premiumTypesArray: premiumTypesArray,
            products: [],
            packages: [],
            subscriptions: [],
            allPackageDetails: [],
            selectedProduct: {},
            packagesLoaded: false,
            gameDetails: "",
            purchasePressed: false,
            showPrompt: false,
            isPackage: false,
            promptTitle: "",
            promptText: "",
            boostData: [],
            productId: "",
            purchase: {},
        };
    }

    componentDidMount() {
        initConnection()
            .then(() => {
                // we make sure that "ghost" pending payment are removed
                // (ghost = failed pending payment that are still marked as pending in Google's native Vending module cache)
                this.checkPendingProduct();
                if (Platform.OS === "android") {
                    flushFailedPurchasesCachedAsPendingAndroid()
                        .catch(() => {
                            // exception can happen here if:
                            // - there are pending purchases that are still pending (we can't consume a pending purchase)
                            // in any case, you might not want to do anything special with the error
                        })
                        .then(() => {
                            this.getPurchaseDetails();

                            this.purchaseUpdateSubscription = purchaseUpdatedListener(purchase => {
                                const receipt = purchase.transactionReceipt;
                                if (receipt) {
                                    this.setState(
                                        {purchaseToken: purchase.purchaseToken, purchase},
                                        () => this.buyEmeralds(),
                                    );
                                }
                            });

                            this.purchaseErrorSubscription = purchaseErrorListener(error => {
                                console.warn("purchaseErrorListener", error);
                                this.setState({purchasePressed: false});
                            });
                        });
                } else {
                    this.getPurchaseDetails();

                    this.purchaseUpdateSubscription = purchaseUpdatedListener(purchase => {
                        const receipt = purchase.transactionReceipt;
                        if (receipt) {
                            this.setState({purchaseToken: purchase.purchaseToken, purchase}, () =>
                                this.buyEmeralds(),
                            );
                        }
                    });

                    this.purchaseErrorSubscription = purchaseErrorListener(error => {
                        console.warn("purchaseErrorListener", error);
                    });
                }
            })
            .catch(e => console.warn(e));

        premiumApis.getBoosts().then(res => {
            this.setState({boostData: res.data});
        });
    }

    componentWillUnmount() {
        if (this.purchaseUpdateSubscription) {
            this.purchaseUpdateSubscription.remove();
            this.purchaseUpdateSubscription = null;
        }
        if (this.purchaseErrorSubscription) {
            this.purchaseErrorSubscription.remove();
            this.purchaseErrorSubscription = null;
        }

        endConnection();
    }

    async checkPendingProduct() {
        let pendingItem = await AsyncStorage.getItem("@purchasedProduct");
        pendingItem = await JSON.parse(pendingItem);
        if (pendingItem) {
            const {
                product: {purchaseToken, productId},
            } = pendingItem;
            await this.completePurchase(productId, purchaseToken);
            this.createFailedPurchase();
        }
    }

    createFailedPurchase(productId, purchaseToken) {
        aeaAxios
            .post("create_failed_purchase", {
                product_id: productId,
                purchase_token: purchaseToken,
            })
            .then(() => {});
    }

    getPurchaseDetails() {
        aeaAxios
            .post("get_purchase_details", {
                token: this.props.user.login_token,
            })
            .then(res => {
                if (res.data.message) {
                    return this.setState({
                        alertText: res.data.message,
                        alertVisibility: true,
                    });
                }
                this.setState({
                    gameDetails: res.data.details,
                    apiStarterPackages: res.data.starter_packages,
                    subscriptions: res.data.subscriptions,
                    allPackageDetails: res.data.all_package_details,
                });
                this.fetchProducts(
                    res.data.purchase_packages,
                    res.data.starter_packages,
                    res.data.subscriptions,
                );
            })
            .catch(e => console.warn(e));
    }

    async fetchProducts(emeraldPackages, starterPackages, subscriptionList) {
        try {
            if (starterPackages.length > 0) {
                const packageIds = [];
                starterPackages.forEach(pack => packageIds.push(pack.package_id));
                let packagesIAP = await getProducts({skus: packageIds});
                packagesIAP = packagesIAP.sort((a, b) => a.price - b.price);
                const subscriptions = await getSubscriptions({
                    skus: subscriptionList.map(sub => sub.package_id),
                });
                this.setState({
                    packages: [...packagesIAP, ...subscriptions],
                    packagesLoaded: true,
                });
            } else {
                this.setState({packagesLoaded: true, packages: []});
            }
            let products = await getProducts({skus: emeraldPackages});
            if (Platform.OS === "ios") {
                products = products.filter(eachProduct => {
                    const exists = starterPackages.find(
                        starterPackage => starterPackage.package_id === eachProduct.productId,
                    );
                    return !exists;
                });
            }
            products = products.sort((a, b) => a.price - b.price);
            this.setState({products, loaded: true});
        } catch (err) {
            alert("ERROR: " + err);
            console.warn(err);
        }
    }

    renderAlert(header, text) {
        this.setState({
            alertText: text,
            alertHeader: header,
            alertVisibility: true,
        });
    }

    refresh() {
        this.props.refresh();
        setTimeout(() => this.setState({buttonPressed: false, purchasePressed: false}), 750);
    }

    buyEmeralds() {
        const {user} = this.props;
        const {
            purchase,
            isPackage,
            buttonPressed,
            purchasePressed,
            productId,
            purchaseToken,
            selectedProduct,
            selectedPriceTag,
        } = this.state;
        if (buttonPressed === true || purchasePressed === false) {
            return;
        }
        this.setState({buttonPressed: true});
        AsyncStorage.setItem(
            "@purchasedProduct",
            JSON.stringify({
                purchase,
                serverDetails: {
                    premium_type: selectedPriceTag,
                    purchase_token: purchaseToken,
                    product_id: productId,
                },
            }),
        );
        if (!isPackage) {
            aeaAxios
                .post("buy_emeralds", {
                    token: user.login_token,
                    user_id: user.id,
                    money_spent: "2$",
                    premium_type: selectedPriceTag,
                    purchase_token: purchaseToken,
                    product_id: productId,
                })
                .then(res => {
                    this.renderAlert("", res.data.result);
                    this.refresh();

                    this.completePurchase(purchaseToken);
                })
                .catch(e => {
                    this.catchAlert();
                });
        } else {
            aeaAxios
                .post(this.getProductType() === "subs" ? "buy_membership" : "buy_package", {
                    package_id: productId,
                    purchase_token: purchaseToken,
                    purchase: this.state.purchase,
                })
                .then(res => {
                    this.completePurchase(purchaseToken);

                    this.renderAlert("", res.data.result);
                    this.getPurchaseDetails();
                    this.refresh();
                });
        }
    }

    async completePurchase(purchaseToken) {
        const {purchase} = this.state;
        if (this.getProductType() === "subs") {
            await acknowledgePurchaseAndroid({token: purchaseToken});
        }
        await finishTransaction({
            purchase,
            isConsumable: this.getProductType() !== "subs",
        });
        return AsyncStorage.removeItem("@purchasedProduct");
    }

    catchAlert() {
        this.renderAlert("", lang[user.lang].common.catchError);
        setTimeout(() => this.setState({buttonPressed: false, purchasePressed: false}), 1500);
    }

    buyBoosts(user) {
        const {premiumType, premiumPrice} = this.state;

        if (premiumType === 0) {
            this.renderAlert("Uh..", lang[user.lang].emeraldShop.choosePremiumType);
            return;
        }

        if (premiumPrice > user.emerald) {
            this.renderAlert("Uhh..", lang[user.lang].emeraldShop.notEnoughEmerald);
            return;
        }

        if (this.state.buttonPressed === true) {
            return;
        }
        this.setState({buttonPressed: true});

        aeaAxios
            .post("buy_boosts", {
                user_id: user.id,
                boost_id: premiumType,
                premium_type: premiumType,
            })
            .then(res => {
                this.renderAlert("", res.data.result);
                this.refresh();
            });
    }

    purchasePremium() {
        const {productId, selectedProduct} = this.state;
        if (this.state.selectedPriceTag === false) {
            this.renderAlert("", lang[this.props.user.lang].emeraldShop.choosePremium);
            return;
        }
        try {
            this.setState({purchasePressed: true});
            const purchaseObj = {
                [Platform.OS === "ios" ? "sku" : "skus"]:
                    Platform.OS === "ios" ? productId : [productId],
            };
            if (this.getProductType() === "subs") {
                return requestSubscription(
                    Platform.OS === "android"
                        ? {
                              subscriptionOffers: [
                                  {
                                      sku: productId,
                                      offerToken:
                                          selectedProduct.subscriptionOfferDetails[0].offerToken,
                                  },
                              ],
                          }
                        : {...purchaseObj},
                );
            }
            return requestPurchase({
                ...purchaseObj,
                andDangerouslyFinishTransactionAutomaticallyIOS: false,
            });
        } catch (err) {
            this.setState({purchasePressed: false});
            console.warn(err.code, err.message);
        }
    }

    getProductType(chosenProduct) {
        const product = chosenProduct ? chosenProduct : this.state.selectedProduct;
        return product.productType || product.type;
    }

    buyStyleImage(user, type, type_id, price) {
        if (price > user.emerald) {
            this.renderAlert("Uhh..", lang[user.lang].emeraldShop.noEmerald);
            return;
        }

        if (this.state.buttonPressed === true) {
            return;
        }
        this.setState({buttonPressed: true});

        aeaAxios
            .post("buy_premium_style", {
                token: user.login_token,
                user_id: user.id,
                type: type,
                type_id: type_id,
                price: price,
            })
            .then(res => {
                this.renderAlert("", res.data.result);
                this.refresh();
            });
    }

    renderEmeraldPrices() {
        const {selectedPriceTag, products, buttonPressed, subscriptions} = this.state;
        const {emeraldPriceContainer, emeraldAmountText, emeraldPriceText} = styles;
        return products.map((val, i) => {
            let title = val.title.replace("(AEA - Online Strategy)", "");
            title = title.replace("(AEA - Online Strateji)", "");

            return (
                <TouchableOpacity
                    onPress={() => {
                        if (buttonPressed === false) {
                            console.warn(val.productId);
                            this.setState({
                                selectedPriceTag: i,
                                isPackage: false,
                                productId: val.productId,
                            });
                        }
                    }}
                    key={i}
                    style={[
                        emeraldPriceContainer,
                        {backgroundColor: i === selectedPriceTag ? "#C2C76C" : "#F6E5C3"},
                    ]}>
                    <View
                        style={{
                            flexDirection: "row",
                            alignItems: "center",
                            justifyContent: "space-between",
                        }}>
                        <Image
                            source={Images.icons.emerald}
                            style={{width: 25 * SW, height: 25 * SW, marginLeft: 5 * SW}}
                        />
                        <Text style={emeraldAmountText}>{title}</Text>
                    </View>
                    <Text style={emeraldPriceText}>{val.localizedPrice}</Text>
                </TouchableOpacity>
            );
        });
    }

    renderPremiumTypes(premiumType, user) {
        const {
            explainContainer,
            premiumPriceContainer,
            emeraldIcon,
            emeraldAmountText2,
            emeraldPriceText,
            seconderTagText,
            explainText,
        } = styles;

        if (this.state.boostData.length > 0) {
            return this.state.boostData.map((item, i) => (
                <View key={i}>
                    <View style={explainContainer}>
                        {renderPremiumExplainTexts(
                            item.hour_variations[0][0],
                            seconderTagText,
                            explainText,
                            user,
                        )}
                        <DropdownSelectableList
                            onSelect={(id, price) =>
                                this.setState({premiumType: id, premiumPrice: price})
                            }
                            selectedId={this.state.premiumType}
                            userLang={user.lang}
                            items={item.hour_variations}
                            durationKey={item.duration_key}
                        />
                    </View>
                </View>
            ));
        }

        return this.state.premiumTypesArray.map((val, i) => {
            let id = i + 1;
            return (
                <View key={i}>
                    <View style={explainContainer}>
                        {renderPremiumExplainTexts(val.id, seconderTagText, explainText, user)}
                        <TouchableOpacity
                            onPress={() =>
                                this.setState({premiumType: id, premiumPrice: val.price})
                            }
                            style={[
                                premiumPriceContainer,
                                {backgroundColor: id === premiumType ? "#C2C76C" : "#F6E5C3"},
                            ]}>
                            <View style={{flexDirection: "row", alignItems: "center"}}>
                                <Image source={Images.icons.time} style={emeraldIcon} />
                                <Text style={emeraldAmountText2}>
                                    {val.hours / 24} {lang[user.lang].emeraldShop.days}
                                </Text>
                            </View>
                            <View
                                style={{
                                    flexDirection: "row",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                }}>
                                <Text style={emeraldPriceText}>
                                    {val.price} {lang[user.lang].emeraldShop.emerald}
                                </Text>
                                <Image
                                    source={Images.icons.emerald}
                                    style={{width: 25 * SW, height: 25 * SW, marginLeft: 5 * SW}}
                                />
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>
            );
        });
    }

    renderV2Tabs(premiumType, user) {
        const {v2_tab} = this.state;
        const {styleImageContainer, styleImage, styleExplanationText, emeraldIcon, stylePriceText} =
            styles;

        if (v2_tab === 1) {
            return (
                <View>
                    <View style={{height: FULL_SH * 0.62}}>
                        <ScrollView>{this.renderPremiumTypes(premiumType, user)}</ScrollView>
                    </View>

                    <BGButton
                        source={Images.buttons.a1}
                        text={lang[user.lang].emeraldShop.activateBoost}
                        style={styles.BGButton}
                        textStyle={styles.bgButtonText}
                        loading={this.state.buttonPressed}
                        onPress={this.buyBoosts.bind(this, user)}
                    />
                </View>
            );
        } else {
            return (
                <View style={{height: FULL_SH * 0.7, marginHorizontal: 15 * SW}}>
                    <Text style={styleExplanationText}>
                        {lang[user.lang].emeraldShop.styleExplain}
                    </Text>

                    <ScrollView showsVerticalScrollIndicator={false}>
                        <View style={{marginTop: 5 * SH}}>
                            <View style={styleImageContainer}>
                                <Image source={renderPremiumImages(1, user)} style={styleImage} />
                                <View
                                    style={{
                                        flexDirection: "column",
                                        alignItems: "center",
                                        justifyContent: "center",
                                    }}>
                                    <View style={{flexDirection: "row", alignItems: "center"}}>
                                        <Text style={stylePriceText}>2000</Text>
                                        <Image
                                            source={Images.icons.emerald}
                                            style={{width: 32 * SW, height: 32 * SW}}
                                        />
                                    </View>
                                </View>
                            </View>
                            <BGButton
                                source={Images.buttons.a1}
                                text={lang[user.lang].emeraldShop.purchase}
                                style={[styles.BGButton]}
                                textStyle={[styles.bgButtonText]}
                                loading={this.state.buttonPressed}
                                onPress={this.buyStyleImage.bind(this, user, 1, 2, 2000)}
                            />
                        </View>

                        <View style={{marginTop: 5 * SH}}>
                            <View style={styleImageContainer}>
                                <Image source={renderPremiumImages(2, user)} style={styleImage} />
                                <View
                                    style={{
                                        flexDirection: "column",
                                        alignItems: "center",
                                        justifyContent: "center",
                                    }}>
                                    <View style={{flexDirection: "row", alignItems: "center"}}>
                                        <Text style={stylePriceText}>5000</Text>
                                        <Image
                                            source={Images.icons.emerald}
                                            style={{width: 32 * SW, height: 32 * SW}}
                                        />
                                    </View>
                                </View>
                            </View>
                            <BGButton
                                source={Images.buttons.a1}
                                text={lang[user.lang].emeraldShop.purchase}
                                style={[styles.BGButton]}
                                textStyle={[styles.bgButtonText]}
                                loading={this.state.buttonPressed}
                                onPress={this.buyStyleImage.bind(this, user, 1, 3, 5000)}
                            />
                        </View>

                        <View style={{marginTop: 5 * SH}}>
                            <View style={styleImageContainer}>
                                <Image source={renderPremiumImages(3, user)} style={styleImage} />
                                <View
                                    style={{
                                        flexDirection: "column",
                                        alignItems: "center",
                                        justifyContent: "center",
                                    }}>
                                    <View style={{flexDirection: "row", alignItems: "center"}}>
                                        <Text style={stylePriceText}>10000</Text>
                                        <Image
                                            source={Images.icons.emerald}
                                            style={{width: 32 * SW, height: 32 * SW}}
                                        />
                                    </View>
                                </View>
                            </View>
                            <BGButton
                                source={Images.buttons.a1}
                                text={lang[user.lang].emeraldShop.purchase}
                                style={[styles.BGButton]}
                                textStyle={[styles.bgButtonText]}
                                loading={this.state.buttonPressed}
                                onPress={this.buyStyleImage.bind(this, user, 1, 4, 10000)}
                            />
                        </View>
                    </ScrollView>
                </View>
            );
        }
    }

    renderViews() {
        const {user} = this.props;

        const {
            view,
            premiumType,
            v2_tab,
            loaded,
            packages,
            gameDetails,
            packagesLoaded,
            buttonPressed,
            selectedPriceTag,
            allPackageDetails,
            subscriptions,
        } = this.state;
        const {
            explainContainer,
            seconderHeadText,
            emeraldPriceContainer,
            emeraldAmountText,
            emeraldPriceText,
        } = styles;

        if (view === 1) {
            if (loaded === true) {
                return (
                    <View>
                        <View style={{marginTop: 10 * SH}}>{this.renderEmeraldPrices()}</View>
                        {gameDetails !== "" && renderBonusView(gameDetails, user)}
                        <BGButton
                            source={Images.buttons.a1}
                            text={lang[user.lang].emeraldShop.purchase}
                            style={[styles.BGButton]}
                            textStyle={[styles.bgButtonText]}
                            loading={this.state.buttonPressed}
                            onPress={() => this.purchasePremium()}
                        />
                    </View>
                );
            } else {
                return <Loader centered />;
            }
        }
        if (view === 2) {
            return (
                <View>
                    <View style={explainContainer}>
                        <View
                            style={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                                marginHorizontal: 25 * SW,
                            }}>
                            <Text
                                onPress={() => this.setState({v2_tab: 1})}
                                style={[
                                    seconderHeadText,
                                    {fontWeight: v2_tab === 1 ? "bold" : "normal"},
                                ]}>
                                {lang[user.lang].emeraldShop.boosts}
                            </Text>
                            <Text
                                onPress={() => this.setState({v2_tab: 2})}
                                style={[
                                    seconderHeadText,
                                    {fontWeight: v2_tab === 2 ? "bold" : "normal"},
                                ]}>
                                {lang[user.lang].emeraldShop.styles}
                            </Text>
                        </View>

                        {this.renderV2Tabs(premiumType, user)}
                    </View>
                </View>
            );
        }
        if (view === 3) {
            if (!packagesLoaded) {
                return <Loader centered />;
            }

            return (
                <View style={styles.packagesContainer}>
                    {packages.length > 0 &&
                        packages.map((val, i) => {
                            let title = "";
                            const apiPackage = allPackageDetails.find(
                                apiPack => apiPack.package_id === val.productId,
                            );
                            if (val.title) {
                                title = val.title.replace("(AEA - Online Strategy)", "");
                                title = title.replace("(AEA - Online Strateji)", "");
                            } else {
                                const serverSubscriptionData = subscriptions.find(
                                    eachSubs => eachSubs.package_id === val.productId,
                                );
                                title = serverSubscriptionData[`${user.lang}_name`];
                            }
                            return (
                                <TouchableOpacity
                                    onPress={() => {
                                        if (buttonPressed === false) {
                                            this.setState({
                                                selectedPriceTag: i,
                                                showPrompt: true,
                                                promptTitle: apiPackage[`${user.lang}_name`],
                                                promptText: apiPackage[`${user.lang}_description`],
                                                productId: val.productId,
                                                selectedProduct: val,
                                                isPackage: true,
                                            });
                                        }
                                    }}
                                    key={i}
                                    style={[
                                        emeraldPriceContainer,
                                        {
                                            backgroundColor:
                                                i === selectedPriceTag ? "#C2C76C" : "#F6E5C3",
                                        },
                                    ]}>
                                    <View
                                        style={{
                                            flexDirection: "row",
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                        }}>
                                        {apiPackage?.available_amount > 0 && (
                                            <AppText
                                                text={`(${apiPackage.available_amount})`}
                                                style={emeraldAmountText}
                                            />
                                        )}
                                        <Text style={emeraldAmountText}>{title}</Text>
                                    </View>
                                    <Text style={emeraldPriceText}>
                                        {this.getProductType(val) === "subs" &&
                                        Platform.OS === "android"
                                            ? val.subscriptionOfferDetails[0].pricingPhases
                                                  .pricingPhaseList[0].formattedPrice
                                            : val.localizedPrice}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    {packages.length === 0 && (
                        <AppText
                            text={lang[user.lang].emeraldShop.noPackagesToBuyForNow}
                            style={styles.noPackagesText}
                        />
                    )}
                </View>
            );
        }
    }

    getSubscriptionText() {
        const {selectedProduct} = this.state;
        if (this.getProductType() === "subs" && Platform.OS === "ios") {
            const {price, localizedPrice} = selectedProduct;
            return lang[this.props.user.lang].emeraldShop.subscriptionExplanation.replace(
                "{price}",
                localizedPrice,
            );
        }
        return false;
    }

    render() {
        const {
            view,
            alertText,
            alertHeader,
            alertVisibility,
            showPrompt,
            promptText,
            purchasePressed,
            promptTitle,
        } = this.state;
        const {user} = this.props;
        const {headText, availableEmeralds, availableEmeraldContainer} = styles;

        return (
            <ImageBackground source={Images.patterns.but3} style={styles.container}>
                <SafeAreaView style={[styles.container]}>
                    <Header
                        title={lang[user.lang].emeraldShop.header}
                        leftIcon
                        onLeft={() => this.props.navigation.pop()}
                        leftsource={Images.icons.left}
                        rightLoading={purchasePressed}
                    />

                    <AEAAlert
                        onClose={() => this.setState({alertVisibility: false})}
                        visible={alertVisibility}
                        text={alertText}
                        header={alertHeader}
                    />

                    <AEAAlert
                        prompt={true}
                        onClose={() => this.setState({showPrompt: false})}
                        onAccept={() => this.purchasePremium()}
                        visible={showPrompt}
                        bottomText={this.getSubscriptionText()}
                        onBottomTextPress={() => {
                            Linking.openURL("https://aeaonline.info/eula");
                            Linking.openURL("https://aeaonline.info/privacy-policy");
                        }}
                        text={promptText}
                        header={promptTitle}
                        okText={lang[user.lang].emeraldShop.purchase}
                    />

                    <ImageBackground style={{flex: 1}} source={Images.patterns.but3}>
                        <View
                            style={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                                marginTop: 5 * SH,
                                marginHorizontal: 20 * SW,
                            }}>
                            <Text
                                onPress={() => this.setState({view: 3, selectedPriceTag: false})}
                                style={[headText, {fontWeight: view === 3 ? "bold" : "normal"}]}>
                                {" "}
                                {lang[user.lang].emeraldShop.buyPackage}{" "}
                            </Text>
                            <Text
                                onPress={() => this.setState({view: 1, selectedPriceTag: false})}
                                style={[headText, {fontWeight: view === 1 ? "bold" : "normal"}]}>
                                {" "}
                                {lang[user.lang].emeraldShop.buyEmeralds}{" "}
                            </Text>
                            <Text
                                onPress={() => this.setState({view: 2, selectedPriceTag: false})}
                                style={[headText, {fontWeight: view === 2 ? "bold" : "normal"}]}>
                                {" "}
                                {lang[user.lang].emeraldShop.useEmeralds}{" "}
                            </Text>
                        </View>
                        <View style={availableEmeraldContainer}>
                            <Text style={availableEmeralds}>
                                {lang[user.lang].emeraldShop.availableEmerald}:{" "}
                                {user.emerald.toFixed(0)}
                            </Text>
                            <Image
                                source={Images.icons.emerald}
                                style={{width: 23 * SW, height: 23 * SW, marginLeft: 10 * SW}}
                            />
                        </View>

                        {this.renderViews()}
                    </ImageBackground>
                </SafeAreaView>
            </ImageBackground>
        );
    }
}

function mapStateToProps(state) {
    return {
        lang: state.authReducer.lang,
        user: state.authReducer.user,
        versionCode: state.authReducer.versionCode,
    };
}

export default connect(mapStateToProps, mapDispatchToProps)(EmeraldShop);
