import React from "react";
import {Text, TouchableOpacity, StyleSheet} from "react-native";
import {FULL_SW, globalFunctions, SH, SW} from "../../Helpers";
import FastImage from "react-native-fast-image";
import {useSelector} from "react-redux";

const OverviewMapItem = ({item, index, cities, onPress, clanCastle}) => {
    const maps = useSelector(state => state.authReducer.maps);

    function renderSpotStyle(matched, index) {
        let color;

        if (matched === 1) {
            color = "rgba(194, 199, 108, 0.6)";
        } else if (matched === 2) {
            color = "rgba(41, 119, 112, 0.6)";
        } else if (matched === 3) {
            color = "rgba(208, 154, 62, 0.6)";
        } else if (matched === 4) {
            color = "rgba(0,0,0,0.75)";
        } else {
            if (index % 2 === 0) {
                color = "rgba(163, 93, 67, 0.3)";
            } else {
                color = "rgba(112, 114, 108, 0.3)";
            }
        }

        return {
            backgroundColor: color,
        };
    }

    let matched = 0;

    cities?.forEach(city => {
        if (city.cor_x === item?.cor_x && city.cor_y === item?.cor_y) {
            matched = 1;
        }
    });

    if (maps[0].cor_x === item.cor_x && maps[0].cor_y === item.cor_y) {
        matched = 2;
    }
    if (item.cor_x === 3 && item.cor_y === 3) {
        matched = 3;
    }
    if (item.cor_x === -3 && item.cor_y === 3) {
        matched = 3;
    }
    if (item.cor_x === 3 && item.cor_y === -3) {
        matched = 3;
    }
    if (item.cor_x === -3 && item.cor_y === -3) {
        matched = 3;
    }
    if (item.cor_x === 0) {
        matched = 4;
    }

    return (
        <TouchableOpacity
            onPress={() => matched !== 4 && onPress(item)}
            style={[styles.overviewSpotContainer, renderSpotStyle(matched, index)]}>
            {item.area_castle_owner && (
                <FastImage
                    source={globalFunctions.getImageUrl(item.area_castle_owner.img_url)}
                    style={styles.userImage}
                />
            )}
            {item.area_castle_owner_clan && (
                <FastImage
                    source={globalFunctions.getImageUrl(item.area_castle_owner_clan.img_url)}
                    style={styles.clanImage}
                />
            )}
            {matched !== 4 && (
                <Text style={styles.mapCorText2}>
                    {" "}
                    {item.cor_x}X {"\n"}
                    {item.cor_y}Y
                </Text>
            )}
        </TouchableOpacity>
    );
};

export default OverviewMapItem;

const styles = StyleSheet.create({
    overviewSpotContainer: {
        width: FULL_SW * 0.165,
        height: FULL_SW * 0.165,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 1 * SW,
        borderColor: "#231F20",
        borderRadius: 5 * SW,
        marginTop: 4 * SH,
        marginLeft: 4 * SW,
    },
    mapCorText2: {
        textAlign: "center",
        fontSize: 10 * SW,
        color: "black",
    },
    userImage: {
        width: 25,
        height: 25,
        position: "absolute",
        left: 0,
        top: 0,
        borderBottomRightRadius: 15,
    },
    userName: {
        position: "absolute",
        left: 0,
        top: 0,
    },
    clanImage: {
        width: 25,
        height: 25,
        position: "absolute",
        right: 0,
        bottom: 0,
        borderTopLeftRadius: 15,
    },
    clanName: {},
});
