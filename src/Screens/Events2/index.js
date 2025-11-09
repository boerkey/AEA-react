import React, {useEffect, useState} from "react";

import {useSelector} from "react-redux";

import {AppText, AppText2, BGButton2, Header2, ScreenContainer} from "../../Components";
import {commonApis} from "../../Apis";
import {lang, NewImages} from "../../Assets";
import {Image, Platform, ScrollView, View} from "react-native";
import {FULL_SH, getScreenHeight, globalStyles, screenWidth, styleConstants} from "../../Helpers";
import styles from "../Events/styles";
import {getThemeColor, showToast} from "../../Helpers/globalFunctions";

const Events2 = () => {
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);

    const [loaded, setLoaded] = useState(false);
    const [events, setEvents] = useState([]);
    const [eventTimers, setEventTimers] = useState([]);
    const [showAlert, setShowAlert] = useState(false);
    const [alertMessage, setAlertMessage] = useState("");
    const [view, setView] = useState(0);

    useEffect(() => {
        getEvents();
        const timer = setInterval(() => {
            setEventTimers(preEventTimers => {
                const newTimers = [];
                preEventTimers.map(t => newTimers.push(t - 1));
                return newTimers;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    async function getEvents() {
        setLoaded(false);
        const eventsRes = await commonApis.getEvents();
        setEvents(eventsRes.data);
        const newTimers = [];
        eventsRes.data.map(item => newTimers.push(item.left_seconds));
        setEventTimers(newTimers);
        setLoaded(true);
    }

    async function joinEvent() {
        try {
            const res = await commonApis.joinEvent(events[view].id);
            const {data} = res;
            if (data.message) {
                showToast(data.message);
            } else {
                showToast(data.result);
                getEvents();
            }
        } catch (e) {
            console.warn(e);
        }
    }

    function getFullTimeFromSeconds(seconds) {
        let hours = Math.floor(seconds / 3600);
        let minutes = Math.floor((seconds / 60) % 60);
        let lastSeconds = seconds % 60;

        hours = hours < 10 ? "0" + hours : hours;
        minutes = minutes < 10 ? "0" + minutes : minutes;
        lastSeconds = lastSeconds < 10 ? "0" + lastSeconds : lastSeconds;

        hours = parseInt(hours) === 0 ? "00" : hours;
        minutes = parseInt(minutes) === 0 ? "00" : minutes;

        return `${hours}:${minutes}:${lastSeconds}`;
    }

    function displayAlert(message) {
        setShowAlert(true);
        setAlertMessage(message);
    }

    function getSplittedDescription(description, index) {
        return description.split("XXX")[index];
    }

    function hasJoined() {
        if (events.length > 0) {
            const event = events[view];
            return event.attendees.find(attendee => attendee.user_id === user.id);
        }
        return false;
    }

    function getEventName() {
        return events[0][user.lang + "_name"] ?? events[0].en_name;
    }

    return (
        <ScreenContainer>
            <Header2 title={lang[user.lang].leftDrawer.events} />
            <View style={{padding: styleConstants.primaryGap}}>
                {events.length > 0 ? (
                    <View style={{alignItems: "center"}}>
                        <View
                            style={{
                                height: getScreenHeight(77, false),
                                alignItems: "center",
                                width: "100%",
                            }}>
                            <AppText2 text={getEventName()} type={"title"} />
                            <View style={[globalStyles.flexRow, {marginTop: styleConstants.sizeM}]}>
                                <Image
                                    source={NewImages.themeIcons[theme].time}
                                    style={styles.smallIcon}
                                />
                                <AppText2
                                    text={getFullTimeFromSeconds(eventTimers[0])}
                                    color={getThemeColor("errorMessageColor", theme)}
                                    style={{marginLeft: styleConstants.sizeS}}
                                />
                            </View>
                            <AppText2
                                text={lang[user.lang].common.prizes}
                                type={"title"}
                                style={{
                                    marginTop: styleConstants.primaryGap,
                                    marginBottom: styleConstants.sizeM,
                                }}
                            />
                            <View
                                style={{
                                    backgroundColor: getThemeColor("mainBackground", theme),
                                    padding: styleConstants.primaryGap,
                                    borderRadius: styleConstants.borderRadiusXLarge,
                                    width: "100%",
                                    flexDirection: "row",
                                    alignItems: "center",
                                    justifyContent: "space-evenly",
                                    height: getScreenHeight(
                                        Platform.OS === "android" ? (FULL_SH > 730 ? 15 : 25) : 25,
                                        false,
                                    ),
                                }}>
                                <View>
                                    <AppText2
                                        text={getSplittedDescription(
                                            events[0][
                                                user.lang === "tr"
                                                    ? "tr_description"
                                                    : "en_description"
                                            ],
                                            0,
                                        )}
                                        type={Platform.OS === "ios" ? "body" : "textContent3"}
                                        centered
                                    />
                                </View>
                                <View
                                    style={{
                                        height: "75%",
                                        backgroundColor: getThemeColor("lineColor", theme),
                                        width: 1,
                                    }}
                                />
                                <View>
                                    <AppText2
                                        text={getSplittedDescription(
                                            events[0][
                                                user.lang === "tr"
                                                    ? "tr_description"
                                                    : "en_description"
                                            ],
                                            1,
                                        )}
                                        centered
                                        type={Platform.OS === "ios" ? "body" : "textContent3"}
                                    />
                                </View>
                            </View>
                            <View
                                style={[
                                    globalStyles.flexRowSpaceBetween,
                                    {marginVertical: styleConstants.sizeM, width: "100%"},
                                ]}>
                                <View
                                    style={{
                                        backgroundColor: getThemeColor("mainBackground", theme),
                                        padding: styleConstants.primaryGap,
                                        borderRadius: styleConstants.borderRadiusXLarge,
                                        height: getScreenHeight(15, false),
                                        width: screenWidth(45),
                                    }}>
                                    <ScrollView>
                                        <View style={[globalStyles.flexRow, {alignSelf: "center"}]}>
                                            <Image
                                                source={NewImages.leagues["4"]}
                                                style={globalStyles.smallIcon}
                                            />
                                            <AppText2
                                                text={lang[user.lang].common.crystalLeague}
                                                style={{marginLeft: styleConstants.sizeS}}
                                            />
                                        </View>
                                        {events[0].attendees
                                            .filter(x => x.league === 4)
                                            .map((attendee, i) => (
                                                <View
                                                    style={[
                                                        globalStyles.flexRowSpaceBetween,
                                                        {marginTop: styleConstants.sizeS},
                                                    ]}
                                                    key={i}>
                                                    <AppText2
                                                        text={i + 1 + "." + attendee.name}
                                                        type={"textContent3"}
                                                    />
                                                    <AppText2
                                                        text={attendee.total_amount}
                                                        number
                                                        type={"textContent3"}
                                                    />
                                                </View>
                                            ))}
                                    </ScrollView>
                                </View>
                                <View
                                    style={{
                                        backgroundColor: getThemeColor("mainBackground", theme),
                                        padding: styleConstants.primaryGap,
                                        borderRadius: styleConstants.borderRadiusXLarge,
                                        height: getScreenHeight(15, false),
                                        width: screenWidth(45),
                                    }}>
                                    <ScrollView>
                                        <View style={[globalStyles.flexRow, {alignSelf: "center"}]}>
                                            <Image
                                                source={NewImages.leagues["3"]}
                                                style={globalStyles.smallIcon}
                                            />
                                            <AppText2
                                                text={lang[user.lang].common.goldLeague}
                                                style={{marginLeft: styleConstants.sizeS}}
                                            />
                                        </View>
                                        {events[0].attendees
                                            .filter(x => x.league === 3)
                                            .map((attendee, i) => (
                                                <View
                                                    style={[
                                                        globalStyles.flexRowSpaceBetween,
                                                        {marginTop: styleConstants.sizeS},
                                                    ]}
                                                    key={i}>
                                                    <AppText2
                                                        text={i + 1 + "." + attendee.name}
                                                        type={"textContent3"}
                                                    />
                                                    <AppText2
                                                        text={attendee.total_amount}
                                                        number
                                                        type={"textContent3"}
                                                    />
                                                </View>
                                            ))}
                                    </ScrollView>
                                </View>
                            </View>
                            <View style={[globalStyles.flexRowSpaceBetween, {width: "100%"}]}>
                                <View
                                    style={{
                                        backgroundColor: getThemeColor("mainBackground", theme),
                                        padding: styleConstants.primaryGap,
                                        borderRadius: styleConstants.borderRadiusXLarge,
                                        height: getScreenHeight(15, false),
                                        width: screenWidth(45),
                                    }}>
                                    <ScrollView>
                                        <View style={[globalStyles.flexRow, {alignSelf: "center"}]}>
                                            <Image
                                                source={NewImages.leagues["2"]}
                                                style={globalStyles.smallIcon}
                                            />
                                            <AppText2
                                                text={lang[user.lang].common.silverLeague}
                                                style={{marginLeft: styleConstants.sizeS}}
                                            />
                                        </View>
                                        {events[0].attendees
                                            .filter(x => x.league === 2)
                                            .map((attendee, i) => (
                                                <View
                                                    style={[
                                                        globalStyles.flexRowSpaceBetween,
                                                        {marginTop: styleConstants.sizeS},
                                                    ]}
                                                    key={i}>
                                                    <AppText2
                                                        text={i + 1 + "." + attendee.name}
                                                        type={"textContent3"}
                                                    />
                                                    <AppText2
                                                        text={attendee.total_amount}
                                                        number
                                                        type={"textContent3"}
                                                    />
                                                </View>
                                            ))}
                                    </ScrollView>
                                </View>
                                <View
                                    style={{
                                        backgroundColor: getThemeColor("mainBackground", theme),
                                        padding: styleConstants.primaryGap,
                                        borderRadius: styleConstants.borderRadiusXLarge,
                                        height: getScreenHeight(15, false),
                                        width: screenWidth(45),
                                    }}>
                                    <ScrollView>
                                        <View style={[globalStyles.flexRow, {alignSelf: "center"}]}>
                                            <Image
                                                source={NewImages.leagues["1"]}
                                                style={globalStyles.smallIcon}
                                            />
                                            <AppText2
                                                text={lang[user.lang].common.bronzeLeague}
                                                style={{marginLeft: styleConstants.sizeS}}
                                            />
                                        </View>
                                        {events[0].attendees
                                            .filter(x => x.league === 1)
                                            .map((attendee, i) => (
                                                <View
                                                    style={[
                                                        globalStyles.flexRowSpaceBetween,
                                                        {marginTop: styleConstants.sizeS},
                                                    ]}
                                                    key={i}>
                                                    <AppText2
                                                        text={i + 1 + "." + attendee.name}
                                                        type={"textContent3"}
                                                    />
                                                    <AppText2
                                                        text={attendee.total_amount}
                                                        number
                                                        type={"textContent3"}
                                                    />
                                                </View>
                                            ))}
                                    </ScrollView>
                                </View>
                            </View>
                        </View>
                        <BGButton2 text={lang[user.lang].common.join} onPress={joinEvent} />
                    </View>
                ) : (
                    <AppText2
                        text={lang[user.lang].events.noEvents}
                        style={{marginTop: "45%"}}
                        centered
                    />
                )}
            </View>
        </ScreenContainer>
    );
};

export default Events2;
