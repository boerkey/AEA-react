import React, {useEffect, useState} from "react";
import {FlatList, Image, RefreshControl, TouchableOpacity, View} from "react-native";

import {useNavigation} from "@react-navigation/native";
import {useSelector} from "react-redux";

import {actionApis} from "../../Apis";
import {AEALoader, AppText2, Avatar, Header2, ScreenContainer} from "../../Components";
import {getScreenHeight, globalStyles, lang, styleConstants} from "../../Helpers";
import {getThemeColor} from "../../Helpers/globalFunctions";
import {NewImages} from "../../Assets";

const Wars = () => {
    const user = useSelector(state => state.authReducer.user);
    const [wars, setWars] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getConstantWars();
    }, []);

    function getConstantWars() {
        actionApis.getConstantWars().then(res => {
            const {wars, war_types} = res.data;
            setWars(wars);
            setLoading(false);
        });
    }

    return (
        <ScreenContainer>
            <Header2 title={lang[user.lang].constantWar.header} />
            <View style={{padding: styleConstants.primaryGap}}>
                <FlatList
                    refreshControl={
                        <RefreshControl
                            refreshing={loading}
                            onRefresh={() => {
                                setLoading(true);
                                setTimeout(getConstantWars, 250);
                            }}
                        />
                    }
                    contentContainerStyle={{paddingBottom: styleConstants.sizeL}}
                    data={wars}
                    renderItem={({item, index}) => <WarItem item={item} LL={user.lang} />}
                />
            </View>
        </ScreenContainer>
    );
};

export default Wars;

const WarItem = ({item, LL}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const navigation = useNavigation();

    function getAttackerColor() {
        if (item.winner_side === 1) {
            return getThemeColor("errorMessageColor", theme);
        }
        return getThemeColor("textInputColor", theme);
    }

    function getRoundColor() {
        if (item.winner_side === 1) {
            return getThemeColor("errorMessageColor", theme);
        }
        if (item.winner_side === 2) {
            return "#488360";
        }

        return getThemeColor("textInputColor", theme);
    }

    function getDefenderColor() {
        if (item.winner_side === 2) {
            return "#488360";
        }
        return getThemeColor("textInputColor", theme);
    }

    return (
        <TouchableOpacity
            onPress={() => navigation.navigate("WarDetails", {war: item})}
            style={[
                globalStyles.flexRowSpaceBetween,
                {
                    borderRadius: styleConstants.borderRadius,
                    marginBottom: styleConstants.sizeM,
                    paddingVertical: styleConstants.sizeM,
                    paddingHorizontal: styleConstants.primaryGap,
                    backgroundColor: getThemeColor("mainBackground", theme),
                },
            ]}>
            <View style={[globalStyles.flexRow, {width: "35%"}]}>
                <Avatar
                    onPress={() =>
                        navigation.navigate("ProfileModal", {profile_id: item.attacker?.id})
                    }
                    source={item.attacker?.img_url}
                    size={30}
                />
                <AppText2
                    text={item.attacker?.name ?? "X"}
                    color={getAttackerColor()}
                    style={{marginLeft: 5}}
                />
            </View>
            <View style={{alignItems: "center", width: "25%", alignSelf: "center"}}>
                <Image source={NewImages.themeIcons[theme].arenaVs} style={globalStyles.tinyIcon} />
                <AppText2
                    text={
                        item.preparation_time > 0
                            ? item.preparation_time + " " + lang[LL].common.min
                            : `R: ${item.round}`
                    }
                    color={getRoundColor()}
                    type={"caption1"}
                />
            </View>
            <View style={[{width: "35%", flexDirection: "row-reverse", alignItems: "center"}]}>
                <Avatar
                    onPress={() =>
                        navigation.navigate("ProfileModal", {profile_id: item.defender?.id})
                    }
                    source={item.defender?.img_url}
                    size={30}
                />
                <AppText2
                    style={{marginRight: 5}}
                    text={item.defender?.name ?? "X"}
                    color={getDefenderColor()}
                />
            </View>
        </TouchableOpacity>
    );
};
