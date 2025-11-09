import React from "react";
import {ImageBackground, StyleSheet} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";

import {useSelector} from "react-redux";

import {NewImages} from "../../Assets";

const ScreenContainer = ({style, children, centered = false, onLayout}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    return (
        <SafeAreaView style={[centered ? styles.centeredContainer : styles.container, ] }>
        <ImageBackground
            onLayout={onLayout}
            style={[styles.container, style]}
            resizeMode={"cover"}
            source={NewImages.screenBackgrounds[theme]}>
                {children}
        </ImageBackground>
        </SafeAreaView>
    );
};

export default ScreenContainer;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    centeredContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
});
