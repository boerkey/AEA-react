import React, {useEffect} from "react";
import {FlatList, Image, RefreshControl, TouchableOpacity, View} from "react-native";

import {useDispatch, useSelector} from "react-redux";
import Swiper from "react-native-swiper";
import {useNavigation} from "@react-navigation/native";

import {notificationActions} from "../../../Redux/Actions";
import {aeaAxios, getScreenHeight, globalStyles, styleConstants} from "../../../Helpers";
import {getThemeColor, showToast} from "../../../Helpers/globalFunctions";
import {AppText2, Divider} from "../../../Components";
import {lang, NewImages} from "../../../Assets";
import CreateEpigraph from "./CreateEpigraph";

const Epigraphs = () => {
    const dispatch = useDispatch();
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);

    const epigraphs = useSelector(state => state.notificationReducer.epigraphs);
    const epigraphsRefreshing = useSelector(state => state.notificationReducer.epigraphsRefreshing);
    const epigraphsLoading = useSelector(state => state.notificationReducer.epigraphsLoading);

    useEffect(() => {
        getEpigraphs();
    }, []);

    function getEpigraphs() {
        dispatch(notificationActions.getEpigraphs());
    }

    return (
        <View
            style={{
                paddingVertical: styleConstants.sizeML,
                paddingHorizontal: styleConstants.primaryGap,
                height: getScreenHeight(80),
            }}>
            <Swiper
                loop={false}
                activeDotColor={getThemeColor("primary", theme)}
                dotColor={getThemeColor("mainBackground", theme)}>
                <>
                    <FlatList
                        ListEmptyComponent={
                            <AppText2
                                text={lang[user.lang].epigraphs.noEpigraphs}
                                centered
                                style={{marginTop: "50%"}}
                            />
                        }
                        refreshControl={
                            <RefreshControl
                                refreshing={epigraphsRefreshing}
                                onRefresh={getEpigraphs}
                                tintColor={"white"}
                            />
                        }
                        numColumns={1}
                        data={epigraphs}
                        renderItem={({item}) => <EpigraphItem item={item} />}
                    />
                </>
                <>
                    <CreateEpigraph getEpigraphs={getEpigraphs} />
                </>
            </Swiper>
        </View>
    );
};

export default Epigraphs;

const EpigraphItem = ({item}) => {
    const dispatch = useDispatch();
    const navigation = useNavigation();
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);

    function voteEpigraph(vote) {
        aeaAxios
            .post("vote_epigraph", {
                token: user.login_token,
                user_id: user.id,
                epigraph_id: item.id,
                vote,
            })
            .then(res => {
                showToast(res.data.result);
            });
    }

    return (
        <TouchableOpacity
            onPress={() =>
                navigation.navigate("EpigraphDetails", {
                    epigraphId: item.id,
                })
            }
            style={{
                backgroundColor: getThemeColor("mainBackground", theme),
                height: 100,
                borderRadius: styleConstants.borderRadius,
                marginBottom: styleConstants.primaryGap,
                padding: styleConstants.primaryGap,
                justifyContent: "space-between",
            }}>
            {user.role > 2 && (
                <TouchableOpacity
                    onLongPress={() => {
                        dispatch(
                            notificationActions.deleteContent(
                                1,
                                item.id,
                                item.title + "\n\n" + item.text,
                                item.user_id,
                            ),
                        );
                    }}
                    style={{position: "absolute", left: 10, top: 10}}>
                    <Image source={NewImages.icons.delete} style={globalStyles.smallIcon} />
                </TouchableOpacity>
            )}
            <AppText2 text={item.title} centered maxLength={25} />
            {item.grade > 0 && (
                <Image
                    source={NewImages.icons.epigraphA}
                    style={[globalStyles.smallIcon, {position: "absolute", right: 10, top: 10}]}
                    resizeMode={"contain"}
                />
            )}
            <Divider marginVertical={styleConstants.primaryGap} />
            <View style={globalStyles.flexRow}>
                <View style={globalStyles.flexRow}>
                    <Image
                        source={NewImages.themeIcons[theme].time}
                        style={globalStyles.smallIcon}
                    />
                    <AppText2 text={item.duration} style={{marginLeft: 3}} />
                </View>
                <View style={[globalStyles.flexRow, {marginLeft: styleConstants.primaryGap}]}>
                    <Image source={NewImages.icons.heart} style={globalStyles.smallIcon} />
                    <AppText2 text={item.point} style={{marginLeft: 3}} />
                </View>
                <View style={[globalStyles.flexRow, {marginLeft: styleConstants.primaryGap}]}>
                    <Image
                        source={NewImages.themeIcons[theme].epigraph}
                        style={globalStyles.smallIcon}
                    />
                    <AppText2 text={item.comment_count} style={{marginLeft: 3}} />
                </View>
                <View style={[globalStyles.flexRow, {marginLeft: styleConstants.primaryGap}]}>
                    <Image
                        source={NewImages.themeIcons[theme].eye}
                        style={globalStyles.smallIcon}
                    />
                    <AppText2 text={item.view_count} style={{marginLeft: 3}} />
                </View>
                <View style={{position: "absolute", right: 0, flexDirection: "row"}}>
                    <TouchableOpacity
                        onPress={() => voteEpigraph(-1)}
                        style={{marginRight: styleConstants.primaryGap}}>
                        <Image
                            source={NewImages.themeIcons[theme].listArrowDownSetting}
                            style={globalStyles.smallIcon}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => voteEpigraph(1)}>
                        <Image
                            source={NewImages.themeIcons[theme].listArrowDownSetting}
                            style={[globalStyles.smallIcon, {transform: [{rotate: "180deg"}]}]}
                        />
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    );
};
