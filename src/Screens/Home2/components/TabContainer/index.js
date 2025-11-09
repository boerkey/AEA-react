import React from "react";
import {StyleSheet, View, TouchableOpacity, Image, Platform} from "react-native";

import {useSelector} from "react-redux";
import {walkthroughable, CopilotStep} from "react-native-copilot";

import {getScreenHeight, styleConstants} from "../../../../Helpers";
import {getThemeColor} from "../../../../Helpers/globalFunctions";
import {lang, NewImages} from "../../../../Assets";
import {AppText2} from "../../../../Components";
import {VIEWS} from "../../logic";

const CopilotView = walkthroughable(View);

const TabContainer = ({tabs, activeTab = 1, onTabChange, view}) => {
    const user = useSelector(state => state.authReducer.user);
    const theme = useSelector(state => state.uiReducer.theme);

    const isSelected = index => index === activeTab;
    const selectedTab = tabs[activeTab];

    function getTabs() {
        if (tabs.length > 1) {
            return tabs.map((eachTab, i) => {
                const size = isSelected(i) ? 45 : 35;
                return (
                    <TouchableOpacity
                        key={i}
                        onPress={() => onTabChange(i)}
                        style={[
                            styles.eachTab,
                            {
                                borderColor: getThemeColor(
                                    isSelected(i) ? "primary" : "lineColor",
                                    theme,
                                ),
                                backgroundColor: getThemeColor("mainBackground", theme),
                                borderBottomColor: getThemeColor(
                                    isSelected(i) ? "mainBackground" : "primary",
                                    theme,
                                ),
                                height: size,
                                width: size * 1.5,
                            },
                        ]}>
                        <Image
                            source={
                                NewImages.themeIcons[theme][
                                    isSelected(i) ? eachTab.activeIcon : eachTab.inactiveIcon
                                ]
                            }
                            style={{width: size * 0.6, height: size * 0.6}}
                        />
                    </TouchableOpacity>
                );
            });
        }
    }

    function getMainContainerHeight() {
        switch (view) {
            case VIEWS.WAR:
                return 62;
            case VIEWS.PRODUCTION:
                return 62;
            case VIEWS.RESEARCHES:
                return 56;
        }
        return 50;
    }

    function getInnerContainerHeight() {
        switch (view) {
            case VIEWS.WAR:
                return 54;
            case VIEWS.PRODUCTION:
                return 54;
            case VIEWS.RESEARCHES:
                return 48;
        }
        return 42;
    }

    return (
        <View style={styles.container}>
            <CopilotStep order={3} text={lang[user.lang].walkthroughSteps[3]} name={"Tabs"}>
                <CopilotView style={styles.topContainer}>{getTabs()}</CopilotView>
            </CopilotStep>
            <View
                style={[
                    styles.mainContainer,
                    {
                        backgroundColor: getThemeColor("mainBackground", theme),
                        borderColor: getThemeColor("primary", theme),
                        height: getScreenHeight(getMainContainerHeight(), true),
                        borderTopLeftRadius: view === VIEWS.RESEARCHES ? 16 : 0,
                        borderWidth: view === VIEWS.RESEARCHES ? 0 : 1,
                    },
                ]}>
                <AppText2
                    text={selectedTab?.title}
                    type={"title"}
                    style={{textAlign: "center", marginVertical: 13}}
                    color={getThemeColor("primary", theme)}
                />
                <View
                    style={{
                        height: getScreenHeight(getInnerContainerHeight(), true),
                    }}>
                    {selectedTab?.content}
                </View>
            </View>
        </View>
    );
};

export default TabContainer;

const styles = StyleSheet.create({
    container: {
        marginTop: Platform.OS === "ios" ? 30 : 0,
        padding: styleConstants.primaryGap,
    },
    topContainer: {
        flexDirection: "row",
        alignItems: "flex-end",
        marginBottom: -getScreenHeight(0.1, true),
    },
    mainContainer: {
        borderBottomRightRadius: 16,
        borderBottomLeftRadius: 16,
        borderTopRightRadius: 16,
    },
    eachTab: {
        borderTopRightRadius: 16,
        borderTopLeftRadius: 16,
        alignItems: "center",
        justifyContent: "center",
        zIndex: 3,
        borderWidth: 1,
    },
});
