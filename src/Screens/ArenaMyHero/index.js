import React, {useEffect, useRef, useState} from "react";
import {TouchableOpacity, View, StyleSheet, Image, ScrollView} from "react-native";

import {useDispatch, useSelector} from "react-redux";
import {launchImageLibrary} from "react-native-image-picker";

import {AEAInput2, AppText2, Avatar, BGButton2, Header2, ScreenContainer} from "../../Components";
import {lang, NewImages} from "../../Assets";
import {aeaAxios, globalStyles, styleConstants} from "../../Helpers";
import {getThemeColor, showToast} from "../../Helpers/globalFunctions";
import {authActions} from "../../Redux/Actions";
import HeroStatContainer from "./HeroStatContainer";
import HeroSkillContainer from "./HeroSkillContainer";
import HeroBars from "./HeroBarsContainer";

const ArenaMyHero = () => {
    const dispatch = useDispatch();

    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);
    const hero = useSelector(state => state.authReducer.hero);

    const [imgUri, setImgUri] = useState("");
    const [perk, setPerk] = useState(0);

    const [heroName, setHeroName] = useState(hero.name);

    useEffect(() => {
        dispatch(authActions.getHero());
    }, []);

    function pickImage() {
        const options = {
            title: lang[user.lang].leftDrawer.selectAvatar,
            selectionLimit: 1,
            quality: 0.4,
            storageOptions: {
                skipBackup: true,
                path: "images",
            },
        };

        launchImageLibrary(options, response => {
            const {didCancel, errorCode, assets} = response;
            if (errorCode) {
                console.warn(errorCode);
            }
            if (assets?.length) {
                const {uri, fileName, fileSize} = assets[0];
                if (fileSize > 75000) {
                    showToast("Max 75kb");
                    return;
                }
                if (hero) {
                    dispatch(authActions.changeHeroImage(uri));
                } else {
                    setImgUri(uri);
                }
                // return onImageSelected(uri, fileName);
            }
        });
    }

    function createHero() {
        if (!heroName || perk === 0) {
            return showToast(lang[user.lang].heroSection.fillAll);
        }
        dispatch(authActions.createHero(heroName, perk, imgUri));
    }

    function changeHeroName() {
        return aeaAxios
            .post("change_hero_name", {
                name: heroName,
            })
            .then(res => {
                if (res.data.message) {
                    return showToast(res.data.message);
                }
                dispatch(authActions.getHero());
            });
    }

    return (
        <ScreenContainer>
            <Header2 title={hero ? hero.name : lang[user.lang].heroSection.createHero} />
            <ScrollView>
                <View style={{padding: styleConstants.sizeL, alignItems: "center"}}>
                    <Avatar
                        source={hero ? hero.img_url : imgUri ? {uri: imgUri} : ""}
                        onPress={pickImage}
                        ignoreGetImage={!!imgUri}
                    />
                    <AppText2
                        text={lang[user.lang].common.pressToAddImage}
                        style={{marginTop: styleConstants.sizeM}}
                        color={getThemeColor("textColor", theme)}
                    />
                    {hero && <HeroBars />}
                    <View style={{marginTop: styleConstants.sizeL}}>
                        <AEAInput2
                            label={lang[user.lang].heroSection.heroName}
                            placeholder={"..."}
                            onChangeText={text => setHeroName(text)}
                            containerStyle={{marginBottom: styleConstants.primaryGap}}
                            maxLength={12}
                            rightIcon={
                                hero &&
                                heroName.trim().length > 0 &&
                                heroName !== hero.name && (
                                    <Image
                                        source={NewImages.icons.tick}
                                        style={globalStyles.smallIcon}
                                    />
                                )
                            }
                            onRightPressed={changeHeroName}
                        />
                        {!hero && (
                            <View style={{marginTop: styleConstants.sizeL}}>
                                <AppText2
                                    text={lang[user.lang].heroSection.perk1.title}
                                    style={{marginBottom: styleConstants.sizeL}}
                                    type={"h3"}
                                />
                                <TouchableOpacity
                                    onPress={() => setPerk(1)}
                                    style={[
                                        styles.perkContainer,
                                        {
                                            borderColor: getThemeColor("primary", theme),
                                            backgroundColor: getThemeColor(
                                                perk === 1 ? "primary" : "mainBackground",
                                                theme,
                                            ),
                                        },
                                    ]}>
                                    <AppText2
                                        text={lang[user.lang].heroSection.perk1[0]}
                                        type={"subTitle"}
                                    />
                                    <AppText2
                                        text={lang[user.lang].heroSection.perk1Bonuses[0]}
                                        type={"textContent3"}
                                    />
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={() => setPerk(2)}
                                    style={[
                                        styles.perkContainer,
                                        {
                                            borderColor: getThemeColor("primary", theme),
                                            backgroundColor: getThemeColor(
                                                perk === 2 ? "primary" : "mainBackground",
                                                theme,
                                            ),
                                        },
                                    ]}>
                                    <AppText2
                                        text={lang[user.lang].heroSection.perk1[1]}
                                        type={"subTitle"}
                                    />
                                    <AppText2
                                        text={lang[user.lang].heroSection.perk1Bonuses[1]}
                                        type={"textContent3"}
                                    />
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={() => setPerk(3)}
                                    style={[
                                        styles.perkContainer,
                                        {
                                            borderColor: getThemeColor("primary", theme),
                                            backgroundColor: getThemeColor(
                                                perk === 3 ? "primary" : "mainBackground",
                                                theme,
                                            ),
                                        },
                                    ]}>
                                    <AppText2
                                        text={lang[user.lang].heroSection.perk1[2]}
                                        type={"subTitle"}
                                    />
                                    <AppText2
                                        text={lang[user.lang].heroSection.perk1Bonuses[2]}
                                        type={"textContent3"}
                                    />
                                </TouchableOpacity>
                            </View>
                        )}
                        {hero && <HeroStatContainer />}
                        {hero && <HeroSkillContainer />}
                        {!hero && (
                            <View style={[globalStyles.flexRow, {alignSelf: "center"}]}>
                                <Image
                                    source={NewImages.icons.coin}
                                    style={[globalStyles.tinyIcon, {marginRight: 5}]}
                                />
                                <AppText2 text={lang[user.lang].heroSection.createHeroCost} />
                            </View>
                        )}
                        {!hero && (
                            <BGButton2
                                text={lang[user.lang].heroSection.createHero}
                                style={{
                                    marginTop: styleConstants.sizeL,
                                    alignSelf: "center",
                                }}
                                onPress={createHero}
                            />
                        )}
                    </View>
                </View>
            </ScrollView>
        </ScreenContainer>
    );
};

export default ArenaMyHero;

const styles = StyleSheet.create({
    perkContainer: {
        width: 300,
        height: 52,
        borderRadius: styleConstants.borderRadius,
        marginBottom: styleConstants.primaryGap,
        alignItems: "center",
        flexDirection: "row",
        justifyContent: "space-between",
        padding: 12,
        borderWidth: 1,
    },
    divider: {
        height: "90%",
        width: 1,
    },
    statContainer: {
        height: 100,
        marginBottom: styleConstants.primaryGap,
        borderRadius: styleConstants.borderRadiusXLarge,
        padding: styleConstants.primaryGap,
        flexDirection: "row",
        alignItems: "center",
    },
});
