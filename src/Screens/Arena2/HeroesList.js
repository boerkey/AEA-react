import React, {useEffect, useState} from "react";
import {FlatList, Image, View} from "react-native";

import {useSelector} from "react-redux";

import {commonApis} from "../../Apis";
import {globalFunctions, globalStyles, styleConstants} from "../../Helpers";
import {AppText2, Avatar, TooltipDropdown} from "../../Components";
import {getThemeColor} from "../../Helpers/globalFunctions";
import {lang, NewImages} from "../../Assets";

const HeroesList = () => {
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);
    const [heroes, setHeroes] = useState([]);
    const [filterText, setFilterText] = useState("level");

    useEffect(() => {
        getHeroes();
    }, [filterText]);

    function getHeroes() {
        commonApis.getHeroes(filterText).then(res => {
            setHeroes(res.data);
        });
    }

    const list = [
        {name: lang[user.lang].arena.level, key: "level"},
        {name: lang[user.lang].arena.wins, key: "wins"},
        {name: lang[user.lang].arena.loses, key: "loses"},
        {name: lang[user.lang].arena.draws, key: "draws"},
    ];

    return (
        <View style={{padding: styleConstants.primaryGap, paddingBottom: styleConstants.sizeL * 2}}>
            <TooltipDropdown
                selectedIndex={list.findIndex(each => each.key === filterText)}
                onSelect={(index, item) => setFilterText(item.key)}
                options={list}
                paddingHorizontal={0}
                childContentSpacing={-25}>
                <View
                    style={[
                        globalStyles.flexRowSpaceBetween,
                        {
                            width: "25%",
                            marginBottom: styleConstants.sizeL,
                            marginLeft: styleConstants.sizeM,
                            borderBottomWidth: 1,
                            borderColor: getThemeColor("textColor", theme),
                            paddingBottom: 2,
                        },
                    ]}>
                    <AppText2 text={lang[user.lang].arena[filterText]} />
                    <Image
                        source={NewImages.themeIcons[theme].listArrowDownSetting}
                        style={globalStyles.tinyIcon}
                    />
                </View>
            </TooltipDropdown>
            <FlatList
                showsVerticalScrollIndicator={false}
                data={heroes}
                renderItem={({item}) => <HeroItem item={item} LL={user.lang} />}
            />
        </View>
    );
};

export default HeroesList;

const HeroItem = ({item, LL}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    return (
        <View
            style={[
                globalStyles.flexRowOnly,
                {
                    height: 90,
                    backgroundColor: getThemeColor("mainBackground", theme),
                    marginBottom: styleConstants.primaryGap,
                    paddingVertical: 12,
                    paddingHorizontal: styleConstants.primaryGap,
                    borderWidth: 1,
                    borderColor: getThemeColor("primary", theme),
                    borderRadius: styleConstants.borderRadiusXLarge,
                },
            ]}>
            <Avatar source={item.img_url} size={65} />
            <View style={{marginLeft: 28}}>
                <AppText2 text={item.name} />
                <View
                    style={[
                        globalStyles.flexRowSpaceBetween,
                        {marginTop: styleConstants.sizeM, width: "85%"},
                    ]}>
                    <View style={{alignItems: "center"}}>
                        <AppText2 text={item.level} fontSize={20} />
                        <AppText2 text={lang[LL].arena.level} />
                    </View>
                    <View style={{alignItems: "center"}}>
                        <AppText2 text={item.wins} fontSize={20} />
                        <AppText2 text={lang[LL].arena.wins} />
                    </View>
                    <View style={{alignItems: "center"}}>
                        <AppText2 text={item.loses} fontSize={20} />
                        <AppText2 text={lang[LL].arena.loses} />
                    </View>
                    <View style={{alignItems: "center"}}>
                        <AppText2 text={item.draws} fontSize={20} />
                        <AppText2 text={lang[LL].arena.draws} />
                    </View>
                </View>
            </View>
        </View>
    );
};
