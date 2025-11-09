import React, {useState} from "react";
import {Image, ScrollView, TouchableOpacity, View} from "react-native";

import {useSelector} from "react-redux";
import {launchImageLibrary} from "react-native-image-picker";

import {aeaAxios, globalFunctions, globalStyles, styleConstants} from "../../Helpers";
import {AEAInput2, AppText2, Avatar, Prompt2} from "../../Components";
import {lang, NewImages} from "../../Assets";
import {getLocationOfTheEntity, getThemeColor, showToast} from "../../Helpers/globalFunctions";
import ClanPageStats from "./ClanPageStats";
import ClanPageResearches from "./ClanPageResearches";

const ClanPage = ({clanDetails, membersAmount, getClans}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);

    const [uri, setUri] = useState("");
    const [imageName, setImageName] = useState("");
    const [showNotice, setShowNotice] = useState(false);

    const [clanName, setClanName] = useState(clanDetails?.name);

    function pickImage() {
        if (user.id !== clanDetails.owner_id) {
            return;
        }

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
            if (errorCode) {
                return;
            }
            if (assets.length) {
                const {uri, fileName, fileSize} = assets[0];
                const maxSize = 75000;
                if (fileSize > maxSize) {
                    let message = lang[user.lang].clanPage.bigImage;
                    message = message.replace("{imageSize}", (maxSize / 1000).toString());
                    showToast(message);
                    return;
                }
                setImageName(fileName);
                setUri(uri);
                return setTimeout(() => changeImage(), 500);
            }
        });
    }

    async function changeImage() {
        const data = new FormData();
        data.append("clan_id", clanDetails.id);
        data.append("token", user.login_token);
        data.append("photo", {
            uri,
            type: "image/jpeg",
            name: imageName,
        });

        let imageUrl = await globalFunctions.uploadImageToFirebase(uri, imageName);
        data.append("imageUrl", imageUrl);

        fetch("https://aeaonline.info/api/change_clan_image", {
            method: "POST",
            headers: {
                Accept: "application/json",
                "Content-Type": "multipart/form-data",
            },
            body: data,
        }).then(response => getClans());
    }

    function changeNotice(notice) {
        if (notice.length > 0) {
            aeaAxios
                .post("change_clan_notice", {
                    token: user.login_token,
                    user_id: user.id,
                    clan_id: clanDetails.id,
                    notice,
                })
                .then(res => {
                    getClans();
                });
        }
    }
    function changeClanName() {
        aeaAxios
            .post("change_clan_name", {
                token: user.login_token,
                user_id: user.id,
                name: clanName,
                clan_id: clanDetails.id,
            })
            .then(res => {
                if (res.data.message) {
                    showToast(res.data.message);
                } else {
                    getClans();
                }
            });
    }

    return (
        <ScrollView
            nestedScrollEnabled
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{paddingBottom: styleConstants.sizeL * 3}}>
            <View style={{alignItems: "center"}}>
                <View>
                    <Avatar source={clanDetails.img_url} onPress={pickImage} showBorders />
                    <TouchableOpacity
                        onPress={() => setShowNotice(true)}
                        onLongPress={() =>
                            showToast(clanDetails.notice ?? lang[user.lang].clanPage.changeNotice)
                        }
                        style={{
                            backgroundColor: getThemeColor("mainBackground", theme),
                            minWidth: 90,
                            minHeight: 30,
                            borderTopLeftRadius: styleConstants.borderRadius,
                            borderTopRightRadius: styleConstants.borderRadius,
                            borderBottomRightRadius: styleConstants.borderRadius,
                            position: "absolute",
                            right: -65,
                            alignItems: "center",
                            justifyContent: "center",
                            padding: 5,
                        }}>
                        <AppText2
                            text={
                                clanDetails.notice
                                    ? clanDetails.notice.substr(0, 7) + "..."
                                    : lang[user.lang].clanPage.changeNotice + "..."
                            }
                            color={getThemeColor("textColor", theme)}
                        />
                    </TouchableOpacity>
                </View>
                <AppText2
                    text={lang[user.lang].epigraphs.pressToAddPic}
                    style={{marginTop: styleConstants.sizeM}}
                    color={getThemeColor("textColor", theme)}
                />
                <View
                    style={[
                        globalStyles.flexRowSpaceBetween,
                        {width: "75%", marginTop: styleConstants.primaryGap},
                    ]}>
                    <View style={{alignItems: "center"}}>
                        <AppText2
                            text={lang[user.lang].home[getLocationOfTheEntity(clanDetails, true)]}
                            type={"body"}
                            fontSize={20}
                        />
                        <AppText2 text={lang[user.lang].clanPage.clansLocation} type={"caption1"} />
                    </View>
                    <View style={{alignItems: "center"}}>
                        <AppText2
                            text={`${membersAmount}/${clanDetails.max_member}`}
                            type={"body"}
                            fontSize={20}
                        />
                        <AppText2 text={lang[user.lang].clanPage.clanMembers} type={"caption1"} />
                    </View>
                </View>
                {/*<View
                    style={[
                        globalStyles.flexRow,
                        {marginTop: styleConstants.sizeL, marginBottom: styleConstants.sizeM},
                    ]}>
                    <Image
                        source={NewImages.icons.coin}
                        style={[globalStyles.smallIcon, {marginRight: styleConstants.sizeS}]}
                    />
                    <AppText2 text={lang[user.lang].clanPage.clanNameChangeCost} />
                </View>*/}
                <AEAInput2
                    containerStyle={{marginTop: styleConstants.sizeL}}
                    editable={clanDetails.owner_id === user.id}
                    value={clanName}
                    onChangeText={setClanName}
                    label={lang[user.lang].clanPage.typeClanName}
                    onRightPressed={changeClanName}
                    rightIcon={
                        clanName &&
                        clanName !== clanDetails.name && (
                            <Image
                                source={NewImages.icons.tick}
                                style={{width: 15, height: 15, marginLeft: 5}}
                            />
                        )
                    }
                />
                <AppText2
                    text={lang[user.lang].clanPage.clanNotice}
                    style={{marginTop: styleConstants.primaryGap}}
                />
            </View>
            <ClanPageStats clanDetails={clanDetails} getClans={getClans} />
            <ClanPageResearches
                researches={clanDetails.researches}
                currentResearch={clanDetails.current_research}
            />
            <Prompt2
                placeholder={lang[user.lang].clanPage.typeNotice}
                visible={showNotice}
                onPress={changeNotice}
                onClose={() => setShowNotice(false)}
                buttonText={lang[user.lang].clanPage.changeNotice}
            />
        </ScrollView>
    );
};

export default ClanPage;
