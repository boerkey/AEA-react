import React, {useState} from "react";
import {Image, Linking, Platform, TouchableOpacity, View} from "react-native";

import {useSelector} from "react-redux";

import {AEAAlert2, AEALoader, AppText2, BGButton2} from "../../Components";
import {lang, NewImages} from "../../Assets";
import {globalStyles, styleConstants} from "../../Helpers";
import {getThemeColor, showToast} from "../../Helpers/globalFunctions";
import {getBonusDetails} from "./logic";
import {requestPurchase, requestSubscription} from "react-native-iap";

const BuyPackage = ({
    packages,
    emeraldProducts,
    subscriptions,
    allPackageDetails,
    showType = "packages",
    onSelectProduct,
    loaded,
}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);
    const gameDetails = useSelector(state => state.authReducer.gameDetails);

    const [showPrompt, setShowPrompt] = useState(false);
    const [showSubscriptionPrompt, setShowSubscriptionPrompt] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState({});
    const [promptTitle, setPromptTitle] = useState("");
    const [promptText, setPromptText] = useState("");

    if (!loaded) {
        return <AEALoader style={{marginTop: "45%"}} size={50} />;
    }

    if (packages.length === 0) {
        return <AppText2 text={lang[user.lang].emeraldShop.noPackagesToBuyForNow} />;
    }

    function getProductType(chosenProduct) {
        const product = chosenProduct ? chosenProduct : selectedProduct;
        return product.productType || product.type;
    }

    function getSubscriptionText() {
        if (getProductType() === "subs" && Platform.OS === "ios") {
            const {price, localizedPrice} = selectedProduct;
            return lang[user.lang].emeraldShop.subscriptionExplanation.replace(
                "{price}",
                localizedPrice,
            );
        }
        return false;
    }

    function getPrice(product) {
        return getProductType(product) === "subs" && Platform.OS === "android"
            ? product.subscriptionOfferDetails[0].pricingPhases.pricingPhaseList[0].formattedPrice
            : product.localizedPrice;
    }

    function getShoppingList() {
        if (showType === "packages") {
            return packages;
        }
        return emeraldProducts;
    }

    function renderPackageAndSubscription(val, title, price, selected) {
        const apiPackage = allPackageDetails.find(apiPack => apiPack.package_id === val.productId);
        return (
            <TouchableOpacity
                style={[
                    globalStyles.flexRowSpaceBetween,
                    {
                        height: 45,
                        backgroundColor: getThemeColor(
                            selected ? "primary" : "mainBackground",
                            theme,
                        ),
                        padding: styleConstants.primaryGap,
                        borderRadius: styleConstants.borderRadius,
                        marginBottom: styleConstants.primaryGap,
                        borderWidth: 1,
                        borderColor: getThemeColor("primary", theme),
                    },
                ]}
                onPress={() => {
                    setSelectedProduct(val);
                    onSelectProduct(val);
                    if (apiPackage) {
                        setPromptText(apiPackage[`${user.lang}_description`]);
                        setPromptTitle(apiPackage[`${user.lang}_name`]);
                        return setShowPrompt(true);
                    }
                }}
                key={val.productId}>
                <AppText2 text={`${title}`} />
                <AppText2 text={price} />
            </TouchableOpacity>
        );
    }

    function renderEmeraldProduct(val, title, price, selected) {
        const bonusDetails = getBonusDetails(gameDetails);
        return (
            <TouchableOpacity
                style={[
                    globalStyles.flexRowSpaceBetween,
                    {
                        height: 45,
                        backgroundColor: getThemeColor(
                            selected ? "primary" : "mainBackground",
                            theme,
                        ),
                        padding: styleConstants.primaryGap,
                        borderRadius: styleConstants.borderRadius,
                        marginBottom: styleConstants.primaryGap,
                        borderWidth: 1,
                        borderColor: getThemeColor("primary", theme),
                    },
                ]}
                onPress={() => {
                    setSelectedProduct(val);
                    onSelectProduct(val);
                }}
                key={val.productId}>
                {bonusDetails && (
                    <TouchableOpacity
                        style={{
                            position: "absolute",
                            right: -8,
                            top: -8,
                            backgroundColor: "#D34433",
                            width: 29,
                            padding: 4,
                            alignItems: "center",
                            borderRadius: styleConstants.borderRadiusXLarge,
                        }}>
                        <AppText2 text={`${bonusDetails.duration}h`} type={"textContent3"} />
                    </TouchableOpacity>
                )}
                <View style={globalStyles.flexRow}>
                    <Image
                        source={NewImages.icons.emerald}
                        style={[globalStyles.smallIcon, {marginRight: styleConstants.sizeM}]}
                    />
                    <AppText2 text={title} />
                    {bonusDetails && (
                        <AppText2 text={`+${bonusDetails.bonus}%`} color={"#D34433"} />
                    )}
                </View>
                <AppText2 text={price} />
            </TouchableOpacity>
        );
    }

    function purchase() {
        const {productId} = selectedProduct;
        try {
            const purchaseObj = {
                [Platform.OS === "ios" ? "sku" : "skus"]:
                    Platform.OS === "ios" ? productId : [productId],
            };
            if (getProductType() === "subs") {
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
            showToast("ERROR: ", err.message);
        }
    }

    return (
        <View style={{width: "85%", alignSelf: "center"}}>
            {getShoppingList().map((val, i) => {
                let title = "";
                if (val.title) {
                    title = val.title.replace("(AEA - Online Strategy)", "");
                    title = title.replace("(AEA - Online Strateji)", "");
                } else {
                    const serverSubscriptionData = subscriptions.find(
                        eachSubs => eachSubs.package_id === val.productId,
                    );
                    title = serverSubscriptionData[`${user.lang}_name`];
                }
                const price = getPrice(val);
                const selected = selectedProduct.productId === val.productId;
                if (showType === "packages") {
                    return renderPackageAndSubscription(val, title, price, selected);
                }
                return renderEmeraldProduct(val, title, price, selected);
            })}

            <AEAAlert2
                prompt={true}
                onClose={() => {
                    setShowPrompt(false);
                    setTimeout(() => {
                        setSelectedProduct({});
                        onSelectProduct({});
                    }, 250);
                }}
                onAccept={purchase}
                bottomText={getSubscriptionText()}
                onBottomTextPress={() => {
                    Linking.openURL("https://aeaonline.info/eula");
                    Linking.openURL("https://aeaonline.info/privacy-policy");
                }}
                minHeight={210}
                text={promptText}
                title={promptTitle}
                isVisible={showPrompt}
                buttonText={lang[user.lang].emeraldShop.purchase}
                bottomComponent={
                    <>
                        <View style={{alignSelf: "flex-end", marginRight: "15%", marginTop: 10}}>
                            <AppText2
                                text={getPrice(selectedProduct)}
                                type={"title"}
                                color={getThemeColor("secondary", theme)}
                            />
                        </View>

                        {getProductType() === "subs" && (
                            <TouchableOpacity
                                onPress={() => {
                                    setShowPrompt(false);
                                    setTimeout(() => setShowSubscriptionPrompt(true), 500);
                                }}
                                style={{marginTop: 25}}>
                                <AppText2
                                    text={lang[user.lang].emeraldShop.readTermsAndCondition}
                                    color={getThemeColor("secondary", theme)}
                                    style={{textDecorationLine: "underline"}}
                                />
                            </TouchableOpacity>
                        )}
                    </>
                }
            />
            <AEAAlert2
                minHeight={530}
                isVisible={showSubscriptionPrompt}
                text={getSubscriptionText()}
                onClose={() => {
                    setShowSubscriptionPrompt(false);
                    setTimeout(() => setShowPrompt(true), 500);
                }}
            />
            {showType !== "packages" && (
                <BGButton2
                    onPress={purchase}
                    text={lang[user.lang].emeraldShop.purchase}
                    disabled={Object.keys(selectedProduct).length === 0}
                    style={{alignSelf: "center"}}
                />
            )}
        </View>
    );
};

export default BuyPackage;
