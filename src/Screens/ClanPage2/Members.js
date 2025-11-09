import React, {useState} from "react";
import {FlatList, Image, TouchableOpacity, View} from "react-native";

import {useDispatch, useSelector} from "react-redux";

import {aeaAxios, getScreenHeight, globalStyles, styleConstants} from "../../Helpers";
import {getThemeColor, showToast} from "../../Helpers/globalFunctions";
import {lang, NewImages} from "../../Assets";
import {AppText2, Avatar, TooltipDropdown} from "../../Components";
import {useNavigation} from "@react-navigation/native";
import {authActions} from "../../Redux/Actions";
import Swiper from "react-native-swiper";

const Members = ({clanDetails, clanMembers, applications, memberActions, getClans}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const dispatch = useDispatch();
    const user = useSelector(state => state.authReducer.user);

    function getDropdownOptions(member) {
        if (clanDetails.owner_id === user.id && member.id !== user.id) {
            return [
                {
                    name: lang[user.lang].clanPage.makeHelper,
                    id: 1,
                },
                {
                    name: lang[user.lang].clanPage.kickMember,
                    id: 2,
                },
                {
                    name: lang[user.lang].clanPage.makeLeader,
                    id: 3,
                },
            ];
        }
        if (member.id === user.id) return [{name: lang[user.lang].clanPage.leaveClan, id: 4}];
        return [];
    }

    function showDropOptions(member) {
        if (clanDetails.owner_id === user.id) {
            return true;
        } else if (member.id === user.id) {
            return true;
        }
        return false;
    }

    function makeClanLeader(selectedUserId) {
        aeaAxios
            .post("change_clan_owner", {
                user_id: user.id,
                clan_id: clanDetails.id,
                target_user_id: selectedUserId,
            })
            .then(res => {
                showToast(res.data.result);
                getClans();
            });
    }

    function makeClanHelper(selectedUserId) {
        aeaAxios
            .post("make_clan_helper", {
                selected_user_id: selectedUserId,
                clan_id: clanDetails.id,
                user_id: user.id,
            })
            .then(res => {
                if (res.data.result) {
                    showToast(res.data.result);
                    getClans();
                } else {
                    showToast(res.data.message);
                }
            })
            .catch(e => console.warn(e));
    }

    function exitClan(selectedUserId) {
        aeaAxios
            .post("quit_clan", {
                token: user.login_token,
                user_id: user.id,
                selected_user_id: selectedUserId,
                owner_id: clanDetails.owner_id,
                clan_id: clanDetails.id,
            })
            .then(res => {
                showToast(res.data.result);
                getClans();
                dispatch(authActions.refresh());
            });
    }

    function respondApplication(applicant_id, decision) {
        aeaAxios
            .post("response_clan_application", {
                token: user.login_token,
                applicant_id: applicant_id,
                clan_id: clanDetails.id,
                decision,
                user_id: user.id,
            })
            .then(res => {
                const data = res.data;
                showToast(data.result);
                getClans();
            });
    }

    return (
        <View style={{height: getScreenHeight(75, false)}}>
            <Swiper
                loop={true}
                dotStyle={{marginBottom: -styleConstants.sizeL * 2}}
                activeDotStyle={{marginBottom: -styleConstants.sizeL * 2}}
                activeDotColor={getThemeColor("primary", theme)}
                dotColor={getThemeColor("mainBackground", theme)}>
                <View style={{height: getScreenHeight(68, false)}}>
                    <FlatList
                        showsVerticalScrollIndicator={false}
                        data={clanMembers}
                        renderItem={({item}) => (
                            <MemberItem
                                item={item}
                                dropdownOptions={getDropdownOptions(item)}
                                showDropOptions={showDropOptions(item)}
                                onKickMember={() => exitClan(item.id)}
                                onMakeHelper={() => {
                                    makeClanHelper(item.id);
                                }}
                                onMakeLeader={() => {
                                    makeClanLeader(item.id);
                                }}
                            />
                        )}
                    />
                    {applications.length > 0 && clanDetails.owner_id === user.id && (
                        <FlatList
                            ListHeaderComponent={
                                <AppText2
                                    text={lang[user.lang].clanPage.applications}
                                    style={{
                                        marginTop: styleConstants.sizeL * 2,
                                        marginBottom: styleConstants.sizeM,
                                    }}
                                />
                            }
                            data={applications}
                            renderItem={({item}) => (
                                <ApplicationItem
                                    item={item}
                                    responseApplication={decision =>
                                        respondApplication(item.user_id, decision)
                                    }
                                />
                            )}
                        />
                    )}
                </View>
                <View style={{height: getScreenHeight(68, false)}}>
                    <MemberActions actions={memberActions} />
                </View>
            </Swiper>
        </View>
    );
};

export default Members;

