import React, {useEffect, useState} from "react";
import {RefreshControl, View} from "react-native";

import {useDispatch, useSelector} from "react-redux";
import {FlashList} from "@shopify/flash-list";
import Swiper from "react-native-swiper";

import {AppText2, BGButton2, Divider, Header2, ScreenContainer} from "../../Components";
import {lang, NewImages} from "../../Assets";
import {authActions, commonActions} from "../../Redux/Actions";
import ArenaBattleContainer from "../Arena2/ArenaBattleContainer";
import {styleConstants} from "../../Helpers";
import ArenaJoinModal from "./ArenaJoinModal";
import {getThemeColor} from "../../Helpers/globalFunctions";
import HeroesList from "./HeroesList";

const Arena2 = ({navigation}) => {
    const dispatch = useDispatch();

    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);
    const arenaBattles = useSelector(state => state.commonReducer.arenaBattles);
    const arenaAttendees = useSelector(state => state.commonReducer.arenaAttendees);
    const arenaBattlesLoading = useSelector(state => state.commonReducer.arenaBattlesLoading);
    const hero = useSelector(state => state.authReducer.hero);

    const [showJoinModal, setShowJoinModal] = useState(false);

    useEffect(() => {
        getArenaBattles();
        dispatch(authActions.getHero());
    }, []);

    function getArenaBattles() {
        dispatch(commonActions.getArenaBattles());
    }

    return (
        <ScreenContainer>
            <Header2
                title={lang[user.lang].arena.title + ` (${arenaAttendees.length})`}
                rightIcon2
                rightsource2={NewImages.icons.sword}
                rightIcon
                rightsource={NewImages.icons.add}
                onRight={() => setShowJoinModal(true)}
            />

            <Swiper
                loop={true}
                dotStyle={{marginBottom: -styleConstants.sizeL * 2}}
                activeDotStyle={{marginBottom: -styleConstants.sizeL * 2}}
                activeDotColor={getThemeColor("primary", theme)}
                dotColor={getThemeColor("mainBackground", theme)}>
                <View style={{padding: styleConstants.primaryGap, flex: 1}}>
                    <AppText2 text={lang[user.lang].arena.pressToLearn} centered />
                    <BGButton2
                        text={lang[user.lang].arena[!hero ? "createAHero" : "myHero"]}
                        style={{marginVertical: 15, alignSelf: "center"}}
                        onPress={() => navigation.navigate("ArenaMyHero")}
                    />
                    <Divider />
                    <FlashList
                        estimatedItemSize={56}
                        data={arenaBattles}
                        renderItem={({item}) => <ArenaBattleContainer user={user} battle={item} />}
                        refreshControl={
                            <RefreshControl
                                refreshing={arenaBattlesLoading}
                                onRefresh={() => getArenaBattles()}
                            />
                        }
                    />
                </View>
                <>
                    <HeroesList />
                </>
            </Swiper>
            <ArenaJoinModal
                isVisible={showJoinModal}
                onClose={() => setShowJoinModal(false)}
                LL={user.lang}
            />
        </ScreenContainer>
    );
};

export default Arena2;
