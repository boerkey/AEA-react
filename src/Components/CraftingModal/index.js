import React, {useEffect, useState} from "react";
import {Alert, View} from "react-native";

import Modal from "react-native-modal";
import {useSelector} from "react-redux";

import {craftingApis} from "../../Apis";
import {AppText2, BackgroundView, BGButton2} from "../index";
import {lang, screenWidth} from "../../Helpers";
import SelectableCards from "../Cards";
import {navigate} from "../../Helpers/navigator";
import {getThemeColor} from "../../Helpers/globalFunctions";

const CraftingModal = ({isVisible, onClose, user, onMessage, onRefresh}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const [craftingData, setCraftingData] = useState([]);
    const [type, setType] = useState(0);

    useEffect(() => {
        craftingApis
            .getCraftingData()
            .then(res => {
                setCraftingData(res.data);
            })
            .catch(e => {
                setTimeout(() => {
                    navigate("Login");
                    Alert.alert("", e.response?.message);
                }, 1500);
            });
    }, []);

    function chooseCrafting() {
        craftingApis.chooseCrafting(type).then(res => {
            if (res.data.message) {
                return onMessage(res.data.message);
            }
            onRefresh(res.data.result);
        });
    }

    function changeCrafting() {
        craftingApis.changeCrafting(type).then(res => {
            if (res.data.message) {
                return onMessage(res.data.message);
            }
            onRefresh(res.data.result);
        });
    }

    function getList() {
        const list = [];
        craftingData.forEach(item => {
            list.push({
                id: item.id,
                text: item[user.lang + "_name"] ?? item["en_name"],
                highlightText: item[user.lang + "_description"] ?? item["en_description"],
            });
        });
        return list;
    }

    function getCurrentCraftingIndex() {
        if (user.crafting) {
            return user.crafting.type - 1;
        }
        return -1;
    }

    return (
        <Modal
            isVisible={isVisible}
            animationIn={"fadeIn"}
            animationOut={"fadeOut"}
            swipeDirection={"down"}
            propagateSwipe
            onSwipeComplete={onClose}
            onBackButtonPress={onClose}
            onBackdropPress={onClose}
            statusBarTranslucent>
            <View style={{alignItems: "center", justifyContent: "center"}}>
                <BackgroundView
                    resizeMode={"stretch"}
                    style={{
                        width: screenWidth(90),
                        backgroundColor: "black",
                        padding: 30,
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: 5,
                    }}>
                    <AppText2
                        text={
                            user.crafting
                                ? `${lang[user.lang].leftDrawer.currentCrafting}: ${
                                      craftingData.find(each => each.id === user.crafting.type)?.[
                                          user.lang + "_name"
                                      ]
                                  }`
                                : lang[user.lang].leftDrawer.crafts
                        }
                        type={"title"}
                        style={{
                            marginBottom: user.crafting ? 0 : 25,
                            textAlign: "center",
                        }}
                        color={getThemeColor("secondary", theme)}
                    />
                    {user.crafting && (
                        <AppText2
                            text={`${lang[user.lang].leftDrawer.successRate}: ${
                                user.crafting.success_rate
                            }%`}
                            style={{
                                marginBottom: 20,
                                textAlign: "center",
                            }}
                            color={getThemeColor("secondary", theme)}
                        />
                    )}
                    <SelectableCards
                        selectedIndex={getCurrentCraftingIndex()}
                        onCardSelect={(i, item) => {
                            setType(item.id);
                        }}
                        list={getList()}
                    />
                    <AppText2
                        text={lang[user.lang].leftDrawer.craftingRate}
                        style={{marginVertical: 30, textAlign: "center", fontSize: 12}}
                        color={getThemeColor("contrastColor", theme)}
                    />
                    <BGButton2
                        onPress={() => (user.crafting ? changeCrafting() : chooseCrafting())}
                        text={
                            user.crafting
                                ? lang[user.lang].leftDrawer.changeCrafting
                                : lang[user.lang].leftDrawer.chooseCrafting
                        }
                        type={"secondary"}
                    />
                </BackgroundView>
            </View>
        </Modal>
    );
};

export default CraftingModal;
