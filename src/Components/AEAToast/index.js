import React from "react";
import {ImageBackground} from "react-native";

import {NewImages} from "../../Assets";
import AppText2 from "../AppText2";
import {getThemeColor} from "../../Helpers/globalFunctions";
import {useSelector} from "react-redux";
import {styleConstants} from "../../Helpers";

const AEAToast = ({text1, text2}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    return (
        <ImageBackground
            style={{
                width: 254,
                minHeight: text1.length > 80 ? 70 : 56,
                alignItems: "center",
                justifyContent: "center",
                paddingVertical: 5,
                paddingHorizontal: 3,
            }}
            imageStyle={{borderRadius: styleConstants.borderRadiusLarge}}
            resizeMode={"cover"}
            source={NewImages.backgrounds.rectangle}>
            <AppText2
                text={text1}
                type={"body"}
                color={getThemeColor("secondary", theme)}
                centered
                style={{width: "92%"}}
            />
        </ImageBackground>
    );
};

export default AEAToast;
