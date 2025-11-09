import React, {Component} from "react";
import {
    Platform,
    View,
    Image,
    Animated,
    ActivityIndicator,
    TouchableOpacity,
    Keyboard,
} from "react-native";

import {connect} from "react-redux";
import AsyncStorage from "@react-native-community/async-storage";
import * as Progress from "react-native-progress";
import DeviceInfo from "react-native-device-info";

import {AppText2, AEAInput2, Header2, AEALoader, Prompt2} from "../../Components";

import {
    SW,
    aeaAxios,
    globalFunctions,
    lang,
    getScreenHeight,
    globalStyles,
    styleConstants,
    screenWidth,
    empireEnums,
    FULL_SH,
} from "../../Helpers";
import {setHeader} from "../../Helpers/aeaAxios";
import mapDispatchToProps from "../../Redux/Actions";
import ScreenContainer from "../../Components/ScreenContainer";
import {getThemeColor} from "../../Helpers/globalFunctions";
import BGButton2 from "../../Components/BGButton2";
import {NewImages} from "../../Assets";

const isLargeScreen = FULL_SH > 640;

class Login extends Component {
    constructor(props) {
        super(props);

        this.state = {
            text: "",
            empirename: lang[this.props.lang].login.chooseempire,
            view: 1,
            opacity: new Animated.Value(1),
            loaded: true,
            empire: empireEnums.HUNS,
            modalVisible: false,
            secure: true,
            email: "",
            emailInvalid: false,
            name: "",
            nameInvalid: false,
            password: "",
            passwordInvalid: false,
            reference: "",
            pressed: false,
            visiblealert: false,
            textalert: null,
            headeralert: null,
            loginLoading: false,
            isLast: false,
            isPrompt: false,
            fakePressed: false,
            promptVisible: false,
            server: "",
            multiSelectVisible: false,
            keyboardOpen: false,
        };
    }

    renderAlert(header, text) {
        // this.setState({textalert: text, headeralert: header, visiblealert: true});
        globalFunctions.showToast(text);
    }

    goTo = screenName => {
        this.props.navigation.push(screenName);
    };

    validatemail() {
        let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
        let emailInvalid = false,
            passwordInvalid = false,
            nameInvalid = false;

        const {email, password, name, empire} = this.state;

        if (this.state.pressed === true) {
            return false;
        }
        if (name.trim().length === 0) {
            nameInvalid = true;
        }
        if (reg.test(email.trim("")) === false) {
            emailInvalid = true;
        }
        if (password.length < 6) {
            passwordInvalid = true;
        }

        if (nameInvalid || emailInvalid || passwordInvalid) {
            this.renderAlert("Uh...", lang[this.props.lang].login.pleasefill);
            return this.setState({
                emailInvalid,
                nameInvalid,
                passwordInvalid,
            });
        }

        this.setState({registerload: false});
        this.register();
    }

