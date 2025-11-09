import React, {useEffect, useState} from "react";

import {useSelector} from "react-redux";
import FastImage from "react-native-fast-image";
import {useRoute} from "@react-navigation/native";

import {AppText2, Avatar, Header2, MaskedViewContainer, ScreenContainer} from "../../Components";
import {aeaAxios, globalStyles, screenWidth, styleConstants} from "../../Helpers";
import {Image, ScrollView, TouchableOpacity, View} from "react-native";
import {lang, NewImages} from "../../Assets";
import {getThemeColor, showToast} from "../../Helpers/globalFunctions";

const ClanListDetails = () => {
    const route = useRoute();
    const clanId = route.params.clanId;
    const user = useSelector(state => state.authReducer.user);
    const theme = useSelector(state => state.uiReducer.theme);

    const [clanDetails, setClanDetails] = useState({});
    const [clanMembers, setClanMembers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getClanDetails();
    }, []);

    function getClanDetails() {
        aeaAxios.get("get_clan_details/" + clanId).then(res => {
            if (res.data.clan_details) {
                setClanDetails(res.data.clan_details);
                setClanMembers(res.data.clan_members);
                setLoading(false);
            }
        });
    }

    function applyClan() {
        aeaAxios
            .post("apply_clan", {
                token: user.login_token,
                clan_id: clanId,
                user_id: user.id,
            })
            .then(res => {
                showToast(res.data.result);
            });
    }
    return (
        <ScreenContainer>
            <Header2
                title={clanDetails?.name || "..."}
                rightsource={NewImages.icons.tick}
                rightIcon={user.clan_id === null}
                onRight={applyClan}
            />
            <ScrollView>
                <View
                    style={[
                        {
                            padding: styleConstants.primaryGap,
                        },
                    ]}>
                    <MaskedViewContainer>
                        <FastImage
                            source={{uri: clanDetails?.img_url}}
                            style={{width: "100%", height: "100%"}}
                            resizeMode={FastImage.resizeMode.cover}
                        />
                    </MaskedViewContainer>
                    <View
                        style={{
                            alignItems: "center",
                            width: "100%",
                        }}>
                        <View style={{alignSelf: "flex-end", marginRight: -5}}>
                            <AppText2
                                text={`${lang[user.lang].clanPage.clanLeader}: ${
                                    clanDetails.owner_name
                                }`}
                                color={getThemeColor("textColor", theme)}
                            />
                            <AppText2
                                text={`${lang[user.lang].clanPage.creationDate}: ${
                                    clanDetails.created_ago
                                }`}
                                color={getThemeColor("textColor", theme)}
                            />
                        </View>
                        <AppText2
                            text={clanDetails?.name}
                            type={"body"}
                            color={"#F6F4EB"}
                            fontSize={50}
                            centered
                            style={{marginVertical: 21}}
                        />
                        <View
                            style={[
                                globalStyles.flexRowSpaceBetween,
                                {
                                    marginTop: styleConstants.primaryGap,
                                    width: screenWidth(85),
                                },
                            ]}>
                            {/*<View style={{alignItems: "center", width: screenWidth(25)}}>
                                <AppText2 text={clanDetails?.salary} type={"body"} fontSize={20} />
                                <AppText2
                                    text={lang[user.lang].clanPage.salary}
                                    type={"caption1"}
                                />
                            </View>*/}
                            <View style={{alignItems: "center", width: screenWidth(40)}}>
                                <AppText2
                                    text={clanDetails?.total_rank}
                                    number
                                    type={"body"}
                                    fontSize={20}
                                />
                                <AppText2
                                    text={lang[user.lang].clanPage.totalRank}
                                    type={"caption1"}
                                />
                            </View>
                            <View style={{alignItems: "center", width: screenWidth(25)}}>
                                <AppText2
                                    text={` ${clanDetails.member_amount}/${clanDetails.max_member}`}
                                    type={"body"}
                                    fontSize={20}
                                />
                                <AppText2
                                    text={lang[user.lang].clanPage.clansMemberAmount}
                                    type={"caption1"}
                                />
                            </View>
                        </View>
                        <AppText2
                            text={lang[user.lang].clanPage.members}
                            style={{marginTop: 23, marginBottom: styleConstants.primaryGap}}
                            type={"body"}
                            color={getThemeColor("nameTextInput", theme)}
                        />
                        {clanMembers.map((member, index) => (
                            <ClanMemberItem member={member} index={index} key={index} />
                        ))}
                    </View>
                </View>
            </ScrollView>
        </ScreenContainer>
    );
};

export default ClanListDetails;

const ClanMemberItem = ({member, index}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    return (
        <TouchableOpacity
            key={index}
            style={{
                width: "100%",
                height: 90,
                backgroundColor: getThemeColor("mainBackground", theme),
                marginBottom: 15,
                borderRadius: styleConstants.borderRadiusXLarge,
                borderWidth: 1,
                borderColor: getThemeColor("primary", theme),
                paddingHorizontal: styleConstants.primaryGap,
                paddingVertical: 12,
                justifyContent: "center",
            }}>
            <View style={globalStyles.flexRowOnly}>
                <Avatar source={member.img_url} league={member.league} size={65} />
                <View style={{marginLeft: styleConstants.sizeL}}>
                    <AppText2 text={member.name} type={"body"} />
                    <View
                        style={[
                            globalStyles.flexRowSpaceBetween,
                            {width: screenWidth(60), marginTop: styleConstants.sizeM},
                        ]}>
                        <View style={{alignItems: "center"}}>
                            <Image
                                source={NewImages.icons.crown}
                                style={{width: 18, height: 18}}
                                resizeMode={"contain"}
                            />
                            <AppText2
                                text={member.total_rank}
                                number
                                color={getThemeColor("textColor", theme)}
                                type={"caption1"}
                            />
                        </View>
                        <View style={{alignItems: "center"}}>
                            <Image source={NewImages.icons.sword} style={{width: 18, height: 18}} />
                            <AppText2
                                text={member.arm_rank}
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
                                text={member.eco_rank}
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
                                text={member.res_rank}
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
