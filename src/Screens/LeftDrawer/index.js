import React, {useState, useEffect} from "react";
import {
    StyleSheet,
    View,
    ImageBackground,
    TouchableOpacity,
    ScrollView,
    Platform,
    SafeAreaView,
    Image,
    Linking,
} from "react-native";

import storage from "@react-native-firebase/storage";
import {DrawerActions, CommonActions} from "@react-navigation/native";
import {launchImageLibrary} from "react-native-image-picker";
import ImagePicker from "react-native-image-crop-picker";
import {connect} from "react-redux";
import {useCopilot} from "react-native-copilot";

import mapDispatchToProps from "../../Redux/Actions";
import {AEALoader, AppText2, Avatar, EasyButton2} from "../../Components";
import {SW, SH, aeaAxios, lang, styleConstants, globalStyles, globalFunctions} from "../../Helpers";
import {craftingApis, notificationApis} from "../../Apis";
import {getRandomId, getThemeColor, hasPremium, showToast} from "../../Helpers/globalFunctions";
import CraftingModal from "../../Components/CraftingModal";
import {NewImages} from "../../Assets";
import {DoCrafting} from "./components";

const LeftDrawer = props => {
    const copilot = useCopilot();
    const {user, gameDetails, theme, gameValues, navigation} = props;
    const [showCraftingModal, setShowCraftingModal] = useState(false);

    // Replicate componentDidMount logic
    useEffect(() => {
        const introTimeout = setTimeout(() => globalFunctions.playMusic("intro"), 1000);
        const themeTimeout = setTimeout(() => globalFunctions.playMusic("theme"), 5000);
        return () => {
            clearTimeout(introTimeout);
            clearTimeout(themeTimeout);
        };
    }, []);

    const uploadImageWithFirebase = async (uri, fileName) => {
        try {
            const ref = storage().ref("ProfileImages").child(fileName);
            await ref.putFile(uri);
            const downloadURL = await ref.getDownloadURL();
            await aeaAxios.post("change_profile_image_via_firebase", {
                user_id: user.id,
                imgUrl: downloadURL,
            });
            // Call refresh (from Redux actions) after a successful upload
            props.refresh(null);
        } catch (e) {
            console.warn(e);
        }
    };

    // Common function to validate and handle the picked image
    const handlePickedImage = imageData => {
        const {size, mime, path, uri, fileSize, type} = imageData;
        const actualSize = size || fileSize;
        const actualMime = mime || type;
        const actualUri = path || uri;
        const maxImgSize = gameValues?.max_image_kb || 400000;

        if (actualMime.includes("gif") && !hasPremium(user)) {
            return showToast(lang[user.lang].leftDrawer.onlyPremiumMember);
        }

        if (actualSize > maxImgSize) {
            let warning = lang[user.lang].leftDrawer.bigImage;
            warning = warning.replace("{imageSize}", maxImgSize / 1000);
            return showToast(warning);
        }

        uploadImageWithFirebase(actualUri, getRandomId());
    };

    const pickImage = () => {
        // Instead of setting state to trigger a warning, simply show a toast message
        if (user.emerald < 5) {
            return showToast(lang[user.lang].leftDrawer.notEnoughEmerald || "Not enough emerald");
        }

        const options = {quality: 0.4, mediaType: "photo"};

        if (Platform.OS === "android") {
            ImagePicker.openPicker({mediaType: "image"}).then(handlePickedImage).catch(console.log);
        } else {
            launchImageLibrary(options)
                .then(response => {
                    if (response.errorCode) {
                        return showToast(lang[user.lang].leftDrawer.imagePermissionIssue);
                    }
                    if (response.assets && response.assets.length) {
                        handlePickedImage(response.assets[0]);
                    }
                })
                .catch(console.log);
        }
    };

    // Helper to navigate into nested Root stack inside the Drawer
    const navigateTo = (screen, params) => {
        navigation.dispatch(DrawerActions.closeDrawer());
        navigation.dispatch(
            CommonActions.navigate({name: "Root", params: {screen, params}}),
        );
    };

    const craft = () => {
        craftingApis.craft().then(res => {
            if (res.data.result) {
                props.refresh(null);
            }
            showToast(res.data.message || res.data.result);
        });
    };

    if (!user || !gameDetails) {
        return (
            <ImageBackground
                source={NewImages.backgrounds.theme[theme].leftDrawer}
                style={{flex: 1, justifyContent: "center", alignItems: "center"}}>
                <AEALoader />
            </ImageBackground>
        );
    }

    const dayLabel = user.lang === "tr" ? "Gün" : "Day";

    return (
        <ImageBackground
            source={NewImages.backgrounds.theme[theme].leftDrawer}
            style={{flex: 1, padding: styleConstants.primaryGap}}>
            <SafeAreaView style={{alignItems: "center"}}>
                <CraftingModal
                    onMessage={message => showToast(message)}
                    onRefresh={message => {
                        setShowCraftingModal(false);
                        props.refresh(null, message);
                    }}
                    user={user}
                    isVisible={showCraftingModal}
                    onClose={() => setShowCraftingModal(false)}
                />

                <ScrollView
                    contentContainerStyle={{alignItems: "center"}}
                    showsVerticalScrollIndicator={false}>
                    <Avatar onPress={pickImage} source={user.img_url} size={72} />
                    <TouchableOpacity onPress={() => navigateTo("Profile")}>
                        <AppText2 text={user.name} type="body" centered />
                        <AppText2
                            centered
                            text={lang[user.lang].leftDrawer.editProfile}
                            color={getThemeColor("textColor", theme)}
                            style={{textDecorationLine: "underline"}}
                            type="caption1"
                        />
                    </TouchableOpacity>

                    <View style={{alignSelf: "flex-start"}}>
                        <AppText2
                            text={lang[user.lang].leftDrawer.game}
                            type="caption1"
                            color={getThemeColor("textColor", theme)}
                            style={{
                                marginBottom: styleConstants.sizeM,
                                marginTop: styleConstants.primaryGap,
                            }}
                        />
                    </View>

                    <DoCrafting
                        text={
                            user.crafting
                                ? `${lang[user.lang].leftDrawer.doCrafting} (${
                                      user.crafting.level
                                  })`
                                : lang[user.lang].leftDrawer.chooseCrafting
                        }
                        onLongPress={() => setShowCraftingModal(true)}
                        onPress={() => (user.crafting ? craft() : setShowCraftingModal(true))}
                    />

                    {(user.role === 3 || user.role === 5) && (
                        <EasyButton2
                            text={lang[user.lang].leftDrawer.moderationPanel}
                            containerStyle={styles.touchableTextContainer}
                            onPress={() => navigateTo("ModerationPanel")}
                        />
                    )}

                    <EasyButton2
                        text={lang[user.lang].leftDrawer.emeraldShop}
                        containerStyle={styles.touchableTextContainer}
                        onPress={() => navigateTo("EmeraldShop")}
                    />
                    <EasyButton2
                        text={lang[user.lang].leftDrawer.clanPage}
                        containerStyle={styles.touchableTextContainer}
                        onPress={() => navigateTo("ClanPage2")}
                    />
                    <EasyButton2
                        text={lang[user.lang].leftDrawer.arena}
                        containerStyle={styles.touchableTextContainer}
                        onPress={() => navigateTo("Arena")}
                    />
                    <EasyButton2
                        text={lang[user.lang].leftDrawer.wars}
                        containerStyle={styles.touchableTextContainer}
                        onPress={() => navigateTo("Wars")}
                    />
                    <EasyButton2
                        text={lang[user.lang].leftDrawer.agreement}
                        containerStyle={styles.touchableTextContainer}
                        onPress={() => navigateTo("Agreements")}
                    />
                    <EasyButton2
                        text={lang[user.lang].leftDrawer.tutorials}
                        containerStyle={styles.touchableTextContainer}
                        onPress={() => navigateTo("Tutorials")}
                    />
                    <EasyButton2
                        text={lang[user.lang].leftDrawer.ranks}
                        containerStyle={styles.touchableTextContainer}
                        onPress={() => navigateTo("Ranks")}
                    />
                    <EasyButton2
                        text={lang[user.lang].leftDrawer.events}
                        containerStyle={styles.touchableTextContainer}
                                    onPress={() => navigateTo("Events")}
                    />
                    <EasyButton2
                        text={lang[user.lang].leftDrawer.gameHistory}
                        containerStyle={styles.touchableTextContainer}
                        onPress={() => navigateTo("GameHistory")}
                    />

                    <View style={{alignSelf: "flex-start"}}>
                        <AppText2
                            text={lang[user.lang].leftDrawer.settings}
                            type="caption1"
                            color={getThemeColor("textColor", theme)}
                            style={{marginTop: styleConstants.primaryGap}}
                        />
                    </View>
                    <EasyButton2
                        text={lang[user.lang].leftDrawer.settings}
                        containerStyle={styles.touchableTextContainer}
                        onPress={() => navigateTo("Settings")}
                    />
                    <EasyButton2
                        text={lang[user.lang].leftDrawer.showWalkThrough}
                        containerStyle={styles.touchableTextContainer}
                        onPress={() => {
                            navigation.dispatch(DrawerActions.closeDrawer());
                            setTimeout(() => copilot.start(), 1000);
                        }}
                    />

                    <View style={{alignSelf: "flex-start"}}>
                        <AppText2
                            text={lang[user.lang].leftDrawer.joinUs}
                            type="caption1"
                            color={getThemeColor("textColor", theme)}
                            style={{marginTop: styleConstants.primaryGap}}
                        />
                        <View
                            style={[globalStyles.flexRow, {marginVertical: styleConstants.sizeS}]}>
                            <TouchableOpacity
                                onPress={() => {
                                    Linking.openURL(gameDetails.game_details.discord);
                                    notificationApis.externalLinkOpen(
                                        gameDetails.game_details.discord,
                                    );
                                }}>
                                <Image
                                    source={NewImages.themeIcons[theme].logoDiscord}
                                    style={globalStyles.smallIcon}
                                />
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={() => {
                                    Linking.openURL(gameDetails.game_details.telegram);
                                    notificationApis.externalLinkOpen(
                                        gameDetails.game_details.telegram,
                                    );
                                }}
                                style={{marginLeft: styleConstants.sizeS}}>
                                <Image
                                    source={NewImages.themeIcons[theme].logoTelegram}
                                    style={globalStyles.smallIcon}
                                />
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={{alignSelf: "flex-start", marginTop: styleConstants.sizeS}}>
                        <AppText2 text="v8.0.32" type="caption1" />
                        <AppText2 text={`Online: ${gameDetails.online_users}`} type="caption1" />
                        <AppText2
                            text={`${dayLabel} ${gameDetails.game_details.days} | ${
                                gameDetails.game_details[`season_name_${user.lang}`] || ""
                            }`}
                            type="caption1"
                        />
                    </View>
                    <View style={{height: 8 * SH}} />
                </ScrollView>
            </SafeAreaView>
        </ImageBackground>
    );
};

