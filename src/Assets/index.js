import {lang} from "./Language";
import {NewImages} from "./NewImages";

const Fonts = {
    Montserrat: "Montserrat-Regular",
    MontserratMedium: "Montserrat-Medium",
    MontserratBold: "Montserrat-Bold",
    MontserratSemibold: "Montserrat-SemiBold",

    Raleway: "Raleway-Medium",
    RalewaySemibold: "Raleway-SemiBold",

    Grange: "Grange-Regular",
    FrankRuh: "FrankRuhlLibre-Medium",
};

const themeColors = {
    dark: {
        primary: "#dbbb7a",
        secondary: "#5d0a00",
        gray: "#bababa",
        white: "#f6f4eb",
        brown: "#675e5e",

        villageName: "#dbbb7a",
        elementEmpireIcon: "#223b51",
        mainBackground: "#0E181F",
        inactiveTabs: "#00000080",
        iconColorInactiveTabs: "#675e5e",
        strokeInactiveTabs: "#675e5e",
        navigateBar: "#dbbb7a",
        strokeBadge: "#dbbb7a",
        colorIconCard: "#dbbb7a",
        buttonColor: "#5d0a0080",
        textColor: "#BABABA",
        textColorButton: "#323232",
        textColorRegLog: "#F6F4EB",
        navIconsColor: "#F6F4EB",
        errorMessageColor: "#CB6256",
        lineColor: "#675E5E",
        textFieldsColor: "#909090",
        nameTextInput: "#F6F4EB",
        contrastColor: "#242424",
        iconUnitsColor: "#F6F4EB",
        iconInactiveTabsColor: "#675E5E",
        strokeInactiveTabsColor: "#675E5E",
    },
    light: {
        primary: "#364a5d",
        secondary: "#364a5d",
        gray: "#bababa",
        white: "#f6f4eb",
        brown: "#675e5e",

        villageName: "#F0D9BB",
        elementEmpireIcon: "#87AAC1",
        mainBackground: "#BED6E4",
        inactiveTabs: "#6E90A7",
        navIconsColor: "#F6F4EB",
        errorMessageColor: "#CB6256",
        nameTextInput: "#4A4A4A",
        textFieldsColor: "#909090",
        lineColor: "#675E5E",
        textColor: "#4A4A4A",
        textColorRegLog: "#909090",
        buttonColor: "#364A5D80",
        textColorButton: "#F6F4EB",
        navigateBar: "#F0D9BB",
        contrastColor: "#242424",
        iconUnitsColor: "#364A5D",
        iconInactiveTabsColor: "#B4C6CC",
        strokeInactiveTabsColor: "#6C8D9C",
    },
};

export {lang, Fonts, themeColors, NewImages};
