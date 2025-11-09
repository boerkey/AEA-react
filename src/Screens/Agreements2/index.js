import React, {useEffect, useState} from "react";
import {FlatList, ScrollView, View} from "react-native";

import {useDispatch, useSelector} from "react-redux";

import {AppText2, Header2, ScreenContainer} from "../../Components";
import {lang} from "../../Assets";
import {aeaAxios, globalStyles, styleConstants} from "../../Helpers";
import {getThemeColor, showToast} from "../../Helpers/globalFunctions";
import {getBoostsList} from "./logic";
import {authActions} from "../../Redux/Actions";

const Agreements2 = () => {
    const dispatch = useDispatch();
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);

    const [view, setView] = useState("boosts");
    const [agreements, setAgreements] = useState([]);

    useEffect(() => {
        getAgreements();
    }, []);

    function getAgreements() {
        aeaAxios
            .get("get_agreements", {
                params: {
                    user_id: user.id,
                },
            })
            .then(res => {
                setAgreements(res.data);
            });
    }

    function cancelAgreement(id) {
        aeaAxios
            .post("cancel_agreement", {
                agreement_id: id,
                user_id: user.id,
            })
            .then(res => {
                showToast(res.data.result);
                getAgreements();
            });
    }

    function changePremiumStatus(premiumName) {
        aeaAxios
            .post("change_premium_status", {
                token: user.login_token,
                user_id: user.id,
                premium_name: premiumName,
            })
            .then(res => {
                dispatch(authActions.refresh());
            })
            .catch(e => console.log(e));
    }

    return (
        <ScreenContainer>
            <Header2 title={lang[user.lang].GA.header} />
            <View
                style={{
                    paddingVertical: styleConstants.sizeL,
                    paddingHorizontal: styleConstants.primaryGap,
                }}>
                <View
                    style={[
                        globalStyles.flexRowSpaceBetween,
                        {
                            paddingHorizontal: styleConstants.sizeL * 2,
                            marginBottom: styleConstants.sizeML,
                        },
                    ]}>
                    <AppText2
                        onPress={() => setView("boosts")}
                        text={lang[user.lang].GA.boosts}
                        type={"subTitle"}
                        color={getThemeColor(view === "boosts" ? "primary" : "white", theme)}
                    />
                    <AppText2
                        onPress={() => setView("agreements")}
                        text={lang[user.lang].GA.agreements}
                        type={"subTitle"}
                        color={getThemeColor(view === "agreements" ? "primary" : "white", theme)}
                    />
                </View>
                <View style={{marginBottom: 25}}>
                    {view === "boosts" ? (
                        <ScrollView showsVerticalScrollIndicator={false} style={{marginBottom: 25}}>
                            {getBoostsList(user.settings, theme, user.lang, changePremiumStatus)}
                        </ScrollView>
                    ) : (
                        <FlatList
                            data={agreements}
                            renderItem={({item, index}) => (
                                <AgreementItem
                                    item={item}
                                    index={index}
                                    LL={user.lang}
                                    onCancel={() => cancelAgreement(item.info.id)}
                                />
                            )}
                        />
                    )}
                </View>
            </View>
        </ScreenContainer>
    );
};

export default Agreements2;

const AgreementItem = ({item, index, LL, onCancel}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const name = item.info[LL + "_name"] ?? item.info.en_name;
    return (
        <View
            style={{
                width: "100%",
                height: 64,
                borderRadius: styleConstants.borderRadiusSmall,
                borderColor: getThemeColor("primary", theme),
                borderWidth: 1,
                marginBottom: styleConstants.sizeM,
                backgroundColor: getThemeColor("mainBackground", theme),
                padding: styleConstants.sizeM,
            }}>
            <AppText2
                text={`${index + 1}) ${name} - ${item.side_name}`}
                color={getThemeColor("textInputColor", theme)}
            />
            <View style={[globalStyles.flexRowSpaceBetween, {marginTop: styleConstants.sizeM}]}>
                <AppText2 text={`${lang[LL].GA.madeDate}: ${item.ago}`} />
                <AppText2
                    onPress={onCancel}
                    text={lang[LL].home.cancel}
                    color={getThemeColor("errorMessageColor", theme)}
                />
            </View>
        </View>
    );
};
