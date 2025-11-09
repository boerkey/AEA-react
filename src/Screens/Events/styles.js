import {StyleSheet} from "react-native";
import {globalStyles, FULL_SH, SH, SW} from "../../Helpers";

const componentStyle = StyleSheet.create({
    title: {
        fontSize: 14 * SW,
        textAlign: "center",
        color: "black",
    },
    subTitle: {
        fontSize: 14 * SW,
        textAlign: "center",
        color: "black",
    },
    description: {
        fontSize: 11.5 * SW,
        color: "black",
    },
    topContainer: {
        padding: 10 * SW,
        height: FULL_SH * 0.36,
        borderBottomWidth: 0.6 * SW,
        borderBottomColor: "rgba(0, 0, 0, 0.2)",
    },
    durationContainer: {
        position: "absolute",
        left: 20 * SW,
        top: 20 * SW,
        alignItems: "center",
    },
    durationText: {
        fontSize: 12 * SW,
        fontWeight: "bold",
    },
    divider: {
        height: "100%",
        width: SW,
        backgroundColor: "rgba(0, 0, 0, 0.2)",
    },
    attendeesMainContainer: {
        width: "48%",
    },
    attendeesContainer: {
        marginHorizontal: 10 * SW,
        marginTop: 3 * SH,
        height: FULL_SH * 0.25,
    },
    crystalLeague: {
        fontWeight: "bold",
        fontSize: 12 * SW,
        textAlign: "center",
    },
    goldLeague: {
        fontWeight: "bold",
        fontSize: 12 * SW,
        textAlign: "center",
    },
    silverLeague: {
        color: "#f6e9e9",
        fontWeight: "bold",
        fontSize: 12 * SW,
        textAlign: "center",
    },
    bronzeLeague: {
        color: "#754e4e",
        fontWeight: "bold",
        fontSize: 12 * SW,
        textAlign: "center",
    },
});

const styles = {...componentStyle, ...globalStyles};

export default styles;