    getEmpireBars() {
        const {lang: LL, theme} = this.props;
        const {empire} = this.state;
        let economy = 1,
            attack = 1,
            defence = 1,
            science = 1;

        switch (empire) {
            case empireEnums.EGYPTIANS:
                economy = 1;
                attack = 0.6;
                defence = 0.4;
                science = 0.6;
                break;
            case empireEnums.CHINESE:
                economy = 0.6;
                attack = 0.4;
                defence = 1;
                science = 0.6;
                break;
            case empireEnums.HUNS:
                economy = 1;
                attack = 1;
                defence = 0.4;
                science = 0.6;
                break;
            case empireEnums.ROMANS:
                economy = 0.6;
                attack = 0.6;
                defence = 0.6;
                science = 0.6;
                break;
        }

        if (Platform.OS === "android") {
            const barSize = 100;
            return (
                <>
                    <View style={globalStyles.flexRowSpaceEvenly}>
                        <View>
                            <AppText2
                                type={"subTitle"}
                                text={lang[LL].login.economy}
                                style={{marginTop: styleConstants.sizeM, alignSelf: "flex-start"}}
                                color={getThemeColor("navIconsColor", theme)}
                            />
                            <Progress.Bar
                                color={getThemeColor("primary", theme)}
                                borderColor={"white"}
                                unfilledColor={"white"}
                                borderRadius={25}
                                borderWidth={2}
                                progress={economy}
                                width={barSize * SW}
                            />
                            <AppText2
                                type={"subTitle"}
                                text={lang[LL].login.attack}
                                style={{marginTop: styleConstants.sizeM, alignSelf: "flex-start"}}
                                color={getThemeColor("navIconsColor", theme)}
                            />
                            <Progress.Bar
                                color={getThemeColor("primary", theme)}
                                borderColor={"white"}
                                unfilledColor={"white"}
                                borderRadius={25}
                                borderWidth={2}
                                progress={attack}
                                width={barSize * SW}
                            />
                        </View>
                        <View style={{marginLeft: 50}}>
                            <AppText2
                                type={"subTitle"}
                                text={lang[LL].login.defence}
                                style={{marginTop: styleConstants.sizeM, alignSelf: "flex-start"}}
                                color={getThemeColor("navIconsColor", theme)}
                            />
                            <Progress.Bar
                                color={getThemeColor("primary", theme)}
                                borderColor={"white"}
                                unfilledColor={"white"}
                                borderRadius={25}
                                borderWidth={2}
                                progress={defence}
                                width={barSize * SW}
                            />
                            <AppText2
                                type={"subTitle"}
                                text={lang[LL].login.science}
                                style={{marginTop: styleConstants.sizeM, alignSelf: "flex-start"}}
                                color={getThemeColor("navIconsColor", theme)}
                            />
                            <Progress.Bar
                                color={getThemeColor("primary", theme)}
                                borderColor={"white"}
                                unfilledColor={"white"}
                                borderRadius={25}
                                borderWidth={2}
                                progress={science}
                                width={barSize * SW}
                            />
                        </View>
                    </View>
                </>
            );
        }

        const barSize = 180;
        return (
            <>
                <AppText2
                    type={"subTitle"}
                    text={lang[LL].login.economy}
                    style={{marginTop: styleConstants.sizeM, alignSelf: "flex-start"}}
                    color={getThemeColor("navIconsColor", theme)}
                />
                <Progress.Bar
                    color={getThemeColor("primary", theme)}
                    borderColor={"white"}
                    unfilledColor={"white"}
                    borderRadius={25}
                    borderWidth={2}
                    progress={economy}
                    width={barSize * SW}
                />
                <AppText2
                    type={"subTitle"}
                    text={lang[LL].login.attack}
                    style={{marginTop: styleConstants.sizeM, alignSelf: "flex-start"}}
                    color={getThemeColor("navIconsColor", theme)}
                />
                <Progress.Bar
                    color={getThemeColor("primary", theme)}
                    borderColor={"white"}
                    unfilledColor={"white"}
                    borderRadius={25}
                    borderWidth={2}
                    progress={attack}
                    width={barSize * SW}
                />
                <AppText2
                    type={"subTitle"}
                    text={lang[LL].login.defence}
                    style={{marginTop: styleConstants.sizeM, alignSelf: "flex-start"}}
                    color={getThemeColor("navIconsColor", theme)}
                />
                <Progress.Bar
                    color={getThemeColor("primary", theme)}
                    borderColor={"white"}
                    unfilledColor={"white"}
                    borderRadius={25}
                    borderWidth={2}
                    progress={defence}
                    width={barSize * SW}
                />
                <AppText2
                    type={"subTitle"}
                    text={lang[LL].login.science}
                    style={{marginTop: styleConstants.sizeM, alignSelf: "flex-start"}}
                    color={getThemeColor("navIconsColor", theme)}
                />
                <Progress.Bar
                    color={getThemeColor("primary", theme)}
                    borderColor={"white"}
                    unfilledColor={"white"}
                    borderRadius={25}
                    borderWidth={2}
                    progress={science}
                    width={barSize * SW}
                />
            </>
        );
    }

    getEmpireName() {
        const {empire} = this.state;
        let name = "";
        switch (empire) {
            case empireEnums.EGYPTIANS:
                name = lang[this.props.lang].login.egyptians;
                break;
            case empireEnums.CHINESE:
                name = lang[this.props.lang].login.chinese;
                break;
            case empireEnums.HUNS:
                name = lang[this.props.lang].login.huns;
                break;
            case empireEnums.ROMANS:
                name = lang[this.props.lang].login.romans;
                break;
        }
        return name;
    }

