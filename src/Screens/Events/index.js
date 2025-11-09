import React, {useEffect, useState} from "react";
import {ImageBackground, SafeAreaView, View, Image, ScrollView} from "react-native";

import {useSelector} from "react-redux";
import Swiper from "react-native-swiper";

import {Header, Loader, AppText, AEAAlert} from "../../Components";
import {Images, lang} from "../../Helpers";
import {commonApis} from "../../Apis";

import styles from "./styles";

const Events = ({navigation}) => {
    const [loaded, setLoaded] = useState(false);
    const [events, setEvents] = useState([]);
    const [eventTimers, setEventTimers] = useState([]);
    const [showAlert, setShowAlert] = useState(false);
    const [alertMessage, setAlertMessage] = useState("");
    const [view, setView] = useState(0);

    const user = useSelector(state => state.authReducer.user);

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
                displayAlert(data.message);
            } else {
                displayAlert(data.result);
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

    return (
        <ImageBackground source={Images.patterns.but3} style={styles.container}>
            <SafeAreaView style={styles.container}>
                <AEAAlert
                    header=""
                    text={alertMessage}
                    visible={showAlert}
                    onClose={() => setShowAlert(false)}
                />
                <Header
                    title={lang[user.lang].leftDrawer.events}
                    onLeft={() => navigation.pop()}
                    leftIcon
                    leftsource={Images.icons.left}
                    rightIcon
                    rightsource={hasJoined() ? Images.icons.textPoint : Images.icons.plus}
                    onRight={hasJoined() ? getEvents : joinEvent}
                />
                {loaded ? (
                    <Swiper
                        loop={false}
                        showsPagination={true}
                        onIndexChanged={index => setView(index)}
                        activeDotColor={"#D87F27"}
                        containerStyle={styles.container}>
                        {events.length > 0 ? (
                            events.map((event, i) => (
                                <ImageBackground
                                    source={Images.patterns.but3}
                                    style={styles.container}
                                    key={i}>
                                    <View style={styles.topContainer}>
                                        <View style={styles.durationContainer}>
                                            <Image
                                                source={Images.icons.time}
                                                style={styles.bigIcon}
                                            />
                                            <AppText
                                                text={getFullTimeFromSeconds(eventTimers[i])}
                                                style={styles.durationText}
                                            />
                                        </View>
                                        <AppText
                                            text={
                                                user.lang === "tr" ? event.tr_name : event.en_name
                                            }
                                            style={styles.title}
                                        />
                                        <AppText
                                            withFont
                                            text={lang[user.lang].common.prizes}
                                            style={[styles.subTitle, styles.mTop15]}
                                        />
                                        <View style={[styles.flexRowSpaceEvenly]}>
                                            <AppText
                                                text={getSplittedDescription(
                                                    user.lang === "tr"
                                                        ? event.tr_description
                                                        : event.en_description,
                                                    0,
                                                )}
                                                style={styles.description}
                                            />
                                            <AppText
                                                text={getSplittedDescription(
                                                    user.lang === "tr"
                                                        ? event.tr_description
                                                        : event.en_description,
                                                    1,
                                                )}
                                                style={styles.description}
                                            />
                                        </View>
                                    </View>
                                    <View style={styles.flexRowSpaceBetween}>
                                        <View style={styles.attendeesMainContainer}>
                                            <View style={styles.attendeesContainer}>
                                                <ScrollView showsVerticalScrollIndicator={false}>
                                                    <AppText
                                                        text={lang[user.lang].common.crystalLeague}
                                                        style={styles.crystalLeague}
                                                    />
                                                    {event.attendees
                                                        .filter(x => x.league === 4)
                                                        .map((attendee, i) => (
                                                            <View
                                                                style={styles.flexRowSpaceBetween}
                                                                key={i}>
                                                                <AppText
                                                                    text={
                                                                        i + 1 + "." + attendee.name
                                                                    }
                                                                />
                                                                <AppText
                                                                    text={attendee.total_amount}
                                                                    number
                                                                />
                                                            </View>
                                                        ))}
                                                </ScrollView>
                                            </View>
                                            <View style={styles.attendeesContainer}>
                                                <ScrollView showsVerticalScrollIndicator={false}>
                                                    <AppText
                                                        text={lang[user.lang].common.goldLeague}
                                                        style={styles.goldLeague}
                                                    />
                                                    {event.attendees
                                                        .filter(x => x.league === 3)
                                                        .map((attendee, i) => (
                                                            <View
                                                                style={styles.flexRowSpaceBetween}
                                                                key={i}>
                                                                <AppText
                                                                    text={
                                                                        i + 1 + "." + attendee.name
                                                                    }
                                                                />
                                                                <AppText
                                                                    text={attendee.total_amount}
                                                                    number
                                                                />
                                                            </View>
                                                        ))}
                                                </ScrollView>
                                            </View>
                                        </View>

                                        <View style={styles.divider} />
                                        <View style={styles.attendeesMainContainer}>
                                            <View style={styles.attendeesContainer}>
                                                <ScrollView showsVerticalScrollIndicator={false}>
                                                    <AppText
                                                        text={lang[user.lang].common.silverLeague}
                                                        style={styles.silverLeague}
                                                    />
                                                    {event.attendees
                                                        .filter(x => x.league === 2)
                                                        .map((attendee, i) => (
                                                            <View
                                                                style={styles.flexRowSpaceBetween}
                                                                key={i}>
                                                                <AppText
                                                                    text={
                                                                        i + 1 + "." + attendee.name
                                                                    }
                                                                />
                                                                <AppText
                                                                    text={attendee.total_amount}
                                                                    number
                                                                />
                                                            </View>
                                                        ))}
                                                </ScrollView>
                                            </View>
                                            <View style={styles.attendeesContainer}>
                                                <ScrollView showsVerticalScrollIndicator={false}>
                                                    <AppText
                                                        text={lang[user.lang].common.bronzeLeague}
                                                        style={styles.bronzeLeague}
                                                    />
                                                    {event.attendees
                                                        .filter(x => x.league === 1)
                                                        .map((attendee, i) => (
                                                            <View
                                                                style={styles.flexRowSpaceBetween}
                                                                key={i}>
                                                                <AppText
                                                                    text={
                                                                        i + 1 + "." + attendee.name
                                                                    }
                                                                />
                                                                <AppText
                                                                    text={attendee.total_amount}
                                                                    number
                                                                />
                                                            </View>
                                                        ))}
                                                </ScrollView>
                                            </View>
                                        </View>
                                    </View>
                                </ImageBackground>
                            ))
                        ) : (
                            <ImageBackground source={Images.patterns.but3} style={styles.container}>
                                <AppText
                                    text={lang[user.lang].events.noEvents}
                                    style={styles.noListDataText}
                                />
                            </ImageBackground>
                        )}
                    </Swiper>
                ) : (
                    <Loader centered />
                )}
            </SafeAreaView>
        </ImageBackground>
    );
};

export default Events;
