import React, {useEffect, useState} from "react";
import {ImageBackground, TouchableOpacity, View} from "react-native";

import {useSelector} from "react-redux";

import {lang, NewImages} from "../../../../Assets";
import {AEAAlert2, AppText2, Avatar} from "../../../../Components";
import {getThemeColor} from "../../../../Helpers/globalFunctions";
import {globalStyles, screenWidth, styleConstants} from "../../../../Helpers";

const SeasonWinners = () => {
    const user = useSelector(state => state.authReducer.user);
    const theme = useSelector(state => state.uiReducer.theme);
    const seasonWinners = useSelector(state => state.commonReducer.seasonWinners);
    const seasonTimeouts = useSelector(state => state.commonReducer.seasonTimeouts);
    const [showAlert, setShowAlert] = useState(false);

    const d = lang[user.lang].common.shortTimes.day;
    const h = lang[user.lang].common.shortTimes.hour;
    const m = lang[user.lang].common.shortTimes.minute;
    const s = lang[user.lang].common.shortTimes.second;

    function formatTime(seconds, showAll, two = false) {
        let days = Math.floor(seconds / (24 * 60 * 60));
        seconds %= 24 * 60 * 60;

        let hours = Math.floor(seconds / (60 * 60));
        seconds %= 60 * 60;

        let minutes = Math.floor(seconds / 60);
        seconds %= 60;

        days = days < 10 ? "0" + days : days;
        hours = hours < 10 ? "0" + hours : hours;
        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        if (showAll) {
            const fontSizes = two ? 16 : 20;
            const dividerDistance = two ? styleConstants.sizeS * 0.5 : styleConstants.sizeS;
            const divider = (
                <AppText2
                    text={":"}
                    fontSize={fontSizes}
                    color={getThemeColor("secondary", theme)}
                    style={{marginHorizontal: dividerDistance}}
                />
            );
            return (
                <View style={[globalStyles.flexRow, {marginTop: styleConstants.sizeM}]}>
                    <View style={{alignItems: "center"}}>
                        <AppText2
                            text={days}
                            color={getThemeColor("secondary", theme)}
                            fontSize={fontSizes}
                        />
                        <AppText2
                            text={lang[user.lang].common.fullTimes.days}
                            color={getThemeColor("secondary", theme)}
                            type={"caption1"}
                        />
                    </View>
                    {divider}
                    <View style={{alignItems: "center"}}>
                        <AppText2
                            text={hours}
                            color={getThemeColor("secondary", theme)}
                            fontSize={fontSizes}
                        />
                        <AppText2
                            text={lang[user.lang].common.fullTimes.hours}
                            color={getThemeColor("secondary", theme)}
                            type={"caption1"}
                        />
                    </View>
                    {divider}
                    <View style={{alignItems: "center"}}>
                        <AppText2
                            text={minutes}
                            color={getThemeColor("secondary", theme)}
                            fontSize={fontSizes}
                        />
                        <AppText2
                            text={lang[user.lang].common.fullTimes.minutes}
                            color={getThemeColor("secondary", theme)}
                            type={"caption1"}
                        />
                    </View>
                    {divider}
                    <View style={{alignItems: "center"}}>
                        <AppText2
                            text={seconds}
                            color={getThemeColor("secondary", theme)}
                            fontSize={fontSizes}
                        />
                        <AppText2
                            text={lang[user.lang].common.fullTimes.seconds}
                            color={getThemeColor("secondary", theme)}
                            type={"caption1"}
                        />
                    </View>
                </View>
            );
        }

        if (days > 0) return `${days}${d} ${hours}${h}`;
        if (hours > 0) return `${hours}${h} ${minutes}${m}`;
        if (minutes > 0) return `${minutes}${m} ${seconds}${s}`;
        return `${seconds}${s}`;
    }

    if (seasonWinners.length === 0) {
        return;
    }

    function renderWinners() {
        if (seasonWinners.length === 1) {
            return (
                <View style={{alignItems: "center"}}>
                    <Avatar source={seasonWinners[0].img_url} size={60} />
                    <AppText2
                        text={seasonWinners[0].name}
                        fontSize={20}
                        color={getThemeColor("contrastColor", theme)}
                        style={{
                            marginTop: styleConstants.sizeM,
                            marginBottom: styleConstants.sizeS,
                        }}
                    />
                    <AppText2
                        text={lang[user.lang].profileModal.clan}
                        type={"caption1"}
                        color={getThemeColor("contrastColor", theme)}
                    />
                    {formatTime(seasonTimeouts[0], true)}
                </View>
            );
        } else {
            return (
                <View style={[globalStyles.flexRowSpaceBetween, {width: "95%"}]}>
                    <View style={{alignItems: "center"}}>
                        <Avatar source={seasonWinners[0].img_url} size={60} />
                        <AppText2
                            text={seasonWinners[0].name}
                            fontSize={20}
                            color={getThemeColor("contrastColor", theme)}
                            style={{
                                marginTop: styleConstants.sizeM,
                                marginBottom: styleConstants.sizeS,
                            }}
                        />
                        <AppText2
                            text={lang[user.lang].profileModal.clan}
                            type={"caption1"}
                            color={getThemeColor("contrastColor", theme)}
                        />
                        {formatTime(seasonTimeouts[0], true, true)}
                    </View>
                    <View
                        style={{
                            height: "80%",
                            backgroundColor: getThemeColor("mainBackground", theme),
                            width: 1,
                        }}
                    />
                    <View style={{alignItems: "center", opacity: 0.6}}>
                        <Avatar source={seasonWinners[1].img_url} size={60} />
                        <AppText2
                            text={seasonWinners[1].name}
                            fontSize={20}
                            color={getThemeColor("contrastColor", theme)}
                            style={{
                                marginTop: styleConstants.sizeM,
                                marginBottom: styleConstants.sizeS,
                            }}
                        />
                        <AppText2
                            text={lang[user.lang].profileModal.clan}
                            type={"caption1"}
                            color={getThemeColor("contrastColor", theme)}
                        />
                        {formatTime(seasonTimeouts[1], true, true)}
                    </View>
                </View>
            );
        }
    }

    return (
        <TouchableOpacity hitSlop={globalStyles.hitSlop} onPress={() => setShowAlert(true)}>
            <ImageBackground
                style={{
                    marginBottom: styleConstants.sizeS,
                    marginRight: -styleConstants.sizeS,
                    width: 86,
                    height: 20,
                    alignItems: "center",
                    justifyContent: "center",
                }}
                source={NewImages.backgrounds.timeoutContainer}>
                <AppText2
                    text={formatTime(seasonTimeouts[0])}
                    color={getThemeColor("mainBackground", theme)}
                />
            </ImageBackground>
            <AEAAlert2
                width={screenWidth(seasonWinners.length > 1 ? 85 : 70)}
                title={"End of season"}
                isVisible={showAlert}
                onClose={() => setShowAlert(false)}
                bottomComponent={renderWinners()}
            />
        </TouchableOpacity>
    );
};

export default SeasonWinners;
