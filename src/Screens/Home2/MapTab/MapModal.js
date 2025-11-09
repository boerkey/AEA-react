import React from "react";
import {ScrollView, TouchableOpacity, View} from "react-native";

import Modal from "react-native-modal";
import FastImage from "react-native-fast-image";
import {useSelector} from "react-redux";
import {useNavigation} from "@react-navigation/native";

import {AppText2, BackgroundView} from "../../../Components";
import {lang, NewImages} from "../../../Assets";
import {globalStyles, screenWidth, styleConstants} from "../../../Helpers";
import {getThemeColor} from "../../../Helpers/globalFunctions";
import BGButton2 from "../../../Components/BGButton2";

const MapModal = ({item, isVisible, onClose, onSelect}) => {
    const navigation = useNavigation();
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);

    function navigateToUserProfile(userId = null) {
        if (item.user_info || userId) {
            onClose();
            setTimeout(
                () =>
                    navigation.navigate("ProfileModal", {
                        profile_id: userId ? userId : item.user_info?.id,
                    }),
                250,
            );
        }
    }

    return (
        <Modal
            isVisible={isVisible}
            onRequestClose={onClose}
            onBackButtonPress={onClose}
            onBackdropPress={onClose}>
            <BackgroundView
                style={{
                    width: screenWidth(70),
                    alignSelf: "center",
                    padding: styleConstants.sizeL,
                    alignItems: "center",
                }}
                imageStyle={{borderRadius: styleConstants.borderRadius}}
                source={NewImages.backgrounds.vertical}>
                {item && (
                    <>
                        <TouchableOpacity onPress={() => navigateToUserProfile()}>
                            <AppText2
                                text={item.name}
                                type={"title"}
                                color={getThemeColor("secondary", theme)}
                                fontSize={14}
                            />
                        </TouchableOpacity>
                        <View
                            style={[
                                globalStyles.flexRowOnly,
                                {
                                    marginTop: styleConstants.sizeL,
                                    marginBottom: styleConstants.sizeL,
                                },
                            ]}>
                            <FastImage source={item.imgSource} style={globalStyles.largeIcon} />
                            <View style={{width: "75%", marginLeft: 5}}>
                                <AppText2
                                    text={item.explanation}
                                    color={getThemeColor("contrastColor", theme)}
                                />
                                {item.resource_amount > 0 && (
                                    <AppText2
                                        text={`${lang[user.lang].mapModel.resourceAmount}: ${
                                            item.resource_amount
                                        }`}
                                        color={"#4B4E21"}
                                        style={{marginTop: styleConstants.primaryGap}}
                                    />
                                )}
                                {item.spot_info?.owner_user && (
                                    <View>
                                        <AppText2
                                            text={`${lang[user.lang].mapModel.owner}: ${
                                                item.spot_info?.owner_user.name
                                            }`}
                                            color={"#4B4E21"}
                                            style={{marginTop: styleConstants.primaryGap}}
                                        />
                                        <ScrollView style={{maxHeight: 100}}>
                                            <AppText2
                                                text={`${
                                                    item.spot_info[
                                                        user.lang + "_contents" ?? "en_contents"
                                                    ]
                                                }`}
                                                color={"#4B4E21"}
                                                style={{marginTop: styleConstants.primaryGap}}
                                            />
                                        </ScrollView>
                                    </View>
                                )}
                            </View>
                        </View>
                        <BGButton2
                            onPress={onSelect}
                            text={lang[user.lang].mapModel.actions}
                            type={"secondary"}
                        />
                        <AppText2
                            onPress={onClose}
                            text={lang[user.lang].home.cancel}
                            color={getThemeColor("secondary", theme)}
                            style={{marginTop: styleConstants.sizeL * 1.5}}
                        />
                    </>
                )}
            </BackgroundView>
        </Modal>
    );
};

export default MapModal;
