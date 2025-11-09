import React from "react";
import {
    TouchableOpacity,
    View,
    StyleSheet,
    Image,
    ScrollView,
    Touchable,
    Pressable,
} from "react-native";

import {useSelector} from "react-redux";
import LinearGradient from "react-native-linear-gradient";

import {getThemeColor} from "../../Helpers/globalFunctions";
import {globalStyles, screenWidth, styleConstants} from "../../Helpers";
import {AppText2, Divider} from "../index";
import {NewImages} from "../../Assets";

const border = 16;

const AEADropdown = ({
    options = [
        {name: "Heyyy you", id: 1},
        {name: "Heyyy you", id: 1},
        {name: "You", id: 2},
    ],
    selectedIndex,
    onSelect,
    onIconPress,
    width = 90,
    itemsCentered,
    height,
    showIcons,
}) => {
    const theme = useSelector(state => state.uiReducer.theme);

    const isSelected = itemIndex => itemIndex === selectedIndex;
    const isFirstItem = itemIndex => itemIndex === 0;
    const isLastItem = itemIndex => itemIndex + 1 === options.length;

    function getBorders(index) {
        if (options.length === 1) {
            return {borderRadius: border};
        }
        if (isFirstItem(index)) {
            return {
                borderTopLeftRadius: border,
                borderTopRightRadius: border,
            };
        }
        if (isLastItem(index)) {
            return {
                borderBottomLeftRadius: border,
                borderBottomRightRadius: border,
            };
        }
    }
    return (
        <View
            style={{
                borderRadius: styleConstants.borderRadius,
                borderColor: getThemeColor("primary", theme),
                borderWidth: 1,
                backgroundColor: getThemeColor("mainBackground", theme),
                width: screenWidth(width),
                padding: 1,
            }}>
            <ScrollView style={{height}} showsVerticalScrollIndicator={false}>
                {options.map((option, index) => (
                    <TouchableOpacity onPress={() => onSelect(index, option)} key={index}>
                        {isSelected(index) ? (
                            <LinearGradient
                                key={index}
                                colors={["#627F88CC", "#2C465ECC"]}
                                style={[
                                    styles.container,
                                    getBorders(index),
                                    itemsCentered && {alignItems: "center"},
                                ]}>
                                <View style={globalStyles.flexRowSpaceBetween}>
                                    <View style={globalStyles.flexRow}>
                                        {option.leftIcon && (
                                            <Image
                                                source={option.leftIcon}
                                                style={[globalStyles.tinyIcon, {marginRight: 5}]}
                                            />
                                        )}
                                        <AppText2
                                            text={option.name}
                                            type={"h3"}
                                            color={getThemeColor(
                                                option.leftIcon === NewImages.icons.disband
                                                    ? "errorMessageColor"
                                                    : "navIconsColor",
                                                theme,
                                            )}
                                        />
                                    </View>
                                    {!option.leftIcon && (
                                        <Pressable
                                            onPress={() => {
                                                if (option.icon) {
                                                    onIconPress(index, option);
                                                }
                                            }}>
                                            <Image
                                                source={
                                                    option.icon ? option.icon : NewImages.icons.tick
                                                }
                                                style={{
                                                    width: option.iconSize ? option.iconSize : 14,
                                                    height: option.iconSize ? option.iconSize : 14,
                                                }}
                                            />
                                        </Pressable>
                                    )}
                                </View>
                            </LinearGradient>
                        ) : (
                            <View
                                key={index}
                                style={[styles.container, itemsCentered && {alignItems: "center"}]}>
                                <View style={globalStyles.flexRowSpaceBetween}>
                                    {option.leftIcon && (
                                        <Image
                                            source={option.leftIcon}
                                            style={[globalStyles.tinyIcon, {marginRight: 5}]}
                                        />
                                    )}
                                    <AppText2
                                        text={option.name}
                                        type={"h3"}
                                        color={getThemeColor(
                                            option.leftIcon === NewImages.icons.disband
                                                ? "errorMessageColor"
                                                : "navIconsColor",
                                            theme,
                                        )}
                                    />
                                    {(showIcons || option.icon) && (
                                        <Pressable
                                            hitSlop={globalStyles.hitSlop}
                                            onPress={() => {
                                                if (option.icon) {
                                                    onIconPress(index, option);
                                                }
                                            }}>
                                            <Image
                                                source={
                                                    option.icon ? option.icon : NewImages.icons.tick
                                                }
                                                style={{
                                                    width: option.iconSize ? option.iconSize : 14,
                                                    height: option.iconSize ? option.iconSize : 14,
                                                }}
                                            />
                                        </Pressable>
                                    )}
                                </View>
                            </View>
                        )}

                        {!isLastItem(index) && <Divider marginVertical={0} />}
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>
    );
};

export default AEADropdown;

const styles = StyleSheet.create({
    container: {
        height: 44,
        paddingHorizontal: 15,
        margin: -1,
        justifyContent: "center",
    },
});
