import {Platform} from "react-native";
import {
    widthPercentageToDP as screenWidth,
    heightPercentageToDP as screenHeight,
} from "react-native-responsive-screen";

import {SW, SH, FULL_SW, FULL_SH, SCREEN_RATIO} from "./Dimensions";
import aeaAxios from "./aeaAxios";
import globalStyles from "./globalStyles";
import * as globalFunctions from "./globalFunctions";
import {styleConstants, empireEnums} from "./globalConstants";
import {lang} from "../Assets";
import * as navigator from "./navigator";
import * as enums from "./enums";

function getScreenHeight(heightValue, ignoreHeight = false) {
    if (Platform.OS === "ios") {
        return screenHeight(heightValue);
    } else if (!ignoreHeight) {
        if (FULL_SH <= 640) {
            return screenHeight(heightValue + 4);
        } else {
            return screenHeight(heightValue + 6);
        }
    }
    return screenHeight(heightValue);
}

module.exports = {
    SW,
    SH,
    FULL_SW,
    FULL_SH,
    SCREEN_RATIO,
    aeaAxios,
    globalStyles,
    styleConstants,
    empireEnums,
    globalFunctions,
    lang,
    navigator,
    screenHeight,
    screenWidth,
    getScreenHeight,
    enums,
};
