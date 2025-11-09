import React, {Component} from "react";
import {StatusBar, Keyboard, Image, ImageBackground} from "react-native";

import AsyncStorage from "@react-native-community/async-storage";
import {connect} from "react-redux";
import {Settings, AppLink, AppEventsLogger} from "react-native-fbsdk-next";

import mapDispatchToProps from "../../Redux/Actions";

import {aeaAxios, globalFunctions, screenWidth} from "../../Helpers";
import {setHeader} from "../../Helpers/aeaAxios";
import {commonApis} from "../../Apis";
import AEALoader from "../../Components/AEALoader";
import {NewImages} from "../../Assets";

class Splash extends Component {
    constructor(props) {
        super(props);

        this.language = globalFunctions.getDeviceLanguage();

        Settings.initializeSDK();
        AppLink.fetchDeferredAppLink().then(res => {
            if (res) {
                AppEventsLogger.logEvent(`appLink: ${res}`);
            }
        });
        Settings.setAdvertiserIDCollectionEnabled(true);
        Settings.setAdvertiserTrackingEnabled(true);
        Settings.setAutoLogAppEventsEnabled(true);
    }

    componentDidMount() {
        this.checkUI();
        setTimeout(() => this.checkToken(), 1500);
        this.props.setLanguage(this.language);

        StatusBar.setHidden(true);
        StatusBar.setBarStyle("light-content");

        aeaAxios
            .get("get_village_amounts", {
                params: {
                    lang: this.language,
                },
            })
            .then(res => {
                this.props.setLocationData(res.data.location_data, res.data.servers_info);
                this.props.setAds(res.data.ads_info.ios, res.data.ads_info.android);
            })
            .catch(e => console.log(e));

        commonApis.getGameValues().then(res => {
            this.props.setGameValues(res.data);
        });
        this.calculateOverViewMap();

        Keyboard.addListener("keyboardDidShow", this.handleKeyboardShow);
        Keyboard.addListener("keyboardDidHide", this.handleKeyboardHide);
    }

    handleKeyboardShow = () => {
        this.props.setKeyboard(true);
    };

    handleKeyboardHide = () => {
        this.props.setKeyboard(false);
    };

    calculateOverViewMap() {
        let array = [];
        let northWest = [];
        let northEast = [];
        let southWest = [];
        let southEast = [];

        for (let y = 1; y < 6; y++) {
            for (let x = 1; x < 6; x++) {
                let obj = {
                    cor_x: -(6 - x),
                    cor_y: 6 - y,
                };
                northWest.push(obj);
            }
        }

        for (let y = 1; y < 6; y++) {
            for (let x = 1; x < 6; x++) {
                let obj = {
                    cor_x: x,
                    cor_y: 6 - y,
                };
                northEast.push(obj);
            }
        }

        for (let y = 1; y < 6; y++) {
            for (let x = 1; x < 6; x++) {
                let obj = {
                    cor_x: -(6 - x),
                    cor_y: -y,
                };
                southWest.push(obj);
            }
        }

        for (let y = 1; y < 6; y++) {
            for (let x = 1; x < 6; x++) {
                let obj = {
                    cor_x: x,
                    cor_y: -y,
                };
                southEast.push(obj);
            }
        }

        array.push(northWest);
        array.push(northEast);
        array.push(southWest);
        array.push(southEast);

        this.props.setOverviewMap(array);
    }

    async checkToken() {
        let login_token = await AsyncStorage.getItem("login_token");
        let user_id = await AsyncStorage.getItem("user_id");
        login_token = await JSON.parse(login_token);
        user_id = await JSON.parse(user_id);
        if (login_token) {
            setHeader(login_token, user_id, this.language);
            this.props.refresh(null, null, null, null, this.props.navigation);
        } else {
            this.props.navigation.push("Login");
        }
    }

    async checkUI() {
        let homeUIBlocks = await AsyncStorage.getItem("@homeUIBlocks");
        homeUIBlocks = await JSON.parse(homeUIBlocks);
        if (homeUIBlocks) {
            this.props.setAllHomeUIBlocks(homeUIBlocks);
        }
    }

    render() {
        return (
            <ImageBackground source={NewImages.screenBackgrounds["dark"]} style={{flex: 1, justifyContent: "center", alignItems: "center"}}>
                <Image
                    source={NewImages.icons.wideLogo}
                    style={{
                        width: screenWidth(95),
                        height: screenWidth(95 * 0.54),
                        marginBottom: 15,
                        alignItems: "center",
                    }}
                />
                <AEALoader />
            </ImageBackground>
        );
    }
}

function mapStateToProps(state) {
    return {
        lang: state.lang,
    };
}

export default connect(mapStateToProps, mapDispatchToProps)(Splash);
