import React from "react";
import {ImageBackground, TouchableOpacity, StyleSheet} from "react-native";

import {useSelector} from "react-redux";
import FastImage from "react-native-fast-image";
import {useNavigation} from "@react-navigation/native";

import {globalFunctions} from "../../../Helpers";
import {AppText2} from "../../../Components";

const OverviewMapItem = ({item, onPress}) => {
    const navigation = useNavigation();

    const isZero = item.cor_x === 0 && item.cor_y === 0;

    function onSpotPressed() {
        if (!isZero) {
            onPress(item.cor_x, item.cor_y);
        }
    }

    return (
        <TouchableOpacity onPress={onSpotPressed}>
            <ImageBackground
                source={{
                    ...globalFunctions.getImageUrl(item.area_castle_owner_clan?.img_url, false),
                    cache: "force-cache",
                }}
                style={[
                    styles.container,
                    {
                        backgroundColor: isZero ? "#000" : "rgba(0, 0, 0, 0.42)",
                    },
                ]}
                imageStyle={{
                    borderRadius: 16,
                    borderColor: "#DBBB7A",
                    borderWidth: 1,
                }}>
                {!isZero && (
                    <>
                        <AppText2 text={item.cor_x + "X"} />
                        <AppText2 text={item.cor_y + "Y"} />
                    </>
                )}
                {!isZero && item.area_castle_owner && (
                    <TouchableOpacity
                        onPress={() =>
                            navigation.navigate("ProfileModal", {
                                profile_id: item.area_castle_owner.id,
                            })
                        }
                        style={{
                            position: "absolute",
                            top: -5,
                            right: -5,
                        }}>
                        <FastImage
                            onPress={console.warn}
                            source={globalFunctions.getImageUrl(item.area_castle_owner.img_url)}
                            style={styles.playerIcon}
                        />
                    </TouchableOpacity>
                )}
            </ImageBackground>
        </TouchableOpacity>
    );
};

export default OverviewMapItem;

const styles = StyleSheet.create({
    container: {
        width: 65,
        height: 65,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 9,
        marginBottom: 10,
        borderRadius: 16,
    },
    playerIcon: {
        width: 30,
        height: 30,
        borderWidth: 1,
        borderColor: "#DBBB7A",
        zIndex: 1,
        borderRadius: 16,
    },
});
