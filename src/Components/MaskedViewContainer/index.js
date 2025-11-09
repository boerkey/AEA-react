import React from "react";
import {View, StyleSheet} from "react-native";

import LinearGradient from "react-native-linear-gradient";
import MaskedView from "@react-native-community/masked-view";

import {screenWidth} from "../../Helpers";

const MaskedViewContainer = ({children}) => {
    return (
        <MaskedView
            style={styles.mask}
            maskElement={
                <View style={styles.maskElement}>
                    <LinearGradient
                        colors={["black", "black", "transparent"]}
                        locations={[0, 0.14, 0.98]}
                        style={styles.gradient}
                    />
                </View>
            }>
            {children}
        </MaskedView>
    );
};
export default MaskedViewContainer;

const styles = StyleSheet.create({
    mask: {
        width: screenWidth(100),
        height: 372,
        position: "absolute",
        top: 0,
        left: 0,
        margin: "auto",
        padding: 0,
    },
    maskElement: {
        flex: 1,
    },
    gradient: {
        width: "100%",
        height: "100%",
    },
    image: {
        width: "100%",
        height: "100%",
    },
});
