import React from "react";
import {FlatList, Platform, ScrollView, View} from "react-native";

import {useSelector} from "react-redux";

import OverviewMapItem from "./OverviewMapItem";
import {AppText2} from "../../../Components";
import {getLocationOfTheEntity} from "../../../Helpers/globalFunctions";
import {lang} from "../../../Assets";
import {getScreenHeight, globalStyles, screenWidth} from "../../../Helpers";
import BGButton2 from "../../../Components/BGButton2";
import {FlashList} from "@shopify/flash-list";

const MapsOverviewList = ({selectedLocation, onSelect, onClose, onBack}) => {
    const user = useSelector(state => state.authReducer.user);
    const overviewMaps = useSelector(state => state.commonReducer.overviewMaps);

    return (
        <>
            <View style={[globalStyles.flexRowSpaceBetween, {marginHorizontal: 47}]}>
                <AppText2
                    text={
                        lang[user.lang].home[
                            getLocationOfTheEntity(overviewMaps[selectedLocation][2], true)
                        ]
                    }
                />
                <AppText2
                    onPress={onClose}
                    text={lang[user.lang].mapModel.closeOverview}
                    type={"subTitle"}
                    style={{textDecorationLine: "underline"}}
                />
            </View>
            <ScrollView
                contentContainerStyle={{
                    width: screenWidth(120),
                    height: "100%",
                    paddingTop: 25,
                }}
                showsHorizontalScrollIndicator={false}
                showsVerticalScrollIndicator={false}
                horizontal
                nestedScrollEnabled>
                <FlashList
                    showsHorizontalScrollIndicator={false}
                    showsVerticalScrollIndicator={false}
                    estimatedItemSize={75}
                    data={overviewMaps[selectedLocation]}
                    numColumns={overviewMaps[selectedLocation].length / 5}
                    renderItem={({item, index}) => (
                        <OverviewMapItem item={item} index={index} onPress={onSelect} />
                    )}
                />
            </ScrollView>
            <View style={{height: screenWidth(15)}} />
            {onBack && (
                <BGButton2
                    onPress={onBack}
                    text={lang[user.lang].mapModel.back}
                    style={{alignSelf: "center"}}
                />
            )}
        </>
    );
};

export default MapsOverviewList;