    async register() {
        const uniqueId = await DeviceInfo.getUniqueId();
        const systemName = DeviceInfo.getSystemName();
        const brand = DeviceInfo.getBrand();
        const model = DeviceInfo.getModel();
        const deviceCountry = DeviceInfo.getDeviceType();

        const language = globalFunctions.getDeviceLanguage();
        const bundleId = DeviceInfo.getBundleId();
        if (bundleId !== "com.aea" && Platform.OS === "android") {
            return this.renderAlert("Uhh..", lang[this.props.lang].login.noParallel);
        }

        this.setState({pressed: true});

        aeaAxios
            .post("register", {
                name: this.state.name,
                password: this.state.password,
                email: this.state.email,
                empire: this.state.empire,
                reference: this.state.reference,
                lang: language,
                deviceid: uniqueId,
                os: systemName,
                brand: brand,
                model: model,
                country: deviceCountry,
            })
            .then(res => {
                const data = res.data;
                if (data.result) {
                    setHeader(data.user.login_token, data.user.id);
                    this.renderAlert("Huh!", data.result);
                    this.props.firstRegister(data.user, data.location_data, data.game_details);
                    this.setState({pressed: false});
                    setTimeout(() => this.goTo("Home"), 750);
                } else {
                    this.renderAlert("Uh..", data.message);
                    this.setState({pressed: false});
                }
            })
            .catch(e => this.setState({pressed: false}));
    }

    login() {
        if (this.state.pressed == true || this.state.email == "" || this.state.pass == "") {
            return false;
        }

        const bundleId = DeviceInfo.getBundleId();

        if (bundleId !== "com.aea" && Platform.OS === "android") {
            return this.renderAlert("Uhh..", lang[this.props.lang].login.noParallel);
        }

        this.setState({pressed: true});

        aeaAxios
            .post("login", {
                email: this.state.email,
                pass: this.state.password,
                lang: this.props.lang,
            })
            .then(res => {
                const data = res.data;
                if (data.message) {
                    this.renderAlert("Uh..!", data.message);
                    this.setState({pressed: false});
                    return false;
                }
                setHeader(data.user.login_token, data.user.id, data.user.lang);
                this.props.refresh(null, null, null, null, this.props.navigation);
                this.saveData(data.register_token, data.user.login_token, data.user.id);
            })
            .catch(e => {
                console.log("ERRRRR");
                console.log(e.message);
            })
            .finally(() => this.setState({pressed: false}));
    }

    saveData(register_token, login_token, user_id) {
        AsyncStorage.setItem("register_token", JSON.stringify(register_token));
        AsyncStorage.setItem("login_token", JSON.stringify(login_token));
        AsyncStorage.setItem("user_id", JSON.stringify(user_id));
    }

    warnFake() {
        this.setState({isPrompt: true});
        this.renderAlert(
            lang[this.props.lang].login.warning,
            lang[this.props.lang].login.warningText,
        );
    }

    fakeLogin() {
        this.setState({pressed: true});

        aeaAxios
            .post("login", {
                email: "test2",
                pass: "12131415",
                lang: this.props.lang,
            })
            .then(res => {
                const data = res.data;
                if (data.message) {
                    this.renderAlert("Uh..!", data.message);
                    this.setState({fakePressed: false});
                    return false;
                }
                setHeader(data.user.login_token, data.user.id, data.user.lang);
                this.props.refresh(null, null, null, null, this.props.navigation);
                this.saveData(data.register_token, data.user.login_token, data.user.id);
                setTimeout(() => this.setState({fakePressed: false}), 1000);
            })
            .catch(e => {
                console.log(e);
                this.setState({fakePressed: false});
            })
            .finally(() => this.setState({pressed: false}));
    }

    resetPass(email) {
        aeaAxios
            .post("password_reset_request", {
                email: email,
                lang: this.props.lang,
            })
            .then(res => {
                this.renderAlert("", res.data.result);
            })
            .catch(e => console.warn(e));
    }

