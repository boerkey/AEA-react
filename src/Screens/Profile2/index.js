import React, {useRef, useState} from "react";
import {View, Platform, ScrollView} from "react-native";

import {useDispatch, useSelector} from "react-redux";
import {launchImageLibrary} from "react-native-image-picker";
import ImagePicker from "react-native-image-crop-picker";
import storage from "@react-native-firebase/storage";

import {AEAInput2, AEALoader, AppText2, Avatar, Header2, ScreenContainer} from "../../Components";
import {lang} from "../../Assets";
import {aeaAxios, globalFunctions, globalStyles, screenWidth, styleConstants} from "../../Helpers";
import {getRandomId, getThemeColor, hasPremium, showToast} from "../../Helpers/globalFunctions";
import {authActions} from "../../Redux/Actions";
import BGButton2 from "../../Components/BGButton2";

const Profile2 = () => {
    const dispatch = useDispatch();
    const user = useSelector(state => state.authReducer.user);
    const theme = useSelector(state => state.uiReducer.theme);
    const gameValues = useSelector(state => state.commonReducer.gameValues);

    const [userName, setUserName] = useState(user.name);
    const [email, setEmail] = useState(user.email);
    const [loading, setLoading] = useState(false);
    const [promotionCode, setPromotionCode] = useState("");

    const referenceName = useRef("");

    const currentPassword = useRef("");
    const newPassword = useRef("");

    function pickImage() {
        const options = {
            quality: 0.4,
            mediaType: "photo",
        };

        const maxImgSize = gameValues?.max_image_kb || 400000;

        if (Platform.OS === "android") {
            return ImagePicker.openPicker({
                mediaType: "image",
            }).then(image => {
                setLoading(true);
                const {size, mime, path} = image;
                if (mime.includes("gif") && !hasPremium(user)) {
                    return showToast(lang[user.lang].leftDrawer.onlyPremiumMember);
                }

                if (size > maxImgSize) {
                    let warning = lang[user.lang].leftDrawer.bigImage;
                    warning = warning.replace("{imageSize}", maxImgSize / 1000);
                    return showToast(warning);
                }
                return this.uploadImageWithFirebase(path, getRandomId());
            });
        }

        launchImageLibrary(options)
            .then(response => {
                const {didCancel, errorCode, assets} = response;
                if (errorCode) {
                    return showToast(lang[user.lang].leftDrawer.imagePermissionIssue);
                }
                if (assets.length) {
                    const {uri, fileName, fileSize, type} = assets[0];
                    if (type.includes("gif") && !hasPremium(user)) {
                        return showToast(lang[user.lang].leftDrawer.onlyPremiumMember);
                    }

                    if (fileSize > maxImgSize) {
                        let warning = lang[user.lang].leftDrawer.bigImage;
                        warning = warning.replace("{imageSize}", maxImgSize / 1000);
                        return showToast(warning);
                    }
                    setLoading(true);
                    return uploadImageWithFirebase(uri, getRandomId());
                }
            })
            .catch(console.log);
    }

    function uploadImageWithFirebase(uri, fileName) {
        let ref = storage().ref("ProfileImages").child(fileName);
        return ref
            .putFile(uri)
            .then(() => {
                return ref.getDownloadURL();
            })
            .then(downloadURL => {
                aeaAxios
                    .post("change_profile_image_via_firebase", {
                        user_id: user.id,
                        imgUrl: downloadURL,
                    })
                    .then(() => dispatch(authActions.refresh()))
                    .catch(e => console.warn(e));
            })
            .catch(e => console.warn(e))
            .finally(() => setLoading(false));
    }

    function changeEmpire(selectedEmpireId) {
        setLoading(true);
        aeaAxios
            .post("change_empire", {
                token: user.login_token,
                user_id: user.id,
                empire_id: selectedEmpireId,
            })
            .then(res => {
                const data = res.data;
                if (data.result) {
                    showToast(data.result);
                    dispatch(authActions.refresh());
                } else {
                    showToast(data.message);
                }
            })
            .finally(() => setLoading(false));
    }

    function usePromotionCode() {
        if (!loading && promotionCode.length > 0) {
            setLoading(true);
            aeaAxios
                .post("use_promo_code", {
                    code: promotionCode,
                })
                .then(res => {
                    showToast(res.data.result);
                    dispatch(authActions.refresh());
                    setPromotionCode("");
                })
                .finally(() => setLoading(false));
        }
    }

    function referenceSomeone() {
        setLoading(true);
        aeaAxios
            .post("reference_someone", {
                user_id: user.id,
                reference: referenceName.current,
            })
            .then(res => {
                showToast(res.data.result);
                dispatch(authActions.refresh());
            })
            .catch(e => console.warn(e))
            .finally(() => setLoading(false));
    }

    function updateInformation(section = 1) {
        const required_emerald = 150;
        let obj = {};

        if (section === 1) {
            if (userName !== user.name && user.emerald < required_emerald) {
                return showToast(lang[user.lang].profileScreen.notEnoughEmerald);
            }
            obj.name = userName;
            obj.email = email;
        } else {
            if (currentPassword.current === "" || newPassword.current === "") {
                return showToast(lang[user.lang].profileScreen.fillAll);
            }

            obj.old_password = currentPassword.current;
            obj.new_password = newPassword.current;
        }

        setLoading(true);
        aeaAxios
            .post("update_informations", obj)
            .then(res => {
                const data = res.data;
                if (data.result) {
                    showToast(data.result);
                    dispatch(authActions.refresh());
                } else {
                    showToast(data.message);
                }
            })
            .finally(() => setLoading(false));
    }
    function deleteAccount() {
        setLoading(true);
        aeaAxios
            .post("delete_account", {
                token: user.login_token,
                user_id: user.id,
            })
            .then(res => {
                showToast(res.data.result);
            })
            .catch(e => console.log(e))
            .catch(() => setLoading(true));
    }

    return (
        <ScreenContainer>
            <Header2 title={lang[user.lang].profileScreen.profileHeader} />
            <ScrollView>
                <View style={{padding: styleConstants.primaryGap, alignItems: "center"}}>
                    {globalFunctions.hasPremium(user) && (
                        <AppText2
                            text={`${lang[user.lang].profileScreen.premiumMembership}: ${
                                user.premium_membership
                            }`}
                            style={{marginBottom: styleConstants.sizeM}}
                            color={getThemeColor("primary", theme)}
                        />
                    )}

                    <Avatar
                        onPress={pickImage}
                        source={user.img_url}
                        style={{borderWidth: 2, borderColor: getThemeColor("villageName", theme)}}
                    />
                    <AppText2
                        onPress={pickImage}
                        text={lang[user.lang].profileScreen.editPicture}
                        color={getThemeColor("textColor", theme)}
                        style={{textDecorationLine: "underline", marginTop: 10}}
                        type={"caption2"}
                    />
                    <AppText2
                        centered
                        text={lang[user.lang].profileScreen.changeEmpire}
                        type={"h3"}
                        style={{marginTop: styleConstants.sizeL, width: "70%"}}
                    />
                    <AppText2
                        centered
                        text={
                            user.is_new === 1
                                ? lang[user.lang].profileScreen.changeEmpireOnce
                                : lang[user.lang].profileScreen.changeEmpireOnce2
                        }
                        type={"body"}
                        style={{marginTop: styleConstants.sizeM, width: "70%"}}
                    />
                    <View
                        style={{
                            width: screenWidth(90),
                            flexDirection: "row",
                            justifyContent: "space-evenly",
                            marginTop: styleConstants.sizeM,
                        }}>
                        {user.empire_id !== 1 && (
                            <Avatar
                                empireId={1}
                                size={100}
                                onLongPress={() => changeEmpire(1)}
                                resizeMode={"contain"}
                            />
                        )}

                        {user.empire_id !== 2 && (
                            <Avatar
                                empireId={2}
                                size={100}
                                onLongPress={() => changeEmpire(2)}
                                resizeMode={"contain"}
                            />
                        )}

                        {user.empire_id !== 3 && (
                            <Avatar
                                empireId={3}
                                size={100}
                                onLongPress={() => changeEmpire(3)}
                                resizeMode={"contain"}
                            />
                        )}

                        {user.empire_id !== 4 && (
                            <Avatar
                                empireId={4}
                                size={100}
                                onLongPress={() => changeEmpire(4)}
                                resizeMode={"contain"}
                            />
                        )}
                    </View>
                    <View
                        style={{
                            height: 199,
                            width: 339,
                            borderRadius: styleConstants.borderRadiusLarge,
                            marginTop: styleConstants.sizeL,
                            backgroundColor: getThemeColor("mainBackground", theme),
                            padding: styleConstants.sizeML,
                            alignItems: "center",
                            justifyContent: "space-evenly",
                        }}>
                        <AEAInput2
                            label={lang[user.lang].profileScreen.promotionCode}
                            borderColor={getThemeColor("primary", theme)}
                            placeholderColor={"#F6F4EB"}
                            onChangeText={setPromotionCode}
                        />
                        <BGButton2
                            type={"primary"}
                            text={lang[user.lang].profileScreen.activatePromo}
                            onPress={usePromotionCode}
                            style={{marginTop: styleConstants.sizeM}}
                        />
                    </View>
                    <View
                        style={{
                            height: 199,
                            width: 339,
                            borderRadius: styleConstants.borderRadiusLarge,
                            marginTop: styleConstants.sizeL,
                            backgroundColor: getThemeColor("mainBackground", theme),
                            padding: styleConstants.sizeML,
                            alignItems: "center",
                            justifyContent: "space-between",
                        }}>
                        <AppText2
                            text={lang[user.lang].profileScreen.referenceSomeone}
                            type={"body"}
                            centered
                        />
                        <AEAInput2
                            placeholder={lang[user.lang].profileScreen.typeReferenceName}
                            borderColor={getThemeColor("primary", theme)}
                            placeholderColor={"#F6F4EB"}
                            onChangeText={val => (referenceName.current = val)}
                        />
                        <BGButton2
                            type={"rectangle"}
                            text={lang[user.lang].profileScreen.reference}
                            onPress={referenceSomeone}
                        />
                    </View>

                    <View style={{marginTop: styleConstants.sizeL, alignItems: "center"}}>
                        <AppText2
                            text={lang[user.lang].profileScreen.accountInformation}
                            type={"h3"}
                            style={{
                                marginTop: styleConstants.sizeL,
                                marginBottom: styleConstants.primaryGap,
                            }}
                        />
                        <AEAInput2
                            value={userName}
                            onChangeText={setUserName}
                            label={lang[user.lang].profileScreen.username}
                            maxLength={12}
                        />
                        <AEAInput2
                            value={email}
                            onChangeText={setEmail}
                            label={lang[user.lang].profileScreen.email}
                            containerStyle={{marginTop: styleConstants.primaryGap}}
                        />
                        <BGButton2
                            type={"primary"}
                            text={lang[user.lang].common.save}
                            style={{marginTop: styleConstants.sizeL}}
                            onPress={() => updateInformation(1)}
                        />
                    </View>
                    <View style={{marginTop: styleConstants.sizeL, alignItems: "center"}}>
                        <AppText2
                            text={lang[user.lang].profileScreen.changePassword}
                            type={"h3"}
                            style={{
                                marginTop: styleConstants.sizeL,
                                marginBottom: styleConstants.primaryGap,
                            }}
                        />
                        <AEAInput2
                            onChangeText={val => (currentPassword.current = val)}
                            label={lang[user.lang].profileScreen.currentPassword}
                            placeholder={lang[user.lang].login.log5}
                        />
                        <AEAInput2
                            onChangeText={val => (newPassword.current = val)}
                            label={lang[user.lang].profileScreen.newPassword}
                            containerStyle={{marginTop: styleConstants.primaryGap}}
                            placeholder={lang[user.lang].login.log5}
                        />
                        <BGButton2
                            type={"primary"}
                            text={lang[user.lang].common.save}
                            style={{marginTop: styleConstants.sizeL}}
                            onPress={() => updateInformation(2)}
                        />
                    </View>
                </View>
                <View
                    style={[
                        globalStyles.flexRowSpaceBetween,
                        {marginTop: 42, padding: styleConstants.primaryGap},
                    ]}>
                    <AppText2
                        color={getThemeColor("errorMessageColor", theme)}
                        text={lang[user.lang].profileScreen.deleteAccount}
                        style={{textDecorationLine: "underline"}}
                        type={"caption2"}
                        onPress={deleteAccount}
                    />
                    <AppText2
                        color={getThemeColor("textFieldsColor", theme)}
                        text={lang[user.lang].profileScreen.registerDate + ": " + user.created_at}
                        type={"caption2"}
                    />
                </View>
            </ScrollView>
            {loading && <AEALoader isVisible={loading} modal />}
        </ScreenContainer>
    );
};

export default Profile2;
