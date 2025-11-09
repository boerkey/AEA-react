import React from "react";
import {StyleSheet, Image, TouchableOpacity, View, ImageBackground} from "react-native";

import {hasNotch} from "react-native-device-info";
import {useDispatch, useSelector} from "react-redux";

import {globalFunctions, globalStyles} from "../../Helpers";
import {lang, NewImages} from "../../Assets";
import {AppText2} from "../index";
import {getThemeColor} from "../../Helpers/globalFunctions";
import {authActions} from "../../Redux/Actions";
import {CopilotStep, walkthroughable} from "react-native-copilot";

const CopilotView = walkthroughable(View);

const BottomTabs2 = ({activeTab = 0, onTabChange, tabs = []}) => {
    const dispatch = useDispatch();
    const theme = useSelector(state => state.uiReducer.theme);
    const LL = useSelector(state => state.authReducer.lang);

    const getSelectedColor = index =>
        index === activeTab ? getThemeColor("navigateBar", theme) : "";

    function getTabs() {
        let renderedTabs = [],
            name,
            icon;
        if (tabs.length > 0) {
            const eachWidth = 100 / tabs.length;
            tabs.forEach((item, i) => {
                const {name, icon} = item;
                renderedTabs.push(
                    <TouchableOpacity
                        key={i}
                        onPress={() => onTabChange(i)}
                        onLongPress={() => dispatch(authActions.refresh())}
                        style={[
                            styles.dynamicTab,
                            {width: `${eachWidth}%`, marginBottom: !name ? 4 : 0},
                        ]}>
                        {activeTab === i ? (
                            <ImageBackground source={NewImages.themeIcons[theme].iconHighlight}>
                                <Image source={icon} style={styles.biggerIcon} />
                            </ImageBackground>
                        ) : (
                            <Image source={icon} style={styles.biggerIcon} />
                        )}
                        {name && (
                            <AppText2
                                text={name}
                                type={"caption2"}
                                color={getSelectedColor(i)}
                                style={{marginTop: 4}}
                            />
                        )}
                    </TouchableOpacity>,
                );
            });
        } else {
            for (let i = 0; i <= 4; i++) {
                let musicFunc;
                switch (i) {
                    case 0:
                        {
                            name = lang[LL].bottomTabs.home;
                            icon = NewImages.icons.homePage;
                        }
                        break;
                    case 1:
                        {
                            name = lang[LL].bottomTabs.units;
                            icon = NewImages.icons.sword;
                            musicFunc = "sword";
                        }
                        break;
                    case 2:
                        {
                            name = lang[LL].bottomTabs.map;
                            icon = NewImages.icons.mapPage;
                            musicFunc = "map";
                        }
                        break;
                    case 3:
                        {
                            name = lang[LL].bottomTabs.production;
                            icon = NewImages.icons.productionPage;
                            musicFunc = "production";
                        }
                        break;
                    case 4:
                        {
                            name = lang[LL].bottomTabs.researches;
                            icon = NewImages.icons.researchPage;
                            musicFunc = "page";
                        }
                        break;
                }

                renderedTabs.push(
                    <TouchableOpacity
                        onLongPress={() => dispatch(authActions.refresh())}
                        key={i}
                        onPress={() => {
                            onTabChange(i);
                            musicFunc && globalFunctions.playMusic(musicFunc);
                        }}
                        style={styles.tab}>
                        {activeTab === i ? (
                            <ImageBackground source={NewImages.themeIcons[theme].iconHighlight}>
                                <Image source={icon} style={styles.icon} />
                            </ImageBackground>
                        ) : (
                            <Image source={icon} style={styles.icon} />
                        )}
                        <AppText2
                            text={name}
                            type={"caption2"}
                            color={getSelectedColor(i)}
                            style={{marginTop: 4}}
                            divideAndCutLength={9}
                        />
                    </TouchableOpacity>,
                );
            }
        }
        return renderedTabs;
    }

    return (
        <CopilotStep order={5} text={lang[LL].walkthroughSteps[5]} name={"bottomTabs"}>
            <CopilotView style={styles.container}>
                <View style={globalStyles.flexRow}>{getTabs()}</View>
            </CopilotView>
        </CopilotStep>
    );
};

export default BottomTabs2;

const styles = StyleSheet.create({
    container: {
        padding: 8,
        // height: hasNotch() ? getScreenHeight(8.5) : getScreenHeight(5.75),
        paddingBottom: hasNotch() ? 25 : 8,
        width: "100%",
        position: "absolute",
        bottom: 0,

        backgroundColor: "#00000033",
    },
    tab: {
        width: "20%",
        alignItems: "center",
        justifyContent: "center",
    },
    dynamicTab: {
        alignItems: "center",
        justifyContent: "center",
    },
    icon: {
        width: 24,
        height: 24,
    },
    biggerIcon: {
        width: 27,
        height: 27,
    },
});
