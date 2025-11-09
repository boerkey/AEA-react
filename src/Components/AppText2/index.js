import React from "react";
import {Text} from "react-native";

import {useSelector} from "react-redux";
import HighlightText from "@sanar/react-native-highlight-text";

import {globalFunctions} from "../../Helpers";
import {Fonts} from "../../Assets";
import {divideAndCut, getThemeColor} from "../../Helpers/globalFunctions";

const AppText2 = ({
    text = "",
    preText = "",
    postText = "",
    fontSize,
    onPress,
    maxLength,
    minifyLength,
    divideAndCutLength = 0,
    number,
    type = "body",
    color,
    style,
    highlight,
    highlightWords,
    highlightStyle,
    centered,
    children,
}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    text = text === null || text === undefined ? "" : text;
    if (text.length > maxLength) {
        text = text.substr(0, maxLength) + " ...";
    }

    function renderMinify() {
        if (text.length > minifyLength) {
            const extendedLength = text.length - minifyLength;
            return 15 - extendedLength * 0.5;
        }
    }

    function renderStyle() {
        let typeStyle = {};
        switch (type) {
            case "h1":
                typeStyle = {
                    fontSize: 24,
                    fontFamily: Fonts.Grange,
                    fontWeight: "400",
                };
                break;
            case "h2":
                typeStyle = {
                    fontSize: 20,
                    fontFamily: Fonts.Grange,
                    fontWeight: "400",
                };
                break;
            case "h3":
                typeStyle = {
                    fontSize: 14,
                    fontFamily: Fonts.RalewaySemibold,
                    fontWeight: "600",
                };
                break;
            case "h4":
                typeStyle = {
                    fontSize: 10,
                    fontFamily: Fonts.Raleway,
                    fontWeight: "500",
                };
                break;
            case "title":
                typeStyle = {
                    fontSize: 16,
                    fontFamily: Fonts.Grange,
                    fontWeight: "400",
                };
                break;
            case "subTitle":
                typeStyle = {
                    fontSize: 12,
                    fontFamily: Fonts.MontserratBold,
                    fontWeight: "700",
                };
                break;
            case "textContent1":
                typeStyle = {
                    fontSize: 14,
                    fontFamily: Fonts.Montserrat,
                    fontWeight: "400",
                };
                break;
            case "textContent2":
                typeStyle = {
                    fontSize: 12,
                    fontFamily: Fonts.Montserrat,
                    fontWeight: "400",
                };
                break;
            case "textContent3":
                typeStyle = {
                    fontSize: 10,
                    fontFamily: Fonts.MontserratMedium,
                    fontWeight: "400",
                };
                break;
            case "body":
                typeStyle = {
                    fontSize: 12,
                    fontFamily: Fonts.MontserratSemibold,
                    fontWeight: "600",
                };
                break;
            case "button":
                typeStyle = {
                    fontSize: 14,
                    fontFamily: Fonts.FrankRuh,
                    fontWeight: "500",
                };
                break;
            case "caption1":
                typeStyle = {
                    fontSize: 8,
                    fontFamily: Fonts.MontserratSemibold,
                    fontWeight: "600",
                };
                break;
            case "caption2":
                typeStyle = {
                    fontSize: 10,
                    fontFamily: Fonts.RalewaySemibold,
                    fontWeight: "600",
                };
                break;
            case "textMap1":
                typeStyle = {
                    fontSize: 6,
                    fontFamily: Fonts.MontserratSemibold,
                };
                break;
            case "textMap2":
                typeStyle = {
                    fontSize: 6,
                    fontFamily: Fonts.MontserratBold,
                };
                break;
        }
        if (fontSize) {
            typeStyle.fontSize = fontSize;
        }
        return {
            color: color ? color : getThemeColor("navIconsColor", theme),
            textAlign: centered ? "center" : "auto",
            ...typeStyle,
            ...style,
        };
    }

    function cutString(text, cutLength) {
        if (text && text.length > cutLength) {
            return text.substr(0, cutLength) + ".";
        }
        return text;
    }

    function renderText() {
        // Use the children prop if available
        text = children ? children : text;

        // Check if we need to divide and cut the string
        if (divideAndCutLength && text.length > divideAndCutLength) {
            return divideAndCut(text, divideAndCutLength);
        }

        // If no divideAndCutLength, just return the text or process the number
        return number ? globalFunctions.renderNumber(text, number) : text;
    }

    if (highlight) {
        return (
            <HighlightText
                onPress={onPress && onPress}
                style={renderStyle()}
                highlightStyle={highlightStyle}
                searchWords={highlightWords}
                textToHighlight={preText + renderText() + postText}
            />
        );
    }

    return (
        <Text onPress={onPress && onPress} style={renderStyle()}>
            {preText + renderText() + postText}
        </Text>
    );
};

export default AppText2;
