import React from "react";
import {Image, View} from "react-native";

import Modal from "react-native-modal";
import {useSelector} from "react-redux";

import {AppText2, BackgroundView} from "../../Components";
import {NewImages} from "../../Assets";
import {getThemeColor} from "../../Helpers/globalFunctions";
import {globalStyles, screenWidth, styleConstants} from "../../Helpers";

const BetsModal = ({isVisible, onClose}) => {
    const arenaBattle = useSelector(state => state.commonReducer.arenaBattle);
    const arenaBets = useSelector(state => state.commonReducer.arenaBets);
    const theme = useSelector(state => state.uiReducer.theme);

    function getHeroName(heroId) {
        if (arenaBattle.hero_id_1 === heroId) {
            return arenaBattle.hero_name_1;
        }
        if (arenaBattle.hero_id_2 === heroId) {
            return arenaBattle.hero_name_2;
        }
    }
    function getArenaBets() {
        const arr = [];
        arenaBets.map(bet => {
            arr.push({
                name: `${bet.user_name}: ${getHeroName(bet.winner_id)} (${
                    bet.bet_amount
                } / ${bet.bet_rate.toFixed(2)})`,
                rightIcon: NewImages.icons.emerald,
            });
        });
        return arr;
    }
    return (
        <Modal isVisible={isVisible} onBackdropPress={onClose} onBackButtonPress={onClose}>
            <BackgroundView
                style={{
                    width: screenWidth(75),
                    height: screenWidth(75),
                    alignSelf: "center",
                    padding: styleConstants.primaryGap,
                }}>
                {getArenaBets().map(each => (
                    <View
                        style={{
                            borderWidth: 1,
                            height: 52,
                            borderColor: getThemeColor("secondary", theme),
                            marginBottom: styleConstants.primaryGap,
                            borderRadius: styleConstants.borderRadius,
                            alignItems: "center",
                            flexDirection: "row",
                            justifyContent: "center",
                        }}>
                        <AppText2
                            text={each.name}
                            color={getThemeColor("secondary", theme)}
                            style={{marginRight: 5}}
                        />
                        <Image source={NewImages.icons.emerald} style={globalStyles.smallIcon} />
                    </View>
                ))}
            </BackgroundView>
        </Modal>
    );
};

export default BetsModal;
