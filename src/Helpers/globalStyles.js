import {StyleSheet} from "react-native";
import {FULL_SW, SH, SW} from "./Dimensions";

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    centeredContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    textButton: {
        backgroundColor: "rgba(255,252,221, 0.4)",
        width: "42%",
        marginLeft: 20 * SW,
        borderRadius: 5 * SW,
        height: 13 * SH,
        alignItems: "center",
        justifyContent: "center",
    },
    FWTextButton: {
        backgroundColor: "rgba(255,252,221, 0.4)",
        marginLeft: 20 * SW,
        borderRadius: 5 * SW,
        height: 13 * SH,
        alignItems: "center",
        justifyContent: "center",
    },
    smallCenteredText: {
        fontSize: 13 * SW,
        color: "black",
        textAlign: "center",
    },
    alignCenter: {
        alignItems: "center",
    },
    justAlignCenter: {
        justifyContent: "center",
        alignItems: "center",
    },
    flexRowOnly: {
        flexDirection: "row",
    },
    flexRowReverse: {
        flexDirection: "row-reverse",
    },
    flexRow: {
        flexDirection: "row",
        alignItems: "center",
    },
    flexRowSpaceBetween: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    flexRowSpaceBetweenOnly: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    flexRowSpaceBetweenNonAlign: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    flexRowSpaceEvenly: {
        flexDirection: "row",
        justifyContent: "space-evenly",
        alignItems: "center",
    },
    spaceBetween: {
        justifyContent: "space-between",
        alignItems: "center",
    },
    mTop: {
        marginTop: 4 * SH,
    },
    largeIcon: {
        width: 50 * SW,
        height: 50 * SW,
    },
    bigIcon: {
        width: 40 * SW,
        height: 40 * SW,
    },
    normalIcon: {
        width: 30 * SW,
        height: 30 * SW,
    },
    smallIcon: {
        width: 20 * SW,
        height: 20 * SW,
    },
    tinyIcon: {
        width: 15 * SW,
        height: 15 * SW,
    },
    mVertical3: {
        marginVertical: 3 * SW,
    },
    mVertical5: {
        marginVertical: 5 * SH,
    },
    mVertical10: {
        marginVertical: 10 * SH,
    },
    mVertical15: {
        marginVertical: 15 * SW,
    },
    mHorizontal15: {
        marginHorizontal: 15 * SW,
    },
    mHorizontal10: {
        marginHorizontal: 10 * SW,
    },
    m5: {
        margin: 5 * SW,
    },
    mTop5: {
        marginTop: 5 * SH,
    },
    mTop10: {
        marginTop: 10 * SW,
    },
    mTop15: {
        marginTop: 15 * SH,
    },
    mBot5: {
        marginBottom: 5 * SH,
    },
    mBot3: {
        marginBottom: 3 * SW,
    },
    mBot2: {
        marginBottom: 2 * SH,
    },
    mLeft5: {
        marginLeft: 5 * SW,
    },
    mLeft10: {
        marginLeft: 10 * SW,
    },
    mRight5: {
        marginRight: 5 * SW,
    },
    mRight10: {
        marginRight: 10 * SW,
    },

    p10: {
        padding: 10 * SW,
    },
    p15: {
        padding: 15 * SW,
    },

    defaultEmpireImage: {
        width: FULL_SW / 6,
        height: FULL_SW / 6,
        marginHorizontal: 1.5 * SW,
        borderRadius: 5 * SW,
    },
    boldText: {
        fontWeight: "bold",
    },
    f9: {
        fontSize: 9 * SW,
    },
    f10: {
        fontSize: 10 * SW,
    },
    f12: {
        fontSize: 12 * SW,
    },
    f16: {
        fontSize: 16 * SW,
    },
    BGButton: {
        width: 300 * SW,
        height: 44 * SW,
        marginTop: 4 * SH,
        alignSelf: "center",
    },
    BGHalfButton: {
        width: 152 * SW,
        height: 44 * SW,
        marginTop: 4 * SH,
        zIndex: 1,
        alignSelf: "center",
    },
    BGQuaButton: {
        width: 76 * SW,
        height: 44 * SW,
        marginTop: 4 * SH,
        zIndex: 1,
        alignSelf: "center",
    },
    BGButtonText: {
        textAlign: "center",
        fontSize: 17 * SW,
        fontWeight: "700",
        color: "#302719",
    },
    smallInfoText: {
        textAlign: "center",
        fontSize: 11 * SW,
        marginHorizontal: 5 * SW,
    },
    hitSlop: {
        top: 15,
        right: 15,
        bottom: 15,
        left: 15,
    },
    smallHitSlop: {
        top: 10,
        right: 10,
        bottom: 10,
        left: 10,
    },
    noListDataText: {
        marginTop: "60%",
        width: "80%",
        alignSelf: "center",
        fontWeight: "bold",
        textAlign: "center",
        fontSize: 18 * SW,
    },
});

export default styles;
