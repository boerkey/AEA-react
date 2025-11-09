import React, {useEffect, useState} from "react";
import {Image, View, StyleSheet, TouchableOpacity, Linking} from "react-native";

import {useDispatch, useSelector} from "react-redux";
import AsyncStorage from "@react-native-community/async-storage";
import {CommonActions, DrawerActions} from "@react-navigation/native";

import {
    AEALoader,
    AppText2,
    Divider,
    Header2,
    ScreenContainer,
    TooltipDropdown,
} from "../../Components";
import {lang, NewImages} from "../../Assets";
import {aeaAxios, globalStyles, screenWidth, styleConstants} from "../../Helpers";
import {getEmpireImage, getThemeColor, playMusic, showToast} from "../../Helpers/globalFunctions";
import {authActions, uiActions} from "../../Redux/Actions";
import {setHeader} from "../../Helpers/aeaAxios";

const Settings = ({navigation}) => {
    const dispatch = useDispatch();
    const user = useSelector(state => state.authReducer.user);
    const theme = useSelector(state => state.uiReducer.theme);

    const [isMuted, setIsMuted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [languages, setLanguages] = useState([]);

    useEffect(() => {
        aeaAxios.get("get_languages").then(res => setLanguages(res.data));
        checkIsMuted();
    }, []);

    function checkIsMuted() {
        AsyncStorage.getItem("isMuted").then(res => setIsMuted(res === "yes"));
    }

    function logout() {
        AsyncStorage.removeItem("login_token");
        navigation.dispatch(DrawerActions.closeDrawer());
        navigation.dispatch(
            CommonActions.reset({
                index: 0,
                routes: [{name: "Login"}],
            }),
        );
        setTimeout(() => {
            setHeader("fff", user.id, user.lang);
            dispatch(authActions.refresh());
        }, 500);
    }

    async function switchMusic() {
        const isMuted = await AsyncStorage.getItem("isMuted");
        if (isMuted === "no") {
            await playMusic("theme", true);
        } else {
            await playMusic("theme", false);
        }
        await AsyncStorage.setItem("isMuted", isMuted === "yes" ? "no" : "yes");
        checkIsMuted();
    }

    function getLanguages() {
        const dataLanguages = [];
        languages.forEach(each => dataLanguages.push({name: each[0], language: each[1]}));
        return dataLanguages;
    }

    function getSelectedLanguageIndex() {
        return languages.findIndex(each => each[1] === user.lang);
    }

    function changeLanguage(lang) {
        setLoading(true);
        aeaAxios
            .post("change_language", {
                lang: lang,
                user_id: user.id,
            })
            .then(res => {
                const data = res.data;
                if (data.result) {
                    dispatch(authActions.refresh());
                }
            })
            .finally(() => setTimeout(() => setLoading(false), 500));
    }

    function changeEmpireImage(empire_image) {
        aeaAxios
            .post("change_empire_image", {
                token: user.login_token,
                user_id: user.id,
                empire_image: empire_image,
            })
            .then(res => {
                dispatch(authActions.refresh());
            });
    }
    function changeVillageStyle(setId) {
        aeaAxios
            .post("change_village_style", {
                set_id: setId,
            })
            .then(res => {
                showToast(res.data.result);
                dispatch(authActions.refresh());
            });
    }

    function getEmpireImages() {
        const list = [];
        const images = user.settings.style_pre1_collection.split("-");
        images.forEach((each, i) => {
            list.push({
                name:
                    lang[user.lang].empireLogos[each] +
                    " " +
                    lang[user.lang].empireNames[user.empire_id],
                icon: getEmpireImage(user.empire_id, parseInt(each)),
                iconSize: 25,
                id: each,
            });
        });
        return list;
    }

    function getVillageStyles() {
        const list = [];
        if (user.settings.style_pre2_collection) {
            const images = user.settings.style_pre2_collection.split("-");
            images.forEach((each, i) => {
                list.push({
                    name: `(${each - 1}) ${lang[user.lang].emeraldShop.villageStyle}`,
                    icon: NewImages.mapIcons.villageIcons[each][4],
                    iconSize: 25,
                    id: each,
                });
            });
        }
        return list;
    }

    if (!user) {
        return <></>;
    }

    return (
        <ScreenContainer>
            <Header2 title={lang[user.lang].leftDrawer.settings} />
            <View style={{flex: 1, paddingVertical: 20}}>
                <View style={{alignSelf: "center", width: screenWidth(90)}}>
                    <AppText2
                        text={lang[user.lang].settings.content}
                        type={"caption1"}
                        style={{marginBottom: 8}}
                    />
                    <View
                        style={{
                            backgroundColor: getThemeColor("mainBackground", theme),
                            paddingVertical: 16,
                            paddingHorizontal: 12,
                            borderRadius: styleConstants.borderRadius,
                        }}>
                        <TouchableOpacity
                            onPress={switchMusic}
                            style={[globalStyles.flexRowSpaceBetween, {paddingHorizontal: 6}]}>
                            <View style={globalStyles.flexRow}>
                                <Image
                                    source={NewImages.themeIcons[theme].sounds}
                                    style={styles.icon}
                                />
                                <AppText2 text={lang[user.lang].settings.sounds} type={"body"} />
                            </View>
                            <AppText2
                                text={lang[user.lang].settings[!isMuted ? "on" : "off"]}
                                type={"body"}
                            />
                        </TouchableOpacity>
                        <Divider />
                        <TouchableOpacity
                            onPress={() => dispatch(uiActions.switchTheme())}
                            style={[globalStyles.flexRowSpaceBetween, {paddingHorizontal: 6}]}>
                            <View style={globalStyles.flexRow}>
                                <Image
                                    source={NewImages.themeIcons[theme].theme}
                                    style={styles.icon}
                                />
                                <AppText2 text={lang[user.lang].settings.darkMode} type={"body"} />
                            </View>
                            <AppText2
                                text={lang[user.lang].settings[theme === "dark" ? "on" : "off"]}
                                type={"body"}
                            />
                        </TouchableOpacity>
                        <Divider />
                        <TooltipDropdown
                            options={getLanguages()}
                            onSelect={index => changeLanguage(getLanguages()[index].language)}
                            selectedIndex={getSelectedLanguageIndex()}>
                            <View style={globalStyles.flexRowSpaceBetween}>
                                <View style={globalStyles.flexRow}>
                                    <Image
                                        source={NewImages.themeIcons[theme].a}
                                        style={styles.icon}
                                    />
                                    <AppText2
                                        text={lang[user.lang].settings.language}
                                        type={"body"}
                                    />
                                </View>
                                <Image
                                    source={NewImages.themeIcons[theme].listArrowDown}
                                    style={styles.icon}
                                />
                            </View>
                        </TooltipDropdown>
                        {getEmpireImages().length > 1 && (
                            <>
                                <Divider />
                                <TooltipDropdown
                                    onSelect={(index, item) => changeEmpireImage(item.id)}
                                    showDropdownIcons={true}
                                    options={getEmpireImages()}>
                                    <View style={globalStyles.flexRowSpaceBetween}>
                                        <View style={globalStyles.flexRow}>
                                            <Image
                                                source={NewImages.themeIcons[theme].a}
                                                style={styles.icon}
                                            />
                                            <AppText2
                                                text={lang[user.lang].settings.empireLogo}
                                                type={"body"}
                                            />
                                        </View>
                                        <Image
                                            source={NewImages.themeIcons[theme].listArrowDown}
                                            style={styles.icon}
                                        />
                                    </View>
                                </TooltipDropdown>
                            </>
                        )}
                        {getVillageStyles().length > 1 && (
                            <>
                                <Divider />
                                <TooltipDropdown
                                    selectedIndex={-1}
                                    onSelect={(index, item) => changeVillageStyle(item.id)}
                                    showDropdownIcons={true}
                                    options={getVillageStyles()}>
                                    <View style={globalStyles.flexRowSpaceBetween}>
                                        <View style={globalStyles.flexRow}>
                                            <Image
                                                source={NewImages.themeIcons[theme].a}
                                                style={styles.icon}
                                            />
                                            <AppText2
                                                text={lang[user.lang].emeraldShop.villageStyle}
                                                type={"body"}
                                            />
                                        </View>
                                        <Image
                                            source={NewImages.themeIcons[theme].listArrowDown}
                                            style={styles.icon}
                                        />
                                    </View>
                                </TooltipDropdown>
                            </>
                        )}
                    </View>

                    <AppText2
                        text={lang[user.lang].settings.privacy}
                        type={"caption1"}
                        style={{marginBottom: 8, marginTop: 26}}
                    />
                    <View
                        style={{
                            backgroundColor: getThemeColor("mainBackground", theme),
                            paddingVertical: 16,
                            paddingHorizontal: 12,
                            borderRadius: styleConstants.borderRadius,
                        }}>
                        <TouchableOpacity
                            onPress={() => Linking.openURL("https://aeaonline.info/privacy-policy")}
                            style={[globalStyles.flexRowSpaceBetween, {paddingHorizontal: 6}]}>
                            <View style={globalStyles.flexRow}>
                                <Image
                                    source={NewImages.themeIcons[theme].infoCircle}
                                    style={styles.icon}
                                />
                                <AppText2
                                    text={lang[user.lang].settings.privacyPolicy}
                                    type={"body"}
                                />
                            </View>
                            <Image
                                source={NewImages.themeIcons[theme].listArrowDown}
                                style={styles.icon}
                            />
                        </TouchableOpacity>
                        <Divider />
                        <TouchableOpacity
                            onPress={() => Linking.openURL("https://aeaonline.info/eula")}
                            style={[globalStyles.flexRowSpaceBetween, {paddingHorizontal: 6}]}>
                            <View style={globalStyles.flexRow}>
                                <Image
                                    source={NewImages.themeIcons[theme].security}
                                    style={styles.icon}
                                />
                                <AppText2
                                    text={lang[user.lang].settings.eula.toUpperCase()}
                                    type={"body"}
                                />
                            </View>
                            <Image
                                source={NewImages.themeIcons[theme].listArrowDown}
                                style={styles.icon}
                            />
                        </TouchableOpacity>
                    </View>
                    <AppText2
                        text={lang[user.lang].settings.login}
                        type={"caption1"}
                        style={{marginBottom: 8, marginTop: 26}}
                    />
                    <View
                        style={{
                            backgroundColor: getThemeColor("mainBackground", theme),
                            paddingVertical: 16,
                            paddingHorizontal: 12,
                            borderRadius: styleConstants.borderRadius,
                        }}>
                        <TouchableOpacity
                            onPress={logout}
                            style={[globalStyles.flexRowSpaceBetween, {paddingHorizontal: 6}]}>
                            <View style={globalStyles.flexRow}>
                                <Image source={NewImages.icons.logout} style={styles.icon} />
                                <AppText2 text={lang[user.lang].settings.logout} type={"body"} />
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
            {loading && <AEALoader modal isVisible={loading} />}
        </ScreenContainer>
    );
};

export default Settings;

const styles = StyleSheet.create({
    icon: {
        height: 13,
        width: 13,
        marginRight: 5,
    },
});
