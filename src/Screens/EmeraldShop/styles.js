import {StyleSheet} from "react-native";
import {colors, FULL_SH, SH, SW} from "../../Helpers";

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    availableEmeraldContainer: {
        marginTop: 5 * SW,
        backgroundColor: "#F6E5C3",
        marginHorizontal: 26 * SW,
        paddingVertical: 2 * SW,
        borderRadius: 5 * SW,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
    },
    availableEmeralds: {
        fontSize: 16 * SW,
        color: "#302719",
        textAlign: "center",
    },
    headText: {
        color: colors.darkOrange,
        fontSize: 19 * SW,
        margin: 5 * SW,
    },
    seconderHeadText: {
        fontSize: 16 * SW,
        margin: 5 * SW,
        color: colors.turquoise,
    },
    tagText: {
        fontSize: 16 * SW,
        textAlign: "center",
        marginTop: 5 * SH,
        color: colors.turquoise,
    },
    explainText: {
        fontSize: 14.3 * SW,
        width: "65%",
    },
    explainContainer: {
        marginTop: 5 * SH,
        marginHorizontal: 15 * SW,
    },
    seconderTagText: {
        fontSize: 16 * SW,
        marginVertical: 2 * SH,
        fontWeight: "bold",
    },
    emeraldPriceContainer: {
        height: 25 * SH,
        marginHorizontal: 25 * SW,
        marginTop: 4 * SH,
        paddingLeft: 4 * SW,
        paddingRight: 12 * SW,
        borderRadius: 5 * SW,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    premiumListContainer: {
        marginTop: 4 * SH,
        paddingHorizontal: 4 * SW,
        backgroundColor: colors.transparentGreen,
        borderRadius: 5 * SW,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    premiumPriceContainer: {
        marginTop: 4 * SH,
        paddingLeft: 4 * SW,
        paddingRight: 12 * SW,
        borderRadius: 5 * SW,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    BGButton: {
        width: 300 * SW,
        height: 44 * SW,
        marginTop: 5 * SH,
        alignSelf: "center",
    },
    bgButtonText: {
        textAlign: "center",

        fontSize: 17 * SW,
        color: "#302719",
    },
    emeraldIcon: {
        width: 43 * SW,
        height: 43 * SW,
    },
    emeraldAmountText: {
        fontSize: 17 * SW,
        color: "#851A1D",
        marginLeft: 10 * SW,
    },
    emeraldAmountText2: {
        fontSize: 17 * SW,
        color: "#851A1D",
    },
    emeraldPriceText: {
        fontSize: 17 * SW,
        color: "#851A1D",
    },
    styleImageContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginHorizontal: 20 * SW,
        marginTop: 5 * SH,
    },
    styleImage: {
        width: 140 * SW,
        height: 140 * SW,
        borderRadius: 5 * SW,
    },
    stylePriceText: {
        fontSize: 19 * SW,
    },
    styleExplanationText: {
        fontSize: 13 * SW,
        textAlign: "center",
        marginHorizontal: 25 * SW,
    },
    packagesContainer: {
        height: FULL_SH * 0.75,
    },
    noPackagesText: {
        marginTop: "50%",
        maxWidth: "90%",
        textAlign: "center",
        alignSelf: "center",
        fontSize: 17 * SW,
        fontWeight: "bold",
        color: colors.darkRed,
    },
});

export default styles;
