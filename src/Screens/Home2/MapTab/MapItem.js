import React from "react";
import {TouchableOpacity, StyleSheet} from "react-native";

import {useSelector} from "react-redux";
import FastImage from "react-native-fast-image";

import {AppText2} from "../../../Components";
import {lang, NewImages} from "../../../Assets";
import {globalStyles, screenWidth} from "../../../Helpers";

const MapItem = ({item, onPress}) => {
    const user = useSelector(state => state.authReducer.user);
    let type = item.type,
        type_id = item.type_id,
        picSource,
        grade = item.grade,
        hasLevel = false;

    const city_info = item.city_info;

    if (type === 1) {
        hasLevel = true;
        switch (type_id) {
            case 1:
                picSource = NewImages.mapIcons.a1;
                break;
            case 2:
                picSource = NewImages.mapIcons.a2;
                break;
            case 3:
                picSource = NewImages.mapIcons.a3;
                break;
            case 4:
                picSource = NewImages.mapIcons.a4;
                break;
            case 5:
                picSource = NewImages.mapIcons.a5;
                break;
            case 10:
                picSource = NewImages.mapIcons.camp1;
                break;
            case 11:
                picSource = NewImages.mapIcons.emeraldMine;
                break;
        }
    }
    if (type === 2) {
        switch (grade) {
            case 1:
                picSource = NewImages.mapIcons.villageIcons[item.image_id ?? 1][1];
                break;
            case 2:
                picSource = NewImages.mapIcons.villageIcons[item.image_id ?? 1][2];
                break;
            case 3:
                picSource = NewImages.mapIcons.villageIcons[item.image_id ?? 1][3];
                break;
            case 4:
                picSource = NewImages.mapIcons.villageIcons[item.image_id ?? 1][4];
                break;
            case 10:
                picSource = NewImages.mapIcons.banditVillage;
                break;
        }
    }

    if (item.spot_info) {
        if (item.spot_info.spot_type === 1) {
            hasLevel = true;
            switch (type_id) {
                case 1:
                    picSource = NewImages.mapIcons.mine1;
                    break;
                case 2:
                    picSource = NewImages.mapIcons.mine2;
                    break;
                case 3:
                    picSource = NewImages.mapIcons.mine3;
                    break;
                case 4:
                    picSource = NewImages.mapIcons.mine4;
                    break;
                case 5:
                    picSource = NewImages.mapIcons.mine5;
                    break;
            }
        } else if (item.spot_info.spot_type === 2) {
            hasLevel = false;
            picSource = NewImages.mapIcons.castle;
        } else if (item.spot_info.spot_type === 3) {
            hasLevel = false;
            picSource = NewImages.mapIcons.continentCastle;
        } else if (item.spot_info.spot_type === 4) {
            hasLevel = false;
            picSource = NewImages.mapIcons.castle;
        }
    }

    function getBackgroundColor() {
        if (city_info?.user_id === user.id) {
            return "#A8D0DC";
        }
        if (city_info?.user_id === 8578) {
            return "#DCB4A8";
        }
        if (city_info) {
            return "#DCD1A8";
        }
        if (item.spot_type > 1) {
            return "#A8B6DC";
        }
        if (type === 0 && type_id === 2) {
            return "rgba(168,208,220,0.25)";
        }
        if (item.type === 1 && item.resource_amount > 0) {
            // return "#A8DCD0";
            // #A8B6DC
        }
        return "transparent";
    }
    return (
        <TouchableOpacity
            onPress={() => onPress({...item, imgSource: picSource})}
            style={[
                styles.container,
                {backgroundColor: getBackgroundColor(), height: picSource ? "auto" : 50},
            ]}>
            <AppText2 text={item.cor_z} color={"#323232"} centered type={"textMap1"} />
            {picSource && <FastImage source={picSource} style={globalStyles.normalIcon} />}
            {city_info && (
                <AppText2
                    text={`${city_info.name}`}
                    postText={`(${city_info.level})`}
                    divideAndCutLength={8}
                    type={"textMap2"}
                    color={"#395B73"}
                />
            )}
            {hasLevel && (
                <AppText2
                    text={`${lang[user.lang].common.level} ${grade}`}
                    type={"textMap2"}
                    color={"#395B73"}
                />
            )}
        </TouchableOpacity>
    );
};

export default MapItem;

const styles = StyleSheet.create({
    container: {
        width: screenWidth(14),
        alignItems: "center",
        marginTop: 15,
        padding: 3,
        borderRadius: 10,
    },
});