    changeEmpireState(next) {
        let lastNext = this.state.empire + next;
        if (lastNext < empireEnums.EGYPTIANS) {
            this.setState({empire: empireEnums.ROMANS});
        } else if (lastNext > empireEnums.ROMANS) {
            this.setState({empire: empireEnums.EGYPTIANS});
        } else {
            this.setState({empire: lastNext});
        }
    }

    renderView() {
        const {theme, lang: LL, keyboardOpen} = this.props;
        const {view, empire, emailInvalid, nameInvalid, passwordInvalid} = this.state;

        if (view === 1) {
            return (
                <View>
                    <View
                        style={{
                            height: getScreenHeight(25),
                            justifyContent: "center",
                            alignItems: "center",
                        }}>
                        <AppText2
                            text={lang[LL].login.welcomeToAea}
                            type={"h1"}
                            color={getThemeColor("primary", theme)}
                        />
                    </View>
                    <View
                        style={{
                            height: getScreenHeight(30),
                            alignSelf: "center",
                            width: "80%",
                            alignItems: "center",
                        }}>
                        <AEAInput2
                            containerStyle={{marginBottom: styleConstants.sizeL}}
                            placeholder={lang[LL].login.log1}
                            label={lang[LL].login.emailOrUserName}
                            onChangeText={email => this.setState({email: email})}
                            onSubmitEditing={() => {
                                setTimeout(() => this.passwordField.focus(), 250);
                            }}
                        />
                        <AEAInput2
                            onRef={ref => {
                                this.passwordField = ref;
                            }}
                            label={lang[LL].common.password}
                            placeholder={lang[LL].login.log2}
                            rightIcon={
                                <TouchableOpacity
                                    onPress={() => this.setState({secure: !this.state.secure})}>
                                    <Image
                                        style={globalStyles.normalIcon}
                                        source={NewImages.icons.eye}
                                    />
                                </TouchableOpacity>
                            }
                            secureTextEntry={this.state.secure}
                            onChangeText={password => this.setState({password: password})}
                            onSubmitEditing={() => {
                                Keyboard.dismiss();
                                setTimeout(() => this.login(), 250);
                            }}
                        />
                        <TouchableOpacity
                            style={{
                                alignSelf: "flex-end",
                                marginRight: 20,
                                marginTop: 15,
                            }}
                            onPress={() => this.setState({promptVisible: true})}
                            hitSlop={globalStyles.hitSlop}>
                            <AppText2
                                text={lang[LL].login.iforgot}
                                type={"body"}
                                style={{
                                    textDecorationLine: "underline",
                                }}
                                color={getThemeColor("textColor", theme)}
                            />
                        </TouchableOpacity>
                    </View>
                    <View
                        style={{
                            height: getScreenHeight(50),
                            alignItems: "center",
                        }}>
                        <BGButton2 onPress={() => this.login()} text={lang[LL].login.login} />
                        {Platform.OS === "ios" && (
                            <BGButton2
                                text={lang[LL].login.quicklook}
                                style={{marginTop: 31}}
                                onPress={() => this.fakeLogin()}
                            />
                        )}
                        <AppText2
                            color={getThemeColor("textColor", theme)}
                            style={{marginTop: 15}}
                            type={"body"}
                            text={lang[LL].login.dontHaveAccount + " " + lang[LL].login.register}
                            highlight
                            highlightWords={[lang[LL].login.register]}
                            highlightStyle={{color: getThemeColor("navIconsColor", theme)}}
                            onPress={() => this.setState({view: 2})}
                        />
                    </View>
                </View>
            );
        } else {
            return (
                <View>
                    {!keyboardOpen && (
                        <Header2
                            onLeft={() => this.setState({view: 1})}
                            leftIcon
                            leftsource={NewImages.icons.left}
                            title={lang[this.props.lang].login.register}
                        />
                    )}
                    <View
                        style={{
                            height: getScreenHeight(
                                keyboardOpen ? 18 : isLargeScreen ? 40 : 35,
                                true,
                            ),
                            alignItems: "center",
                            marginTop: styleConstants.primaryGap,
                        }}>
                        {!keyboardOpen && isLargeScreen && (
                            <AppText2
                                type={"h1"}
                                text={lang[this.props.lang].login.chooseempire}
                                color={getThemeColor("primary", theme)}
                            />
                        )}
                        <View
                            style={{
                                marginTop: styleConstants.primaryGap,
                                alignItems: "center",
                            }}>
                            <View
                                style={{
                                    flexDirection: "row",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    alignSelf: "center",
                                    width: screenWidth(75),
                                }}>
                                <TouchableOpacity
                                    onPress={() => this.changeEmpireState(-1)}
                                    hitSlop={globalStyles.hitSlop}>
                                    <Image
                                        source={NewImages.icons.left}
                                        style={{width: 47, height: 47}}
                                    />
                                </TouchableOpacity>

                                <Image
                                    source={NewImages.empires[empire]}
                                    style={{
                                        width: isLargeScreen ? 100 : 80,
                                        height: isLargeScreen ? 100 : 80,
                                    }}
                                />
                                <TouchableOpacity
                                    onPress={() => this.changeEmpireState(1)}
                                    hitSlop={globalStyles.hitSlop}>
                                    <Image
                                        source={NewImages.icons.right}
                                        style={{width: 47, height: 47}}
                                    />
                                </TouchableOpacity>
                            </View>
                            <AppText2
                                type={"h2"}
                                text={this.getEmpireName()}
                                style={{marginTop: styleConstants.sizeM}}
                                color={getThemeColor("primary", theme)}
                            />
                            {!keyboardOpen && (
                                <View style={{width: screenWidth(50)}}>{this.getEmpireBars()}</View>
                            )}
                        </View>
                    </View>
                    <View style={{height: getScreenHeight(45, true), alignItems: "center"}}>
                        <AEAInput2
                            invalid={nameInvalid}
                            containerStyle={{marginBottom: styleConstants.sizeL}}
                            placeholder={lang[LL].login.log3}
                            label={lang[LL].profileScreen.username + "*"}
                            onChangeText={val => this.setState({name: val})}
                            maxLength={12}
                        />
                        <AEAInput2
                            invalid={emailInvalid}
                            containerStyle={{marginBottom: styleConstants.sizeL}}
                            placeholder={lang[LL].login.log4}
                            label={lang[LL].profileScreen.email + "*"}
                            onChangeText={val => this.setState({email: val})}
                        />
                        <AEAInput2
                            rightIcon={
                                <TouchableOpacity
                                    onPress={() => this.setState({secure: !this.state.secure})}>
                                    <Image
                                        style={globalStyles.normalIcon}
                                        source={NewImages.icons.eye}
                                    />
                                </TouchableOpacity>
                            }
                            secureTextEntry={this.state.secure}
                            invalid={passwordInvalid}
                            containerStyle={{marginBottom: styleConstants.sizeL}}
                            placeholder={lang[LL].login.log5}
                            label={lang[LL].common.password + "*"}
                            onChangeText={val => this.setState({password: val})}
                        />

                        <BGButton2
                            text={lang[LL].login.register}
                            onPress={() => this.validatemail()}
                        />
                    </View>
                </View>
            );
        }
    }

    render() {
        const {loaded, promptVisible} = this.state;

        if (loaded === false) {
            return <ActivityIndicator size="large" />;
        }

        return (
            <ScreenContainer>
                {this.renderView()}

                <Prompt2
                    onPress={email => this.resetPass(email)}
                    placeholder={lang[this.props.lang].login.typeEmail + " .."}
                    buttonText={lang[this.props.lang].login.resetPass}
                    maxLength={120}
                    visible={promptVisible}
                    onClose={() => this.setState({promptVisible: false})}
                />
                {this.state.pressed && <AEALoader isVisible={this.state.pressed} modal />}
            </ScreenContainer>
        );
    }
}

function mapStateToProps(state) {
    return {
        lang: state.authReducer.lang,
        serversInfo: state.authReducer.serversInfo,
        theme: state.uiReducer.theme,
        keyboardOpen: state.uiReducer.keyboardOpen,
    };
}

export default connect(mapStateToProps, mapDispatchToProps)(Login);
