import React from "react";
import {TouchableOpacity, View} from "react-native";

import Modal from "react-native-modal";
import {useDispatch, useSelector} from "react-redux";

import {AppText2, BackgroundView} from "../../Components";
import {lang, NewImages} from "../../Assets";
import {getArenaBattleTypes} from "./logic";
import {screenWidth, styleConstants} from "../../Helpers";
import {getThemeColor} from "../../Helpers/globalFunctions";
import {commonActions} from "../../Redux/Actions";

const ArenaJoinModal = ({isVisible, onClose, LL}) => {
    const dispatch = useDispatch();

    const theme = useSelector(state => state.uiReducer.theme);
    const arenaBattleTypes = useSelector(state => state.commonReducer.arenaBattleTypes);

    function joinArena(type) {
        onClose();
        setTimeout(() => dispatch(commonActions.joinArena(type)), 250);
    }

    return (
        <Modal isVisible={isVisible} onBackdropPress={onClose} onBackButtonPress={onClose}>
            <BackgroundView
                style={{
                    width: screenWidth(75),
                    height: screenWidth(93),
                    alignSelf: "center",
                    padding: styleConstants.sizeML,
                }}
                imageStyle={{borderRadius: styleConstants.borderRadius}}
                source={NewImages.backgrounds.vertical}>
                <AppText2
                    centered
                    text={lang[LL].arena.pressTypeToJoin}
                    type={"title"}
                    color={getThemeColor("secondary", theme)}
                    style={{marginBottom: styleConstants.primaryGap}}
                />
                {getArenaBattleTypes(arenaBattleTypes, LL).map((item, i) => {
                    return (
                        <TouchableOpacity
                            key={i}
                            onPress={() => joinArena(i + 1)}
                            style={{
                                width: "100%",
                                borderWidth: 1,
                                borderColor: getThemeColor("secondary", theme),
                                marginBottom: styleConstants.primaryGap,
                                borderRadius: styleConstants.borderRadius,
                                padding: styleConstants.sizeM,
                                alignItems: "center",
                            }}>
                            <AppText2 text={item.name} color={getThemeColor("secondary", theme)} />
                            <AppText2
                                text={item.description}
                                color={getThemeColor("contrastColor", theme)}
                                style={{marginTop: styleConstants.sizeM}}
                            />
                        </TouchableOpacity>
                    );
                })}
                <AppText2
                    onPress={onClose}
                    text={lang[LL].common.cancel}
                    centered
                    color={getThemeColor("secondary", theme)}
                />
            </BackgroundView>
        </Modal>
    );
};

export default ArenaJoinModal;
