import React from "react";
import {Image, View, StyleSheet, TouchableOpacity} from "react-native";

import {useSelector} from "react-redux";

import {NewImages} from "../../Assets";
import {getThemeColor} from "../../Helpers/globalFunctions";
import {AppText2} from "../index";
import {globalStyles} from "../../Helpers";

const Checkbox = ({onPress, checked, text = ""}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    return (
        <TouchableOpacity onPress={onPress}>
            <View style={{flexDirection: "row", alignItems: "center"}}>
                <Image
                    source={NewImages.icons[checked ? "checkBox" : "emptyCheckBox"]}
                    style={globalStyles.smallIcon}
                />
                {text && (
                    <AppText2
                        text={text}
                        style={{
                            marginLeft: 3,
                            color: getThemeColor(checked ? "primary" : "white", theme),
                        }}
                    />
                )}
            </View>
        </TouchableOpacity>
    );
};

export default Checkbox;

const styles = StyleSheet.create({
    tickContainer: {
        width: 25,
        height: 25,
        borderWidth: 0.75,
        borderRadius: 3,
    },
    tickStyle: {
        width: 24,
        height: 24,
    },
});
