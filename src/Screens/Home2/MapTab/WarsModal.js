import React, {useEffect, useState} from "react";
import {Image, ScrollView, View, StyleSheet, TouchableOpacity} from "react-native";

import Modal from "react-native-modal";
import {useDispatch, useSelector} from "react-redux";
import {useNavigation} from "@react-navigation/native";

import {actionApis} from "../../../Apis";
import {commonActions} from "../../../Redux/Actions";
import {AppText2, BackgroundView} from "../../../Components";
import {lang, NewImages} from "../../../Assets";
import {globalStyles, screenWidth, styleConstants} from "../../../Helpers";
import {getThemeColor} from "../../../Helpers/globalFunctions";

const WarsModal = () => {
    const navigation = useNavigation();
    const dispatch = useDispatch();

    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);
    const showWarsModal = useSelector(state => state.commonReducer.showWarsModal);
    const currentMap = useSelector(state => state.authReducer.maps)[0];

    const [wars, setWars] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (showWarsModal) {
            getWarsInCurrentMap();
        }
    }, [showWarsModal]);

    function getWarsInCurrentMap() {
        actionApis.getConstantWars(currentMap?.cor_x, currentMap?.cor_y).then(res => {
            const {wars, war_types} = res.data;
            setWars(wars);
            setLoading(false);
        });
    }

    return (
        <Modal
            isVisible={showWarsModal}
            onBackdropPress={() => dispatch(commonActions.showWarsModal(false))}
            onBackButtonPress={() => dispatch(commonActions.showWarsModal(false))}>
            <BackgroundView
                source={NewImages.backgrounds.combatModal}
                resizeMode={"stretch"}
                style={{
                    width: screenWidth(86),
                    height: screenWidth(120),
                    alignSelf: "center",
                    padding: styleConstants.primaryGap,
                }}>
                <View style={{alignItems: "center"}}>
                    <View style={globalStyles.flexRow}>
                        <Image source={NewImages.icons.iconWars} style={globalStyles.smallIcon} />
                        <AppText2
                            text={lang[user.lang].leftDrawer.wars}
                            type={"title"}
                            color={getThemeColor("secondary", theme)}
                        />
                    </View>
                    <AppText2
                        text={lang[user.lang].constantWar.warsInCurrentLocation}
                        style={{marginTop: styleConstants.primaryGap}}
                        color={getThemeColor("secondary", theme)}
                    />
                </View>
                <ScrollView showsVerticalScrollIndicator={false}>
                    {wars.map((war, i) => {
                        const name = war[user.lang + "_name"] ?? war.en_name;
                        return (
                            <TouchableOpacity
                                key={i}
                                onPress={() => {
                                    dispatch(commonActions.showWarsModal(false));
                                    setTimeout(() => navigation.navigate("WarDetails", {war}), 300);
                                }}
                                style={[
                                    styles.warItem,
                                    {
                                        borderColor: getThemeColor("secondary", theme),
                                    },
                                ]}>
                                <AppText2
                                    text={name}
                                    color={getThemeColor("contrastColor", theme)}
                                />
                                <View style={{position: "absolute", right: 7}}>
                                    {war.preparation_time ? (
                                        <View style={globalStyles.flexRow}>
                                            <AppText2
                                                text={war.preparation_time}
                                                color={getThemeColor("contrastColor", theme)}
                                            />
                                            <Image
                                                source={NewImages.icons.time}
                                                style={globalStyles.smallIcon}
                                            />
                                        </View>
                                    ) : (
                                        <AppText2
                                            text={`R: ${war.round}`}
                                            color={getThemeColor("contrastColor", theme)}
                                        />
                                    )}
                                </View>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>
            </BackgroundView>
        </Modal>
    );
};
export default WarsModal;

const styles = StyleSheet.create({
    warItem: {
        width: "100%",
        alignSelf: "center",
        height: 37,
        borderWidth: 1,
        alignItems: "center",
        justifyContent: "center",
        marginTop: styleConstants.primaryGap,
        borderRadius: styleConstants.borderRadiusSmall,
    },
});
