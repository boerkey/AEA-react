import React, {useEffect, useRef} from "react";
import {Animated, Easing} from "react-native";

import Modal from "react-native-modal";

import {NewImages} from "../../Assets";

const animationDuration = 1000;

const AEALoader = ({modal = false, isVisible, onClose, size = 85, style}) => {
    const rotateValue = useRef(new Animated.Value(0)).current;
    const fadeValue = useRef(new Animated.Value(1)).current;
    const scaleValue = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        // Rotation Animation
        const rotateAnimation = Animated.loop(
            Animated.timing(rotateValue, {
                toValue: 1,
                duration: animationDuration,
                easing: Easing.linear,
                useNativeDriver: true,
            }),
        );

        // Scale Animation
        const scaleAnimation = Animated.loop(
            Animated.sequence([
                Animated.timing(scaleValue, {
                    toValue: 1.25,
                    duration: animationDuration,
                    useNativeDriver: true,
                }),
                Animated.timing(scaleValue, {
                    toValue: 1,
                    duration: animationDuration,
                    useNativeDriver: true,
                }),
            ]),
        );

        // Fade Animation
        const fadeAnimation = Animated.loop(
            Animated.sequence([
                Animated.timing(fadeValue, {
                    toValue: 0.25,
                    duration: animationDuration,
                    useNativeDriver: true,
                }),
                Animated.timing(fadeValue, {
                    toValue: 1,
                    duration: animationDuration,
                    useNativeDriver: true,
                }),
            ]),
        );

        // Start all animations
        rotateAnimation.start();
        scaleAnimation.start();
        fadeAnimation.start();
    }, [fadeValue, rotateValue, scaleValue]);

    const rotate = rotateValue.interpolate({
        inputRange: [0, 1],
        outputRange: ["0deg", "360deg"],
    });

    if (modal) {
        return (
            <Modal
                animationIn={"fadeIn"}
                animationOut={"fadeOut"}
                isVisible={isVisible}
                onModalHide={onClose}
                style={{alignItems: "center"}}>
                <Animated.Image
                    source={NewImages.icons.compass}
                    style={[
                        {
                            opacity: fadeValue,
                            transform: [{rotate}, {scale: scaleValue}],
                            width: size,
                            height: size,
                        },
                    ]}
                />
            </Modal>
        );
    }

    return (
        <Animated.Image
            source={NewImages.icons.compass}
            style={[
                {
                    opacity: fadeValue,
                    transform: [{rotate}, {scale: scaleValue}],
                    width: size,
                    height: size,
                    alignSelf: "center",
                },
                style,
            ]}
        />
    );
};

export default AEALoader;
