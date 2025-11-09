import React, {useState} from "react";
import {
    View,
    Modal,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    ImageBackground,
    Image,
} from "react-native";
import {FULL_SH, FULL_SW, SH, SW} from "../Helpers";
import {Images} from "../Images";
import AppText from "./AppText";

const MultiSelectModal = ({
    lang,
    visible,
    onClose,
    title,
    onSelect,
    onLongPress,
    data = [],
    long,
    itemContainer = styles.itemContainer,
}) => {
    const [deletedIndex, setDeletedIndex] = useState(-1);
    let deleted = lang === "tr" ? "Silindi" : "Deleted";
    return (
        <Modal
            statusBarTranslucent={false}
            animationType="fade"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}>
            <View style={styles.container}>
                <ImageBackground
                    source={Images.papers.def}
                    style={long ? styles.longInnerView : styles.innerView}>
                    <TouchableOpacity
                        hitSlop={{top: 8 * SW, left: 8 * SW, right: 8 * SW, bottom: 8 * SW}}
                        style={{position: "absolute", left: 8 * SW, zIndex: 555}}
                        onPress={onClose}>
                        <Image source={Images.icons.x} style={{width: 35 * SW, height: 35 * SW}} />
                    </TouchableOpacity>
                    <AppText style={styles.titleText} text={title} />
                    <ScrollView>
                        {data.map((item, index) => {
                            const {name, description, rightIcon} = item;
                            return (
                                <TouchableOpacity
                                    key={index}
                                    style={itemContainer}
                                    onLongPress={() => {
                                        if (onLongPress) {
                                            setDeletedIndex(index) +
                                                setTimeout(() => onLongPress(item, index), 1500);
                                        }
                                    }}
                                    onPress={() => onSelect(item.name, item.id, index, item)}>
                                    {deletedIndex == index ? (
                                        <AppText style={styles.deletedItemText} text={deleted} />
                                    ) : (
                                        <>
                                            <AppText style={styles.itemText} text={name} />
                                            <AppText
                                                style={styles.itemDescriptionText}
                                                text={description}
                                            />
                                        </>
                                    )}
                                    {rightIcon && (
                                        <Image source={rightIcon} style={styles.rightIcon} />
                                    )}
                                </TouchableOpacity>
                            );
                        })}
                    </ScrollView>
                </ImageBackground>
            </View>
        </Modal>
    );
};

MultiSelectModal.defaultProps = {
    visible: false,
};

export default MultiSelectModal;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: " rgba(22, 15, 11, 0.5)",
    },
    innerView: {
        height: FULL_SH * 0.7,
        width: FULL_SW * 0.8,
        marginBottom: 40 * SH,
    },
    longInnerView: {
        height: FULL_SH * 0.85,
        width: FULL_SW * 0.8,
        marginBottom: 5 * SH,
    },
    titleText: {
        marginVertical: 5 * SH,
        fontSize: 15 * SW,
        fontWeight: "bold",
        textAlign: "center",
    },
    itemContainer: {
        backgroundColor: "rgba(255,252,221, 0.4)",
        marginHorizontal: 10 * SW,
        marginVertical: 5 * SH,
        paddingVertical: 5 * SW,
        minHeight: 20 * SH,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 5 * SW,
    },
    textContainer: {
        paddingVertical: 3 * SW,
    },
    itemText: {
        fontSize: 14 * SW,
        marginLeft: 5 * SW,
        marginVertical: SW,
        textAlign: "center",
        fontWeight: "bold",
    },
    itemDescriptionText: {
        fontSize: 12 * SW,
        marginTop: 4 * SW,
        marginLeft: 5 * SW,
        textAlign: "center",
    },
    deletedItemText: {
        fontSize: 14 * SW,
        marginLeft: 5 * SW,
        marginVertical: SW,
        color: "#AC1F23",
        fontWeight: "bold",
    },
    rightIcon: {
        width: 25 * SW,
        height: 25 * SW,
        marginRight: -20 * SW,
        marginLeft: 5 * SW,
    },
});
