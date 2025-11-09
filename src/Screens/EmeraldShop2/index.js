import React, {useEffect, useRef, useState} from "react";
import {Image, Platform, View} from "react-native";

import {useDispatch, useSelector} from "react-redux";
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
} from "react-native-iap";
import AsyncStorage from "@react-native-community/async-storage";

import {premiumApis} from "../../Apis";
import {aeaAxios, globalStyles, lang, styleConstants} from "../../Helpers";
import {AppText2, Header2, ScreenContainer} from "../../Components";
import {getRandomId, getThemeColor, showToast} from "../../Helpers/globalFunctions";
import {authActions} from "../../Redux/Actions";
import BuyPackage from "./BuyPackage";
import {NewImages} from "../../Assets";
import {getPackageIds} from "./logic";
import UseEmerald from "./UseEmerald";

const EmeraldShop2 = () => {
    const dispatch = useDispatch();

    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);

    const [products, setProducts] = useState([]);
    const [boosts, setBoosts] = useState([]);
    const [packages, setPackages] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState({});

    const [packagesLoaded, setPackagesLoaded] = useState(false);
    const [productsLoaded, setProductsLoaded] = useState(false);

    const [allPackageDetails, setAllPackageDetails] = useState({});
    const [subscriptions, setSubscriptions] = useState({});

    this.purchaseUpdateSubscription = "";
    this.purchaseErrorSubscription = "";

    const [view, setView] = useState(1);

    useEffect(() => {
        getBoosts();

        initConnection()
            .then(() => {
                // we make sure that "ghost" pending payment are removed
                // (ghost = failed pending payment that are still marked as pending in Google's native Vending module cache)
                // checkPendingProduct();
                if (Platform.OS === "android") {
                    flushFailedPurchasesCachedAsPendingAndroid()
                        .catch(() => {
                            // exception can happen here if:
                            // - there are pending purchases that are still pending (we can't consume a pending purchase)
                            // in any case, you might not want to do anything special with the error
                        })
                        .then(() => {
                            getPurchaseDetails();

                            this.purchaseUpdateSubscription = purchaseUpdatedListener(purchase => {
                                const receipt = purchase.transactionReceipt;
                                if (receipt) {
                                    buyEmeralds(purchase);
                                }
                            });

                            this.purchaseErrorSubscription = purchaseErrorListener(error => {
                                console.warn("purchaseErrorListener", error);
                            });
                        });
                } else {
                    getPurchaseDetails();

                    this.purchaseUpdateSubscription = purchaseUpdatedListener(purchase => {
                        const receipt = purchase.transactionReceipt;
                        if (receipt) {
                            buyEmeralds(purchase);
                        }
                    });

                    this.purchaseErrorSubscription = purchaseErrorListener(error => {
                        console.warn("purchaseErrorListener", error);
                    });
                }
            })
            .catch(e => console.warn(e));

        return () => {
            if (this.purchaseUpdateSubscription) {
                this.purchaseUpdateSubscription.remove();
                this.purchaseUpdateSubscription = null;
            }
            if (this.purchaseErrorSubscription) {
                this.purchaseErrorSubscription.remove();
                this.purchaseErrorSubscription = null;
            }

            endConnection();
        };
    }, []);

    function getBoosts() {
        premiumApis.getBoosts().then(res => {
            setBoosts(res.data);
        });
    }

    function getPurchaseDetails() {
        aeaAxios
            .post("get_purchase_details", {
                token: user.login_token,
            })
            .then(res => {
                if (res.data.message) {
                    return showToast(res.data.message);
                }
                setAllPackageDetails(res.data.all_package_details);
                setSubscriptions(res.data.subscriptions);
                fetchProductsFromTheStore(
                    res.data.purchase_packages,
                    res.data.starter_packages,
                    res.data.subscriptions,
                );
            })
            .catch(e => console.warn(e));
    }

    async function fetchProductsFromTheStore(emeraldPackages, starterPackages, subscriptionList) {
        try {
            if (starterPackages.length > 0) {
                const packageIds = [];
                starterPackages.forEach(pack => packageIds.push(pack.package_id));
                let packagesIAP = await getProducts({skus: packageIds});
                packagesIAP = packagesIAP.sort((a, b) => a.price - b.price);
                const subscriptions = await getSubscriptions({
                    skus: subscriptionList.map(sub => sub.package_id),
                });
                setPackages([...packagesIAP, ...subscriptions]);
            }
            setPackagesLoaded(true);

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
            setProducts(products);
            setProductsLoaded(true);
        } catch (err) {
            showToast("Error: " + err);
        }
    }

    function buyEmeralds(purchase) {
        let {purchaseToken, productId, transactionReceipt} = purchase;
        const isPackage = getPackageIds().includes(productId);

        AsyncStorage.setItem(
            "@purchasedProduct",
            JSON.stringify({
                purchase,
                serverDetails: {
                    premium_type: 1,
                    purchase_token: purchaseToken,
                    product_id: productId,
                },
            }),
        );
        purchaseToken = purchaseToken ? purchaseToken : getRandomId();
        if (!isPackage) {
            aeaAxios
                .post("buy_emeralds", {
                    token: user.login_token,
                    user_id: user.id,
                    money_spent: "2$",
                    premium_type: 1,
                    purchase_token: purchaseToken,
                    transaction_receipt: transactionReceipt,
                    product_id: productId,
                })
                .then(res => {
                    showToast(res.data.result);
                    refresh();

                    completePurchase(purchase);
                })
                .catch(e => {
                    catchAlert();
                });
        } else {
            aeaAxios
                .post(getProductType() === "subs" ? "buy_membership" : "buy_package", {
                    package_id: productId,
                    purchase_token: purchaseToken,
                    transaction_receipt: transactionReceipt,
                })
                .then(res => {
                    showToast(res.data.result);

                    completePurchase(purchase);
                    getPurchaseDetails();
                    refresh();
                })
                .catch(e => catchAlert());
        }
    }

    function getProductType(chosenProduct) {
        const product = chosenProduct ? chosenProduct : selectedProduct;
        return product.productType || product.type;
    }

    async function completePurchase(purchase) {
        const {purchaseToken} = purchase;
        if (getProductType() === "subs") {
            await acknowledgePurchaseAndroid({token: purchaseToken});
        }
        await finishTransaction({
            purchase,
            isConsumable: getProductType() !== "subs",
        });
        return AsyncStorage.removeItem("@purchasedProduct");
    }

    function refresh() {
        dispatch(authActions.refresh());
    }
    function catchAlert() {
        showToast(lang[user.lang].common.catchError);
    }

    return (
        <ScreenContainer>
            <Header2
                title={lang[user.lang].emeraldShop.header}
                rightComponent={
                    <View style={[globalStyles.flexRow, {position: "absolute", right: 5}]}>
                        <AppText2
                            color={getThemeColor("primary", theme)}
                            text={user.emerald}
                            type={"body"}
                            number={2}
                            style={{marginRight: styleConstants.sizeS}}
                        />
                        <Image source={NewImages.icons.emerald} style={globalStyles.smallIcon} />
                    </View>
                }
            />
            <View style={{padding: styleConstants.primaryGap}}>
                <View
                    style={[
                        globalStyles.flexRowSpaceBetween,
                        {paddingHorizontal: styleConstants.primaryGap},
                    ]}>
                    <AppText2
                        onPress={() => {
                            setView(1);
                        }}
                        text={lang[user.lang].emeraldShop.buyPackage}
                        type={"subTitle"}
                        color={getThemeColor(view === 1 ? "primary" : "textColor", theme)}
                    />
                    <AppText2
                        onPress={() => {
                            setView(2);
                        }}
                        text={lang[user.lang].emeraldShop.buyEmeralds}
                        type={"subTitle"}
                        color={getThemeColor(view === 2 ? "primary" : "textColor", theme)}
                    />
                    <AppText2
                        onPress={() => setView(3)}
                        text={lang[user.lang].emeraldShop.useEmeralds}
                        type={"subTitle"}
                        color={getThemeColor(view === 3 ? "primary" : "textColor", theme)}
                    />
                </View>
                <View style={{marginTop: styleConstants.sizeL}}>
                    {view === 1 && (
                        <BuyPackage
                            packages={packages}
                            subscriptions={subscriptions}
                            allPackageDetails={allPackageDetails}
                            onSelectProduct={setSelectedProduct}
                            loaded={packagesLoaded}
                        />
                    )}
                    {view === 2 && (
                        <BuyPackage
                            packages={packages}
                            subscriptions={subscriptions}
                            allPackageDetails={allPackageDetails}
                            emeraldProducts={products}
                            showType={"emeralds"}
                            onSelectProduct={setSelectedProduct}
                            loaded={productsLoaded}
                        />
                    )}
                    {view === 3 && <UseEmerald boosts={boosts} />}
                </View>
            </View>
        </ScreenContainer>
    );
};

export default EmeraldShop2;
