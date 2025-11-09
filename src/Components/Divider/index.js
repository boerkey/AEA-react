import React from "react";
import {View} from "react-native";

import {useSelector} from "react-redux";

import {getThemeColor} from "../../Helpers/globalFunctions";

const Divider = ({marginVertical = 10, vertical = false, marginHorizontal = 15}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    return (
        <View
            style={{
                backgroundColor: getThemeColor("lineColor", theme),
                height: vertical ? "100%" : 0.5,
                marginVertical: vertical ? 0 : marginVertical,
                marginHorizontal: vertical ? marginHorizontal : 0,
            }}
        />
    );
};

export default Divider;
