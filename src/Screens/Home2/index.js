import React, {useEffect, useState} from "react";
import {View} from "react-native";
import Config from "react-native-config";

import {useDispatch, useSelector} from "react-redux";
import {DrawerActions} from "@react-navigation/native";
import {OneSignal, LogLevel} from 'react-native-onesignal';
import {useCopilot} from "react-native-copilot";

import {NewImages} from "../../Assets";
import CityTopPanel from "./components/CityTopPanel";
import TabContainer from "./components/TabContainer";
import {authActions, commonActions, notificationActions} from "../../Redux/Actions";
import {
    AEALoader,
    AppText2,
    BottomTabs2,
    Header2,
    Messages,
    Prompt2,
    ScreenContainer,
} from "../../Components";
import {showToast} from "../../Helpers/globalFunctions";
import {aeaAxios, lang} from "../../Helpers";
import Map from "./MapTab/Map";
import MapsOverview from "./MapTab/MapsOverview";
import {setHeader} from "../../Helpers/aeaAxios";
import {getHomeTabs, getProductionTabs, getResearchTabs, getWarTabs, VIEWS} from "./logic";
import Epigraphs from "./EpigraphTab/Epigraphs";
import AsyncStorage from "@react-native-community/async-storage";

const Home2 = ({navigation}) => {
    const dispatch = useDispatch();
    const copilot = useCopilot();
    const user = useSelector(state => state.authReducer.user);
    const theme = useSelector(state => state.uiReducer.theme);
    const selectedCity = useSelector(state => state.authReducer.selectedCity);

    const homeFirstTab = useSelector(state => state.authReducer.homeFirstTab);
    const homeSecondTab = useSelector(state => state.authReducer.homeSecondTab);
    const homeFourthTab = useSelector(state => state.authReducer.homeFourthTab);
    const newOperations = useSelector(state => state.authReducer.newOperations);

    const [view, setView] = useState(0);
    const [isMessagesVisible, setMessagesVisible] = useState(false);
    const [secondRegisterLocation, setSecondRegisterLocation] = useState(0);
    const [registering, setRegistering] = useState(false);

    useEffect(() => {
        const ONESIGNAL_APP_ID = Config.ONESIGNAL_APP_ID || 'YOUR_ONESIGNAL_APP_ID';
        OneSignal.initialize(ONESIGNAL_APP_ID);

        // Logging
        OneSignal.Debug.setLogLevel(LogLevel.Verbose);
        OneSignal.Debug.setAlertLevel(LogLevel.None);

        // Request push permission (shows system prompt if applicable)
        OneSignal.Notifications.requestPermission(true);

        // Foreground notification handler
        OneSignal.Notifications.addEventListener('foregroundWillDisplay', onForegroundNotification);

        // Get initial push subscription id and listen for changes
        OneSignal.User.pushSubscription.getIdAsync().then(registerSubscriptionId);
        OneSignal.User.pushSubscription.addEventListener('change', onPushSubscriptionChanged);

        dispatch(commonActions.getOverviewMaps());
        dispatch(notificationActions.getBlockedUserList());
        dispatch(commonActions.getSeasonWinners());
        getCurrentMap();

        return () => {
            OneSignal.Notifications.removeEventListener('foregroundWillDisplay', onForegroundNotification);
            OneSignal.User.pushSubscription.removeEventListener('change', onPushSubscriptionChanged);
        };
    }, []);

    function getCurrentMap() {
        dispatch(authActions.getCurrentMap());
    }

    function registerSubscriptionId(id) {
        if (!id) return;
        try {
            aeaAxios.post("register_notification", {
                notificationid: id,
                userid: user.id,
            });
        } catch (e) {
            console.log(e);
        }
    }

    function onPushSubscriptionChanged(event) {
        try {
            const currentId = event?.current?.id;
            if (currentId) registerSubscriptionId(currentId);
        } catch (e) {
            console.log(e);
        }
    }

    function onForegroundNotification(event) {
        const notificationValue = event.getNotification();
        showToast(notificationValue.body);
        dispatch(authActions.refresh());
    }

    function openDrawer() {
        navigation.dispatch(DrawerActions.openDrawer());
    }

    function renderTabs() {
        switch (view) {
            case VIEWS.HOME:
                return (
                    <TabContainer
                        activeTab={homeFirstTab}
                        onTabChange={i => dispatch(authActions.setHomeTab("homeFirstTab", i))}
                        tabs={getHomeTabs(user.lang, newOperations)}
                    />
                );
            case VIEWS.WAR:
                return (
                    <TabContainer
                        activeTab={homeSecondTab}
                        onTabChange={i => dispatch(authActions.setHomeTab("homeSecondTab", i))}
                        tabs={getWarTabs(user.lang)}
                        view={view}
                    />
                );
            case VIEWS.MAP:
                return <Map />;
            case VIEWS.PRODUCTION:
                return (
                    <TabContainer
                        activeTab={homeFourthTab}
                        onTabChange={i => dispatch(authActions.setHomeTab("homeFourthTab", i))}
                        tabs={getProductionTabs(user.lang)}
                        view={view}
                    />
                );
            case VIEWS.RESEARCHES:
                return <TabContainer view={view} activeTab={0} tabs={getResearchTabs(user.lang)} />;
            case VIEWS.EPIGRAPHS:
                return <Epigraphs />;
        }
    }

    if (user.is_new === 0) {
        function secondRegister(cityname) {
            setRegistering(true);
            aeaAxios
                .post("second_register", {
                    cityname,
                    userid: user.id,
                    choice: secondRegisterLocation,
                    lang: user.lang,
                })
                .then(res => {
                    const data = res.data;
                    setHeader(data.login_token, user.id);

                    if (data.result) {
                        dispatch(authActions.refresh());
                        getCurrentMap();
                    } else {
                        showToast(data.message);
                    }
                })
                .finally(() => {
                    setTimeout(() => setRegistering(false), 500);
                });
        }

        return (
            <ScreenContainer>
                <View style={{marginTop: "13%"}}>
                    {registering ? (
                        <AEALoader style={{marginTop: "35%"}} />
                    ) : (
                        <>
                            <AppText2
                                text={lang[user.lang].home.chooselocation}
                                type={"h1"}
                                style={{marginBottom: 15}}
                                centered
                            />
                            <MapsOverview
                                selectedCoordinates={""}
                                onSelect={i => setSecondRegisterLocation(i + 1)}
                            />
                        </>
                    )}
                </View>

                <Prompt2
                    onPress={secondRegister}
                    placeholder={lang[user.lang].home.choosecityname + " .."}
                    buttonText={lang[user.lang].home.create}
                    maxLength={10}
                    visible={secondRegisterLocation > 0}
                    onClose={() => setSecondRegisterLocation(0)}
                />
            </ScreenContainer>
        );
    }

    function showWalkthrough() {
        AsyncStorage.getItem("walkthroughDone").then(res => {
            if (!res) {
                setTimeout(() => copilot.start(), 1500);
                AsyncStorage.setItem("walkthroughDone", "true");
                showWalkthrough();
            }
        });
    }

    return (
        <ScreenContainer onLayout={showWalkthrough}>
            <Header2
                title={"AEA"}
                leftsource={NewImages.themeIcons[theme].keys}
                rightsource2={NewImages.themeIcons[theme].epigraph}
                rightsource={
                    view !== VIEWS.MAP ? NewImages.icons.chat : NewImages.themeIcons[theme].iconWars
                }
                onLeft={openDrawer}
                rightIcon
                rightIcon2={view !== VIEWS.MAP}
                onRight={() =>
                    view !== VIEWS.MAP
                        ? setMessagesVisible(true)
                        : dispatch(commonActions.showWarsModal(true))
                }
                onRight2={() => setView(VIEWS.EPIGRAPHS)}
                /*
                centerText={
                    user.notifications.message_amount > 0 && user.notifications.message_amount > 9
                        ? "9+"
                        : user.notifications.message_amount
                }

                 */
            />
            {view !== VIEWS.EPIGRAPHS && (
                <CityTopPanel
                    view={view}
                    selectedCity={selectedCity}
                    onCityChange={index => dispatch(authActions.setHomeTab("selectedCity", index))}
                />
            )}
            {renderTabs()}
            <BottomTabs2 activeTab={view} onTabChange={setView} userLang={user.lang} />
            <Messages isVisible={isMessagesVisible} onClose={() => setMessagesVisible(false)} />
        </ScreenContainer>
    );
};

export default Home2;
