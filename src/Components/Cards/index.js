import React, {useState} from "react";
import {TouchableOpacity, View, ScrollView, StyleSheet} from "react-native";

import {useSelector} from "react-redux";
import {SW, SH, styleConstants} from "../../Helpers";
import AppText from "../AppText2";
import {getThemeColor} from "../../Helpers/globalFunctions";

const SelectableCards = ({list, title, onCardSelect, selectedIndex = -1}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const [selected, setSelected] = useState(selectedIndex);

    return (
        <>
            {title && <AppText text={title} style={styles.title} />}
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {list.map((item, i) => (
                    <View style={{flexDirection: "row"}} key={i}>
                        <TouchableOpacity
                            style={[
                                i === selected ? [styles.selectedItem, styles.item] : styles.item,
                                {borderColor: getThemeColor("secondary", theme)},
                            ]}
                            onPress={() => setSelected(i) + onCardSelect(i, item)}>
                            <AppText text={item.text} color={getThemeColor("secondary", theme)} />
                            <View style={styles.divider} />
                            <AppText
                                text={item.highlightText}
                                style={styles.highlightText}
                                type={"textContent3"}
                                color={getThemeColor("contrastColor", theme)}
                            />
                        </TouchableOpacity>
                        <View style={{marginLeft: 10 * SW}} />
                    </View>
                ))}
            </ScrollView>
        </>
    );
};

export default SelectableCards;

const styles = StyleSheet.create({
    title: {
        fontSize: 13 * SW,
        marginVertical: 7 * SH,
    },
    highlightText: {
        width: "90%",
        textAlign: "center",
    },
    divider: {
        width: "100%",
        height: 0.5,
        marginVertical: 1,
    },
    item: {
        borderRadius: styleConstants.borderRadius,
        borderWidth: SW,
        width: 140 * SW,
        minHeight: 90 * SW,
        paddingVertical: 5,
        paddingHorizontal: 2,
        justifyContent: "space-evenly",
        alignItems: "center",
    },
    selectedItem: {
        backgroundColor: "rgba(255, 252, 221, 0.3)",
    },
});