const mapStateToProps = state => ({
    lang: state.authReducer.lang,
    user: state.authReducer.user,
    gameDetails: state.authReducer.gameDetails,
    details: state.authReducer.details,
    gameValues: state.commonReducer.gameValues,
    iosAdIds: state.authReducer.iosAdIds,
    androidAdIds: state.authReducer.androidAdIds,
    craftCounter: state.authReducer.craftCounter,
    theme: state.uiReducer.theme,
});

export default connect(mapStateToProps, mapDispatchToProps)(LeftDrawer);

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    addImageContainer: {
        height: 100 * SW,
        width: 160 * SW,
        borderWidth: SW,
        borderColor: "#F6E5C3",
        justifyContent: "center",
        alignItems: "center",
        marginTop: 5 * SH,
    },
    addImageText: {
        fontSize: 14 * SW,
        textAlign: "center",
    },
    profileImage: {
        height: 90 * SW,
        width: 160 * SW,
        marginTop: 5 * SH,
        borderRadius: 5,
    },
    touchableTextContainer: {
        marginTop: styleConstants.sizeM,
    },
    touchableTextContainer2: {
        backgroundColor: "rgba(255,252,221, 0.4)",
        marginTop: 5.25 * SH,
        height: 40 * SW,
        width: 150 * SW,
        borderRadius: 5 * SW,
        alignItems: "center",
        justifyContent: "center",
    },
    emeraldContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 4 * SH,
    },
    emerald: {
        width: 20 * SW,
        height: 20 * SW,
        marginRight: 2 * SW,
    },
    emeraldText: {
        fontSize: 13 * SW,
        fontWeight: "bold",
    },
    coin: {
        width: 28 * SW,
        height: 28 * SW,
        marginRight: -3 * SW,
        marginLeft: 5 * SW,
    },
});
