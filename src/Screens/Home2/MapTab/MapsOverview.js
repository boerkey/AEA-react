import React from "react";
import {View, StyleSheet, TouchableOpacity} from "react-native";

import {useSelector} from "react-redux";

import {AppText2, BackgroundView} from "../../../Components";
import {lang, NewImages} from "../../../Assets";
import {globalStyles, screenWidth, styleConstants} from "../../../Helpers";
import {getThemeColor} from "../../../Helpers/globalFunctions";

const MapsOverview = ({selectedCoordinates = "SOUTH_WEST", onSelect}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);
    const locationData = useSelector(state => state.authReducer.location_data);

    function getStyles(show) {
        if (show) {
            const color = "rgba(255, 255, 255, 0.55)";
            switch (selectedCoordinates) {
                case "NORTH_WEST":
                    return {
                        backgroundColor: color,
                        borderTopLeftRadius: styleConstants.borderRadiusLarge,
                    };
                case "NORTH_EAST":
                    return {
                        backgroundColor: color,
                        borderTopRightRadius: styleConstants.borderRadiusLarge,
                    };
                case "SOUTH_WEST":
                    return {
                        height: "100%",
                        backgroundColor: color,
                        borderBottomLeftRadius: styleConstants.borderRadiusLarge,
                    };
                case "SOUTH_EAST":
                    return {
                        height: "100%",
                        backgroundColor: color,
                        borderBottomRightRadius: styleConstants.borderRadiusLarge,
                    };
            }
        }
    }

    return (
        <BackgroundView
            source={NewImages.backgrounds.locationVerticalMap}
            resizeMode={"stretch"}
            style={{
                width: screenWidth(86),
                height: screenWidth(86 * 1.8),
                alignSelf: "center",
                justifyContent: "space-between",
            }}>
            <View style={[globalStyles.flexRowOnly, {height: "50%"}]}>
                <TouchableOpacity
                    onPress={() => onSelect(0)}
                    style={[styles.each, getStyles("NORTH_WEST" === selectedCoordinates)]}>
                    <AppText2
                        text={lang[user.lang].home.northwest}
                        color={getThemeColor("lineColor", theme)}
                    />
                    <AppText2
                        text={`${lang[user.lang].home.villageAmount}: ${locationData.north_west}`}
                        color={getThemeColor("lineColor", theme)}
                        style={{marginTop: 6}}
                    />
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => onSelect(1)}
                    style={[styles.each, getStyles("NORTH_EAST" === selectedCoordinates)]}>
                    <AppText2
                        text={lang[user.lang].home.northeast}
                        color={getThemeColor("lineColor", theme)}
                    />
                    <AppText2
                        text={`${lang[user.lang].home.villageAmount}: ${locationData.north_east}`}
                        color={getThemeColor("lineColor", theme)}
                        style={{marginTop: 6}}
                    />
                </TouchableOpacity>
            </View>
            <View style={[globalStyles.flexRowOnly, {height: "50%"}]}>
                <TouchableOpacity
                    onPress={() => onSelect(2)}
                    style={[styles.each, getStyles("SOUTH_WEST" === selectedCoordinates)]}>
                    <AppText2
                        text={lang[user.lang].home.southwest}
                        color={getThemeColor("lineColor", theme)}
                    />
                    <AppText2
                        text={`${lang[user.lang].home.villageAmount}: ${locationData.south_west}`}
                        color={getThemeColor("lineColor", theme)}
                        style={{marginTop: 6}}
                    />
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => onSelect(3)}
                    style={[styles.each, getStyles("SOUTH_EAST" === selectedCoordinates)]}>
                    <AppText2
                        text={lang[user.lang].home.southeast}
                        color={getThemeColor("lineColor", theme)}
                    />
                    <AppText2
                        text={`${lang[user.lang].home.villageAmount}: ${locationData.south_east}`}
                        color={getThemeColor("lineColor", theme)}
                        style={{marginTop: 6}}
                    />
                </TouchableOpacity>
            </View>
        </BackgroundView>
    );
};

export default MapsOverview;

const styles = StyleSheet.create({
    each: {
        height: "99%",
        width: "50%",
        alignItems: "center",
        justifyContent: "center",
    },
});