const MemberItem = ({
    item,
    dropdownOptions,
    showDropOptions,
    onMakeHelper,
    onKickMember,
    onMakeLeader,
}) => {
    const navigation = useNavigation();
    const theme = useSelector(state => state.uiReducer.theme);
    return (
        <View
            style={{
                backgroundColor: getThemeColor("mainBackground", theme),
                height: 90,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                paddingLeft: styleConstants.sizeM,
                borderRadius: styleConstants.borderRadiusXLarge,
                marginBottom: styleConstants.primaryGap,
            }}>
            <Avatar
                source={item.img_url}
                size={65}
                showEmpire
                league={item.league}
                otherSizes={25}
                showLeagueDetails={false}
                onPress={() => navigation.navigate("ProfileModal", {profile_id: item.id})}
            />
            <View
                style={{
                    width: "60%",
                    paddingRight: styleConstants.sizeM,
                    marginLeft: styleConstants.sizeM,
                }}>
                <AppText2 text={item.name} />
                <View style={[globalStyles.flexRowSpaceBetween, {marginTop: styleConstants.sizeS}]}>
                    <View style={{alignItems: "center"}}>
                        <Image
                            source={NewImages.icons.crown}
                            style={globalStyles.smallIcon}
                            resizeMode="contain"
                        />
                        <AppText2 text={item.total_rank} number={1} type={"caption1"} />
                    </View>
                    <View style={{alignItems: "center"}}>
                        <Image
                            source={NewImages.icons.sword}
                            style={globalStyles.smallIcon}
                            resizeMode="contain"
                        />
                        <AppText2 text={item.arm_rank} number={1} type={"caption1"} />
                    </View>
                    <View style={{alignItems: "center"}}>
                        <Image
                            source={NewImages.icons.productionPage}
                            style={globalStyles.smallIcon}
                            resizeMode="contain"
                        />
                        <AppText2 text={item.eco_rank} number={1} type={"caption1"} />
                    </View>
                    <View style={{alignItems: "center"}}>
                        <Image
                            source={NewImages.icons.scienceRanks}
                            style={globalStyles.smallIcon}
                            resizeMode="contain"
                        />
                        <AppText2 text={item.res_rank} number={1} type={"caption1"} />
                    </View>
                </View>
            </View>
            {showDropOptions ? (
                <View
                    style={{
                        width: "15%",
                        height: "100%",
                    }}>
                    <TooltipDropdown
                        onSelect={(i, selectedItem) => {
                            if (selectedItem.id === 1) {
                                onMakeHelper();
                            }
                            if (selectedItem.id === 2 || selectedItem.id === 4) {
                                onKickMember();
                            }
                            if (selectedItem.id === 3) {
                                onMakeLeader();
                            }
                        }}
                        dropdownWidth={"40%"}
                        selectedIndex={-1}
                        options={dropdownOptions}
                        childContentSpacing={-10}
                        paddingHorizontal={0}>
                        <View
                            style={{
                                width: "100%",
                                height: "100%",
                                borderTopRightRadius: styleConstants.borderRadius,
                                borderBottomRightRadius: styleConstants.borderRadiusXLarge,
                                alignItems: "center",
                                justifyContent: "center",
                                alignSelf: "flex-end",
                                backgroundColor: getThemeColor(
                                    dropdownOptions.length > 1
                                        ? "contrastColor"
                                        : "errorMessageColor",
                                    theme,
                                ),
                            }}>
                            <Image
                                source={
                                    dropdownOptions.length > 1
                                        ? NewImages.themeIcons[theme].setting
                                        : NewImages.icons.x
                                }
                                style={globalStyles.tinyIcon}
                            />
                        </View>
                    </TooltipDropdown>
                </View>
            ) : (
                <View style={{width: "15%"}} />
            )}
        </View>
    );
};

const ApplicationItem = ({item, responseApplication}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    return (
        <View
            style={{
                backgroundColor: getThemeColor("mainBackground", theme),
                height: 90,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                borderRadius: styleConstants.borderRadiusXLarge,
                marginBottom: styleConstants.primaryGap,
            }}>
            <TouchableOpacity
                onPress={() => responseApplication(2)}
                style={{
                    width: "15%",
                    height: "100%",
                    borderTopLeftRadius: styleConstants.borderRadius,
                    borderBottomLeftRadius: styleConstants.borderRadiusXLarge,
                    alignItems: "center",
                    justifyContent: "center",
                    alignSelf: "flex-end",
                    backgroundColor: getThemeColor("errorMessageColor", theme),
                }}>
                <Image source={NewImages.icons.x} style={globalStyles.tinyIcon} />
            </TouchableOpacity>
            <View
                style={{
                    width: "60%",
                    paddingRight: styleConstants.sizeM,
                    marginLeft: styleConstants.sizeM,
                }}>
                <AppText2 text={item.name} />
                <View style={[globalStyles.flexRowSpaceBetween, {marginTop: styleConstants.sizeS}]}>
                    <View style={{alignItems: "center"}}>
                        <Image
                            source={NewImages.icons.crown}
                            style={globalStyles.smallIcon}
                            resizeMode="contain"
                        />
                        <AppText2 text={item.total_rank} number={1} type={"caption1"} />
                    </View>
                    <View style={{alignItems: "center"}}>
                        <Image
                            source={NewImages.icons.sword}
                            style={globalStyles.smallIcon}
                            resizeMode="contain"
                        />
                        <AppText2 text={item.arm_rank} number={1} type={"caption1"} />
                    </View>
                    <View style={{alignItems: "center"}}>
                        <Image
                            source={NewImages.icons.productionPage}
                            style={globalStyles.smallIcon}
                            resizeMode="contain"
                        />
                        <AppText2 text={item.eco_rank} number={1} type={"caption1"} />
                    </View>
                    <View style={{alignItems: "center"}}>
                        <Image
                            source={NewImages.icons.scienceRanks}
                            style={globalStyles.smallIcon}
                            resizeMode="contain"
                        />
                        <AppText2 text={item.res_rank} number={1} type={"caption1"} />
                    </View>
                </View>
            </View>
            <TouchableOpacity
                onPress={() => responseApplication(1)}
                style={{
                    width: "15%",
                    height: "100%",
                    borderTopRightRadius: styleConstants.borderRadius,
                    borderBottomRightRadius: styleConstants.borderRadiusXLarge,
                    alignItems: "center",
                    justifyContent: "center",
                    alignSelf: "flex-end",
                    backgroundColor: getThemeColor("white", theme),
                }}>
                <Image source={NewImages.icons.tick} style={globalStyles.tinyIcon} />
            </TouchableOpacity>
        </View>
    );
};

