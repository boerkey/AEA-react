import React, {useState} from "react";
import {Image, TouchableOpacity, View, StyleSheet, TextInput} from "react-native";

import Modal from "react-native-modal";
import {useDispatch, useSelector} from "react-redux";

import {AppText2, BackgroundView, BGButton2, TooltipDropdown} from "../index";
import {Fonts, NewImages} from "../../Assets";
import {globalStyles, lang, screenWidth, styleConstants} from "../../Helpers";
import {getThemeColor, renderNumber} from "../../Helpers/globalFunctions";
import {getCityList} from "../CombatModal/logic";
import {authActions} from "../../Redux/Actions";

const ResourceDonateModal = ({isVisible, onClose, onDonate}) => {
    const dispatch = useDispatch();
    const theme = useSelector(state => state.uiReducer.theme);
    const city = useSelector(state => state.authReducer.city);
    const user = useSelector(state => state.authReducer.user);
    const selectedCity = useSelector(state => state.authReducer.selectedCity);

    const [selectedResource, setSelectedResource] = useState(6);
    const [amount, setAmount] = useState(0);

    function getStyle(resource) {
        return {
            borderWidth: 1,
            borderColor:
                selectedResource === resource
                    ? getThemeColor("errorMessageColor", theme)
                    : "transparent",
            padding: 2,
        };
    }

    const cityList = getCityList(user);

    function getMaxAmount() {
        switch (selectedResource) {
            case 6:
                return city.science;
            case 9:
                return user.coin;
            case 10:
                return user.emerald;
        }
    }

    return (
        <Modal isVisible={isVisible} onBackButtonPress={onClose} onBackdropPress={onClose}>
            <BackgroundView
                source={NewImages.backgrounds.main}
                resizeMode={"stretch"}
                style={{
                    paddingHorizontal: styleConstants.sizeL,
                    paddingVertical: styleConstants.primaryGap,
                    width: screenWidth(76),
                    height: screenWidth(56),
                    alignSelf: "center",
                }}>
                <View style={globalStyles.flexRowSpaceBetween}>
                    <TouchableOpacity
                        hitSlop={globalStyles.hitSlop}
                        onPress={() => setSelectedResource(6)}
                        style={getStyle(6)}>
                        <Image source={NewImages.icons.science} style={globalStyles.smallIcon} />
                    </TouchableOpacity>
                    <TouchableOpacity
                        hitSlop={globalStyles.hitSlop}
                        onPress={() => setSelectedResource(9)}
                        style={getStyle(9)}>
                        <Image source={NewImages.icons.coin} style={globalStyles.smallIcon} />
                    </TouchableOpacity>
                    <TouchableOpacity
                        hitSlop={globalStyles.hitSlop}
                        onPress={() => setSelectedResource(10)}
                        style={getStyle(10)}>
                        <Image source={NewImages.icons.emerald} style={globalStyles.smallIcon} />
                    </TouchableOpacity>
                </View>
                <View style={{marginTop: styleConstants.primaryGap, height: "55%"}}>
                    {selectedResource === 6 && (
                        <TooltipDropdown
                            selectedIndex={selectedCity}
                            options={cityList}
                            onSelect={index =>
                                dispatch(authActions.setHomeTab("selectedCity", index))
                            }
                            paddingHorizontal={0}
                            dropdownWidth={"60%"}
                            childContentSpacing={-15}>
                            <View
                                style={[
                                    styles.itemContainer,
                                    {
                                        borderColor: getThemeColor("secondary", theme),
                                    },
                                ]}>
                                <AppText2
                                    text={city.name}
                                    color={getThemeColor("contrastColor", theme)}
                                />
                                <Image
                                    source={NewImages.icons.arrowDown}
                                    style={[globalStyles.tinyIcon, {marginTop: 2}]}
                                />
                            </View>
                        </TooltipDropdown>
                    )}
                    <View
                        style={[
                            styles.itemContainer,
                            {
                                borderColor: getThemeColor("secondary", theme),
                                marginVertical: styleConstants.sizeM,
                            },
                        ]}>
                        <TextInput
                            keyboardType={"number-pad"}
                            placeholderTextColor={"#828282"}
                            placeholder={
                                lang[user.lang].home.typeAmount +
                                ` (Max: ${renderNumber(getMaxAmount())})`
                            }
                            style={{
                                fontFamily: Fonts.MontserratSemibold,
                                fontSize: 14,
                                width: "100%",
                            }}
                            returnKeyType={"done"}
                            onChangeText={val => setAmount(parseInt(val))}
                        />
                    </View>
                </View>
                <BGButton2
                    onPress={() => {
                        onClose();
                        onDonate({
                            selectedResource,
                            amount,
                            cityId: user.cities[selectedCity].id,
                        });
                    }}
                    text={lang[user.lang].common.donate}
                    type={"secondary"}
                    style={{alignSelf: "center"}}
                />
            </BackgroundView>
        </Modal>
    );
};
export default ResourceDonateModal;

const styles = StyleSheet.create({
    itemContainer: {
        width: "100%",
        height: 40,
        borderWidth: 1,
        borderRadius: styleConstants.borderRadius,
        alignItems: "center",
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: styleConstants.sizeM,
    },
});
