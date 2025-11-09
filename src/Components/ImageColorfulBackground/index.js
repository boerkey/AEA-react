import React from "react";
import {Image, ImageBackground} from "react-native";
import {NewImages} from "../../Assets";

const ImageColorfulBackground = ({
    source,
    size = 55,
    innerSizeMultiplier = 0.75,
    backgroundColor = "blue",
    style,
    innerImageStyle,
}) => {
    return (
        <ImageBackground
            source={NewImages.backgrounds[backgroundColor]}
            style={[
                {width: size, height: size, alignItems: "center", justifyContent: "center"},
                style,
            ]}>
            <Image
                source={source}
                style={{
                    width: size * innerSizeMultiplier,
                    height: size * innerSizeMultiplier,
                    ...innerImageStyle,
                }}
            />
        </ImageBackground>
    );
};

export default ImageColorfulBackground;
