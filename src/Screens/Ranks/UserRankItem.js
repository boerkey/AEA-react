import React from "react";
import {TouchableOpacity, StyleSheet, View, Image} from "react-native";

import {useSelector} from "react-redux";
import FastImage from "react-native-fast-image";
import MaskedView from "@react-native-community/masked-view";
import LinearGradient from "react-native-linear-gradient";
import {useNavigation} from "@react-navigation/native";

import {getThemeColor, renderNumbers} from "../../Helpers/globalFunctions";
import {globalFunctions, globalStyles, styleConstants} from "../../Helpers";
import {AppText2, Avatar} from "../../Components";
import {lang, NewImages} from "../../Assets";

const UserRankItem = ({user, index, activeTab, LL, isMe}) => {
    const navigation = useNavigation();
    const theme = useSelector(state => state.uiReducer.theme);

    function getRank() {
        let number;
        switch (activeTab) {
            case 0:
                number = user.total_rank;
                break;
            case 1:
                number = user.arm_rank;
                break;
            case 2:
                number = user.eco_rank;
                break;
            case 3:
                number = user.res_rank;
                break;
        }
        return number;
    }

    function getBorders() {
        switch (index) {
            case 0:
                return {
                    borderWidth: 1,
                    borderColor: getThemeColor("villageName", theme),
                };
            case 1:
                return {
                    borderWidth: 1,
                    borderColor: getThemeColor("navIconsColor", theme),
                };
            case 2:
                return {
                    borderWidth: 1,
                    borderColor: "#BA9874",
                };
        }
    }

    return (
        <TouchableOpacity
            onPress={() =>
                navigation.navigate("ProfileModal", {
                    profile_id: user.id,
                })
            }
            style={[
                styles.container,
                getBorders(),
                {backgroundColor: getThemeColor(isMe ? "buttonColor" : "mainBackground", theme)},
            ]}>
            <AppText2
                text={user.rank ? user.rank : index + 1}
                type={"body"}
                color={getThemeColor("nameTextInput", theme)}
                style={{marginTop: 20}}
            />
            <Avatar
                source={user.img_url}
                size={60}
                style={{marginLeft: 10}}
                children={
                    <Image
                        source={NewImages.flags[user.lang]}
                        style={[
                            globalStyles.smallIcon,
                            {position: "absolute", bottom: 0, right: -15},
                        ]}
                    />
                }
            />
            <View style={{marginLeft: 14}}>
                <AppText2 text={user.name} type={"body"} />
                <AppText2
                    style={{marginTop: 7}}
                    text={lang[LL].ranks.point + ": " + renderNumbers(getRank())}
                    type={"body"}
                />
            </View>
            <MaskedView
                style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    margin: "auto",
                    padding: 0,
                    borderTopRightRadius: 28,
                }}
                maskElement={
                    <LinearGradient
                        colors={["transparent", "rgba(255,255,255,0.14)", "rgba(0,0,0,0.7)"]}
                        locations={[0, 0.14, 0.98]}
                        start={{x: 0, y: 0}}
                        end={{x: 1, y: 0}}
                        style={{width: "100%", height: "100%"}}
                    />
                }>
                <FastImage
                    source={globalFunctions.getImageUrl(user.clan_info?.img_url)}
                    style={{
                        alignSelf: "flex-end",
                        width: 90,
                        height: 90,
                        borderTopRightRadius: 28,
                        borderBottomRightRadius: 28,
                    }}
                />
            </MaskedView>
        </TouchableOpacity>
    );
};

export default UserRankItem;

const styles = StyleSheet.create({
    container: {
        width: "100%",
        height: 90,
        marginBottom: styleConstants.primaryGap,
        padding: styleConstants.primaryGap,
        borderRadius: 28,
        flexDirection: "row",
    },
});
