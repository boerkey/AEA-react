import React, {useEffect, useRef, useState} from "react";

import Modal from "react-native-modal";
import {useSelector} from "react-redux";

import {AEAInput2, AppText2, BackgroundView} from "../index";
import {globalStyles, screenWidth, styleConstants} from "../../Helpers";
import {getThemeColor} from "../../Helpers/globalFunctions";
import BGButton2 from "../BGButton2";
import {Image} from "react-native";

const Prompt2 = ({
    visible,
    title,
    description,
    onClose,
    buttonText,
    value = "",
    onPress,
    keyboardType,
    keyboardType2,
    placeholder,
    placeholder2,
    maxLength,
    maxLength2,
    label,
    label2,
    twoInput,
    titleIcon,
}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const inputRef = useRef(null);
    const [text, setText] = useState("");
    const [text2, setText2] = useState("");

    useEffect(() => {
        if (value) {
            setText(value.toString());
        }
    }, [value]);

    useEffect(() => {
        if (visible === true) {
            setTimeout(() => {
                inputRef.current?.focus();
            }, 500);
        }
    }, [visible]);

    return (
        <Modal
            style={{justifyContent: "center", alignItems: "center"}}
            isVisible={visible}
            onBackButtonPress={onClose}
            onBackdropPress={onClose}>
            <BackgroundView
                style={{
                    height: screenWidth(twoInput ? 75 : 60),
                    width: screenWidth(78),
                    alignItems: "center",
                    justifyContent: "space-evenly",
                }}
                imageStyle={{borderRadius: styleConstants.borderRadiusLarge}}>
                {title && (
                    <AppText2
                        text={title}
                        type={"h2"}
                        style={{textAlign: "center", marginTop: styleConstants.primaryGap}}
                        color={getThemeColor("secondary", theme)}
                    />
                )}
                {titleIcon && <Image source={titleIcon} style={globalStyles.normalIcon} />}
                <AEAInput2
                    label={label}
                    keyboardType={keyboardType}
                    inputwidth={"90%"}
                    placeholder={placeholder}
                    borderColor={getThemeColor("secondary", theme)}
                    backgroundColor={"transparent"}
                    placeholderColor={"#828282"}
                    maxLength={maxLength}
                    onChangeText={name => setText(name)}
                    value={text}
                />
                {twoInput && (
                    <AEAInput2
                        label={label2}
                        keyboardType={keyboardType2}
                        inputwidth={"90%"}
                        placeholder={placeholder2}
                        borderColor={getThemeColor("secondary", theme)}
                        backgroundColor={"transparent"}
                        placeholderColor={"#828282"}
                        maxLength={maxLength2}
                        onChangeText={name => setText2(name)}
                        value={text2}
                    />
                )}
                {description && (
                    <AppText2
                        text={description}
                        color={getThemeColor("secondary", theme)}
                        style={{width: "90%"}}
                        centered
                    />
                )}
                <BGButton2
                    onPress={() => {
                        onClose();
                        setTimeout(() => onPress(text, text2), 250);
                        setText("");
                        setText2("");
                    }}
                    text={buttonText}
                    type={"secondary"}
                    color={getThemeColor("secondary", theme)}
                />
            </BackgroundView>
        </Modal>
    );
};

export default Prompt2;
