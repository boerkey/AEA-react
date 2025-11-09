import React from "react";
import {FlatList, Image, TouchableOpacity, View} from "react-native";

import {useSelector} from "react-redux";
import MaskedView from "@react-native-community/masked-view";
import LinearGradient from "react-native-linear-gradient";
import FastImage from "react-native-fast-image";
import {useNavigation} from "@react-navigation/native";

import {
    globalFunctions,
    globalStyles,
    screenHeight,
    screenWidth,
    styleConstants,
} from "../../Helpers";
import {getThemeColor} from "../../Helpers/globalFunctions";
import {AppText2} from "../../Components";
import {lang, NewImages} from "../../Assets";

const ClansList = ({clans}) => {
    return (
        <FlatList
            style={{height: screenHeight(76), paddingBottom: 20}}
            showsVerticalScrollIndicator={false}
            data={clans}
            renderItem={({item, index}) => <ClanItem clan={item} index={index} />}
        />
    );
};

export default ClansList;

const ClanItem = ({clan, index}) => {
    const navigation = useNavigation();
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);
    return (
        <TouchableOpacity
            onPress={() =>
                navigation.navigate("ClanListDetails", {
                    clanId: clan.id,
                })
            }
            style={{
                width: "100%",
                height: 90,
                backgroundColor: getThemeColor("mainBackground", theme),
                marginBottom: styleConstants.primaryGap,
                borderRadius: styleConstants.borderRadiusXLarge,
                borderWidth: 1,
                borderColor: getThemeColor("primary", theme),
            }}>
            <View style={[globalStyles.flexRowOnly]}>
                <MaskedView
                    style={{
                        borderTopLeftRadius: styleConstants.borderRadiusXLarge,
                    }}
                    maskElement={
                        <LinearGradient
                            colors={["transparent", "rgba(255,255,255,0.14)", "rgba(0,0,0,0.7)"]}
                            locations={[0, 0.14, 0.98]}
                            start={{x: 1, y: 0}}
                            end={{x: 0, y: 0}}
                            style={{width: "100%", height: "98%"}}
                        />
                    }>
                    <FastImage
                        source={globalFunctions.getImageUrl(clan.img_url)}
                        style={{
                            alignSelf: "flex-end",
                            width: 90,
                            height: 90,
                            borderTopLeftRadius: styleConstants.borderRadiusXLarge,
                            borderBottomLeftRadius: styleConstants.borderRadiusXLarge,
                        }}
                    />
                </MaskedView>
                <View style={{marginLeft: styleConstants.primaryGap}}>
                    <View
                        style={[
                            globalStyles.flexRowSpaceBetweenOnly,
                            {
                                paddingTop: styleConstants.primaryGap,
                                paddingRight: styleConstants.primaryGap,
                                width: screenWidth(61),
                            },
                        ]}>
                        <View>
                            <AppText2
                                text={clan.name}
                                color={getThemeColor("nameTextInput", theme)}
                                type={"body"}
                            />
                            <AppText2
                                text={
                                    lang[user.lang].home[
                                        clan.en_location.replaceAll(" ", "").toLowerCase()
                                    ]
                                }
                                color={getThemeColor("textColor", theme)}
                                type={"body"}
                            />
                        </View>
                        <AppText2
                            text={`${clan.member_amount}/${clan.max_member}`}
                            color={getThemeColor("textColor", theme)}
                            type={"body"}
                        />
                    </View>
                    <View
                        style={[
                            globalStyles.flexRowSpaceBetween,
                            {width: screenWidth(56), marginTop: 4},
                        ]}>
                        <View style={{alignItems: "center"}}>
                            <Image
                                source={NewImages.icons.crown}
                                style={{width: 18, height: 18}}
                                resizeMode={"contain"}
                            />
                            <AppText2
                                text={clan.total_rank}
                                number
                                color={getThemeColor("textColor", theme)}
                                type={"caption1"}
                            />
                        </View>
                        <View style={{alignItems: "center"}}>
                            <Image source={NewImages.icons.sword} style={{width: 18, height: 18}} />
                            <AppText2
                                text={clan.army_rank}
                                number
                                color={getThemeColor("textColor", theme)}
                                type={"caption1"}
                            />
                        </View>
                        <View style={{alignItems: "center"}}>
                            <Image
                                source={NewImages.icons.productionPage}
                                style={{width: 18, height: 18}}
                                resizeMode={"contain"}
                            />
                            <AppText2
                                text={clan.eco_rank}
                                number
                                color={getThemeColor("textColor", theme)}
                                type={"caption1"}
                            />
                        </View>
                        <View style={{alignItems: "center"}}>
                            <Image
                                source={NewImages.icons.scienceRanks}
                                style={{width: 18, height: 18}}
                                resizeMode={"contain"}
                            />
                            <AppText2
                                text={clan.res_rank}
                                number
                                color={getThemeColor("textColor", theme)}
                                type={"caption1"}
                            />
                        </View>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );
};
