import React from "react";
import {ImageBackground} from "react-native";

import {NewImages} from "../../Assets";

const BackgroundView = ({style, imageStyle, children, source, resizeMode}) => {
    return (
        <ImageBackground
            resizeMode={resizeMode}
            style={style}
            imageStyle={imageStyle}
            source={source ? source : NewImages.backgrounds.main}>
            {children}
        </ImageBackground>
    );
};

export default BackgroundView;
