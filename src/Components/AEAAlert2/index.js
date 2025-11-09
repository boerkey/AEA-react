import React from "react";
import {View} from "react-native";

import Modal from "react-native-modal";
import {useSelector} from "react-redux";

import {getThemeColor} from "../../Helpers/globalFunctions";
import BGButton2 from "../BGButton2";
import {getScreenHeight, lang, screenWidth, styleConstants} from "../../Helpers";
import {AppText2, BackgroundView} from "../index";

const AEAAlert2 = ({
    title,
    text,
    isVisible,
    onClose,
    onAccept,
    prompt,
    minHeight = 100,
    buttonText = "OK",
    bottomComponent,
    width,
}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const LL =
        useSelector(state =>
            state.authReducer.user ? state.authReducer.user.lang : state.authReducer.lang,
        ) || "tr";

    return (
        <Modal
            onBackdropPress={onClose}
            onBackButtonPress={onClose}
            isVisible={isVisible}
            style={{margin: 0}}
            animationIn={"fadeIn"}
            animationOut={"fadeOut"}>
            <BackgroundView
                resizeMode={"stretch"}
                style={{
                    width: width ? width : screenWidth(prompt ? 75 : 70),
                    minHeight,
                    maxHeight: getScreenHeight(70),
                    alignSelf: "center",
                    alignItems: "center",
                    padding: styleConstants.primaryGap,
                }}>
                <View style={{height: minHeight * 0.75, justifyContent: "center"}}>
                    {title && (
                        <AppText2
                            centered
                            text={title}
                            color={getThemeColor("secondary", theme)}
                            type={"title"}
                            style={{marginBottom: styleConstants.primaryGap}}
                        />
                    )}
                    {text && (
                        <AppText2 centered text={text} color={getThemeColor("secondary", theme)} />
                    )}
                </View>
                {bottomComponent}
                <View style={[{marginTop: styleConstants.sizeL}]}>
                    {prompt ? (
                        <View style={{alignItems: "center"}}>
                            <BGButton2
                                text={buttonText}
                                type={"secondary"}
                                onPress={() => {
                                    onClose();
                                    setTimeout(onAccept, 500);
                                }}
                                resizeMode={"stretch"}
                            />
                            <AppText2
                                onPress={onClose}
                                text={lang[LL].login.cancel}
                                color={getThemeColor("secondary", theme)}
                                style={{
                                    marginTop: styleConstants.sizeL,
                                    marginBottom: styleConstants.primaryGap,
                                }}
                            />
                        </View>
                    ) : (
                        <BGButton2 text={buttonText} type={"secondary"} onPress={onClose} />
                    )}
                </View>
            </BackgroundView>
        </Modal>
    );
};

export default AEAAlert2;