const MemberActions = ({actions}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);

    function _renderActionCities({item, index}) {
        const min = lang[user.lang].common.min;
        if (item.action_amount > 0) {
            return (
                <View
                    style={{
                        marginLeft: styleConstants.sizeM,
                        marginVertical: styleConstants.sizeM,
                    }}>
                    <View style={globalStyles.flexRow}>
                        <Image source={NewImages.icons.homePage} style={globalStyles.smallIcon} />
                        <AppText2
                            text={`${item.city.name} ${lang[user.lang].clanPage.village}(${
                                item.city?.cor_x
                            }x ${item.city?.cor_y}y ${item.city?.cor_z}z )`}
                            color={getThemeColor("primary", theme)}
                            style={{marginLeft: styleConstants.sizeS}}
                        />
                    </View>
                    {item.attacks.length > 0 && (
                        <View style={{marginLeft: styleConstants.sizeM}}>
                            <View style={globalStyles.flexRow}>
                                <Image
                                    source={NewImages.icons.sword}
                                    style={[
                                        globalStyles.smallIcon,
                                        {marginRight: styleConstants.sizeS},
                                    ]}
                                />
                                <AppText2 text={lang[user.lang].clanPage.attacks} />
                            </View>
                            {item.attacks.map((attack, index) => {
                                return (
                                    <View
                                        key={index}
                                        style={[
                                            globalStyles.flexRow,
                                            {
                                                marginLeft: styleConstants.sizeM,
                                                marginTop: styleConstants.sizeM,
                                            },
                                        ]}>
                                        <Image
                                            source={NewImages.icons.compass}
                                            style={[
                                                globalStyles.smallIcon,
                                                {marginRight: styleConstants.sizeS},
                                            ]}
                                        />
                                        <AppText2
                                            text={`${attack.name} ${attack.duration} ${min}`}
                                            style={{width: 300}}
                                        />
                                    </View>
                                );
                            })}
                        </View>
                    )}
                    {item.upcoming_attacks.length > 0 && (
                        <View
                            style={{
                                marginLeft: styleConstants.sizeM,
                                marginTop: styleConstants.sizeM,
                            }}>
                            <View style={globalStyles.flexRow}>
                                <Image
                                    source={NewImages.themeIcons[theme].activeShield}
                                    style={[
                                        globalStyles.smallIcon,
                                        {marginRight: styleConstants.sizeS},
                                    ]}
                                />
                                <AppText2 text={lang[user.lang].clanPage.upcomingAttacks} />
                            </View>
                            {item.upcoming_attacks.map((attack, index) => {
                                return (
                                    <View
                                        key={index}
                                        style={[
                                            globalStyles.flexRow,
                                            {marginLeft: styleConstants.sizeM},
                                        ]}>
                                        <Image
                                            source={NewImages.icons.compass}
                                            style={[
                                                globalStyles.smallIcon,
                                                {marginRight: styleConstants.sizeM},
                                            ]}
                                        />
                                        <AppText2
                                            text={`${attack.name} ${attack.duration} ${min}`}
                                            style={{width: 280}}
                                        />
                                    </View>
                                );
                            })}
                        </View>
                    )}
                </View>
            );
        }
    }

    function _renderAction(action) {
        return (
            <View style={{marginTop: styleConstants.sizeS}}>
                <AppText2 text={action.member} />
                <FlatList data={action.actions} renderItem={_renderActionCities} />
            </View>
        );
    }
    return (
        <FlatList
            ListHeaderComponent={
                <AppText2
                    text={lang[user.lang].clanPage.membersActions}
                    type={"subTitle"}
                    centered
                />
            }
            data={actions}
            renderItem={({item}) => _renderAction(item)}
        />
    );
};
