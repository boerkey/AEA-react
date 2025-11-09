import React, {useEffect, useRef, useState} from "react";
import {Image, TextInput, TouchableOpacity, View} from "react-native";

import {launchImageLibrary} from "react-native-image-picker";
import {useSelector} from "react-redux";

import {
    aeaAxios,
    globalFunctions,
    globalStyles,
    lang,
    screenWidth,
    styleConstants,
} from "../../../Helpers";
import {AEAInput2, AppText2, Avatar, BGButton2, Divider} from "../../../Components";
import {getThemeColor, showToast} from "../../../Helpers/globalFunctions";
import {Fonts, NewImages} from "../../../Assets";

const CreateEpigraph = ({getEpigraphs}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);
    const gameValues = useSelector(state => state.commonReducer.gameValues);

    const [epigraphDuration, setEpigraphDuration] = useState(24);
    const [highlight, setHighlight] = useState(0);
    const [uri, setUri] = useState("");
    const [imageName, setImageName] = useState("");
    const [loading, setLoading] = useState(false);

    const title = useRef("");
    const titleRef = useRef(null);
    const text = useRef("");
    const textRef = useRef(null);

    function pickImage() {
        const options = {
            title: lang[user.lang].leftDrawer.selectAvatar,
            quality: 0.4,
            storageOptions: {
                skipBackup: true,
                path: "images",
            },
        };

        launchImageLibrary(options, response => {
            const {didCancel, errorCode, assets} = response;
            if (assets.length) {
                const {uri, fileName, fileSize} = assets[0];

                if (fileSize > 250000) {
                    showToast("Max 250kb");
                    return;
                }

                setUri(uri);
                setImageName(fileName);
            }
        });
    }

    function resetStates() {
        textRef.current?.setNativeProps({
            text: "",
        });
        titleRef.current?.setNativeProps({
            text: "",
        });
        title.current = "";
        text.current = "";
    }

    async function createEpigraph() {
        let emeraldPrice = renderEmeraldPrice();

        if (emeraldPrice > user.emerald) {
            return showToast(lang[user.lang].epigraphs.notEnoughEmerald);
        }

        if (title.current.length < 5 || text.current.length < 50) {
            return showToast(lang[user.lang].epigraphs.titleAndText);
        }

        const data = new FormData();
        data.append("user_id", user.id);
        data.append("title", title.current);
        data.append("text", text.current);
        data.append("emerald_price", emeraldPrice);
        data.append("token", user.login_token);
        data.append("highlight", highlight);
        data.append("duration", epigraphDuration);
        if (uri) {
            let imageUrl = await globalFunctions.uploadImageToFirebase(uri, imageName);
            data.append("imageUrl", imageUrl);
        }

        setLoading(true);
        aeaAxios
            .post("write_epigraph", data, {
                headers: {
                    Accept: "application/json",
                    "Content-Type": "multipart/form-data",
                },
            })
            .then(res => {
                const {result, message} = res.data;
                if (result) {
                    resetStates();
                    showToast(result);
                    getEpigraphs();
                } else {
                    showToast(message);
                }
            })
            .finally(() => setLoading(false));
    }

    function renderEmeraldPrice() {
        let durationPrice =
            ((epigraphDuration - 24) / 12) * gameValues.epigraph_extra_duration_price;
        durationPrice = durationPrice < 0 ? 0 : durationPrice;
        let highlightPrice = highlight * gameValues.epigraph_highlight_price;

        return durationPrice + highlightPrice;
    }

    function changeDurationHours(newHours = 12) {
        let lastDuration = epigraphDuration + newHours;
        lastDuration =
            lastDuration > gameValues.epigraph_max_duration_hours
                ? gameValues.epigraph_max_duration_hours
                : lastDuration;
        lastDuration = lastDuration < 12 ? 12 : lastDuration;
        setEpigraphDuration(lastDuration);
    }
    return (
        <View
            style={{
                paddingVertical: styleConstants.sizeM,
                width: screenWidth(76),
                alignSelf: "center",
                alignItems: "center",
            }}>
            <Avatar source={uri ? {uri} : ""} onPress={pickImage} ignoreGetImage={!!uri} />
            <AppText2
                text={lang[user.lang].profileScreen.editPicture}
                style={{marginTop: styleConstants.sizeM, marginBottom: styleConstants.sizeML}}
                color={getThemeColor("textColor", theme)}
            />
            <AEAInput2
                onRef={titleRef}
                label={lang[user.lang].epigraphs.title}
                onChangeText={val => (title.current = val)}
            />
            <View
                style={{
                    backgroundColor: getThemeColor("mainBackground", theme),
                    height: 121,
                    width: "100%",
                    borderRadius: styleConstants.borderRadiusLarge,
                    marginTop: styleConstants.sizeM,
                    padding: styleConstants.primaryGap,
                }}>
                <View style={globalStyles.flexRowSpaceBetween}>
                    <View style={globalStyles.flexRow}>
                        <Image
                            source={NewImages.themeIcons[theme].time}
                            style={globalStyles.tinyIcon}
                        />
                        <AppText2
                            text={`${
                                lang[user.lang].epigraphs.epigraphDuration
                            }: ${epigraphDuration}h`}
                            style={{marginLeft: 5}}
                        />
                    </View>
                    <View style={globalStyles.flexRow}>
                        <TouchableOpacity onPress={() => changeDurationHours(-12)}>
                            <Image
                                source={NewImages.icons.minus}
                                style={[globalStyles.tinyIcon, {marginRight: styleConstants.sizeM}]}
                            />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => changeDurationHours()}>
                            <Image source={NewImages.icons.add} style={globalStyles.tinyIcon} />
                        </TouchableOpacity>
                    </View>
                </View>
                <Divider />
                <View style={globalStyles.flexRowSpaceBetween}>
                    <View style={globalStyles.flexRow}>
                        <Image
                            source={NewImages.icons.epigraphA}
                            style={globalStyles.tinyIcon}
                            resizeMode="contain"
                        />
                        <AppText2
                            text={`${lang[user.lang].epigraphs.highLight}: ${
                                highlight ? "Aktif" : "Pasif"
                            }`}
                            style={{marginLeft: 5}}
                        />
                    </View>
                    <TouchableOpacity onPress={() => setHighlight(highlight === 0 ? 1 : 0)}>
                        <Image
                            source={NewImages.icons[highlight ? "minus" : "add"]}
                            style={globalStyles.tinyIcon}
                        />
                    </TouchableOpacity>
                </View>
                <Divider />
                <View style={globalStyles.flexRow}>
                    <Image source={NewImages.icons.emerald} style={globalStyles.tinyIcon} />
                    <AppText2
                        text={`${
                            lang[user.lang].epigraphs.extraEmeraldPrice
                        }: ${renderEmeraldPrice()}`}
                        style={{marginLeft: 5}}
                    />
                </View>
            </View>
            <View
                style={{
                    marginTop: styleConstants.sizeM,
                    backgroundColor: getThemeColor("mainBackground", theme),
                    height: 130,
                    width: "100%",
                    borderRadius: styleConstants.borderRadiusLarge,
                    padding: styleConstants.sizeM,
                }}>
                <TextInput
                    ref={textRef}
                    style={{
                        color: getThemeColor("textColor", theme),
                        fontFamily: Fonts.MontserratSemibold,
                    }}
                    multiline={true}
                    placeholder={lang[user.lang].epigraphs.text}
                    placeholderTextColor={getThemeColor("textColor", theme)}
                    maxLength={800}
                    onChangeText={val => (text.current = val)}
                />
            </View>
            <BGButton2
                disabled={loading}
                onPress={createEpigraph}
                text={lang[user.lang].epigraphs.shareEpigraph}
                style={{marginTop: styleConstants.primaryGap}}
            />
        </View>
    );
};

export default CreateEpigraph;
