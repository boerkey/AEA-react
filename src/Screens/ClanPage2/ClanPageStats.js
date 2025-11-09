import React, {useState} from "react";
import {Image, View} from "react-native";

import {useDispatch, useSelector} from "react-redux";

import {AppText2, BGButton2, ResourceDonateModal} from "../../Components";
import {aeaAxios, globalStyles, styleConstants} from "../../Helpers";
import {lang, NewImages} from "../../Assets";
import {renderNumber, renderNumbers, showToast} from "../../Helpers/globalFunctions";
import {sendMessageToClan} from "./logic";
import {authActions} from "../../Redux/Actions";

const ClanPageStats = ({clanDetails, getClans}) => {
    const dispatch = useDispatch();
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);

    const [showResourceDonate, setShowResourceDonate] = useState(false);

    function donateResource(type, cityId, amount) {
        aeaAxios
            .post("donate_coin_to_clan", {
                token: user.login_token,
                user_id: user.id,
                clan_id: user.clan_id,
                city_id: cityId,
                type,
                amount,
            })
            .then(res => {
                if (res.data.message) {
                    showToast(res.data.message);
                } else {
                    showToast(res.data.result);
                    dispatch(authActions.refresh());
                    let donatedMes = lang[user.lang].clanPage.donatedMessage;
                    let typeName = "";
                    switch (type) {
                        case 6:
                            typeName = user.lang === "tr" ? "bilgi" : "knowledge";
                            break;
                        case 9:
                            typeName = user.lang === "tr" ? "sikke" : "coin";
                            break;
                        case 10:
                            typeName = user.lang === "tr" ? "zümrüt" : "emerald";
                            break;
                    }
                    donatedMes = donatedMes.replace("{name}", user.name);
                    donatedMes = donatedMes.replace("{amount}", amount);
                    donatedMes = donatedMes.replace("{type}", typeName);
                    sendMessageToClan(user, donatedMes);
                    getClans();
                }
            });
    }

    return (
        <View style={{marginTop: styleConstants.primaryGap}}>
            <AppText2 text={`${lang[user.lang].clanPage.clanOwner}: ${clanDetails.owner_name}`} />
            <AppText2
                text={`${lang[user.lang].clanPage.clanHelpers}: ${clanDetails.helpers}`}
                style={{marginTop: styleConstants.sizeS}}
            />
            <View style={[globalStyles.flexRow, {marginTop: styleConstants.sizeS}]}>
                <Image
                    source={NewImages.icons.crown}
                    style={globalStyles.smallIcon}
                    resizeMode={"contain"}
                />
                <AppText2
                    text={`${lang[user.lang].clanPage.clansTotalPower}: ${renderNumber(
                        clanDetails.total_rank,
                    )}`}
                    style={{marginLeft: styleConstants.sizeS}}
                />
            </View>
            <View style={[globalStyles.flexRow, {marginTop: styleConstants.sizeS}]}>
                <Image
                    source={NewImages.icons.sword}
                    style={globalStyles.smallIcon}
                    resizeMode={"contain"}
                />
                <AppText2
                    text={`${lang[user.lang].clanPage.clansUnitPower}: ${renderNumber(
                        clanDetails.army_rank,
                    )}`}
                    style={{marginLeft: styleConstants.sizeS}}
                />
            </View>
            <View style={[globalStyles.flexRow, {marginTop: styleConstants.sizeS}]}>
                <Image
                    source={NewImages.icons.productionPage}
                    style={globalStyles.smallIcon}
                    resizeMode={"contain"}
                />
                <AppText2
                    text={`${lang[user.lang].clanPage.clansEconomicPower}: ${renderNumber(
                        clanDetails.eco_rank,
                    )}`}
                    style={{marginLeft: styleConstants.sizeS}}
                />
            </View>
            <View style={[globalStyles.flexRow, {marginTop: styleConstants.sizeS}]}>
                <Image
                    source={NewImages.icons.science}
                    style={globalStyles.smallIcon}
                    resizeMode={"contain"}
                />
                <AppText2
                    text={`${lang[user.lang].clanPage.clansResearchPower}: ${renderNumber(
                        clanDetails.res_rank,
                    )}`}
                    style={{marginLeft: styleConstants.sizeS}}
                />
            </View>
            <View style={[globalStyles.flexRow, {marginTop: styleConstants.sizeS}]}>
                <Image
                    source={NewImages.icons.coin}
                    style={globalStyles.smallIcon}
                    resizeMode={"contain"}
                />
                <AppText2
                    text={`${lang[user.lang].clanPage.clansBank}: ${renderNumber(
                        clanDetails.coin,
                    )}`}
                    style={{marginLeft: styleConstants.sizeS}}
                />
            </View>
            {/*<View style={[globalStyles.flexRow, {marginTop: styleConstants.sizeS}]}>
                <Image
                    source={NewImages.icons.coin}
                    style={globalStyles.smallIcon}
                    resizeMode={"contain"}
                />
                <AppText2
                    text={`${lang[user.lang].clanPage.clanSalaries}: ${renderNumber(
                        clanDetails.salary,
                    )}`}
                    style={{marginLeft: styleConstants.sizeS}}
                />
            </View>*/}
            <View style={[globalStyles.flexRow, {marginTop: styleConstants.sizeS}]}>
                <Image
                    source={NewImages.icons.emerald}
                    style={globalStyles.smallIcon}
                    resizeMode={"contain"}
                />
                <AppText2
                    text={`${lang[user.lang].clanPage.clanEmerald}: ${renderNumber(
                        clanDetails.emerald,
                    )}`}
                    style={{marginLeft: styleConstants.sizeS}}
                />
            </View>
            <View style={[globalStyles.flexRow, {marginTop: styleConstants.sizeS}]}>
                <Image
                    source={NewImages.icons.science}
                    style={globalStyles.smallIcon}
                    resizeMode={"contain"}
                />
                <AppText2
                    text={`${lang[user.lang].clanPage.clanKnowledge}: ${renderNumber(
                        clanDetails.knowledge,
                    )}`}
                    style={{marginLeft: styleConstants.sizeS}}
                />
            </View>
            <View style={[globalStyles.flexRow, {marginTop: styleConstants.sizeS}]}>
                <Image
                    source={NewImages.mapIcons.castle}
                    style={globalStyles.smallIcon}
                    resizeMode={"contain"}
                />
                <AppText2
                    text={`${lang[user.lang].clanPage.castleAmount}: ${clanDetails.castles.length}`}
                    style={{marginLeft: styleConstants.sizeS}}
                />
            </View>
            <BGButton2
                onPress={() => setShowResourceDonate(true)}
                text={lang[user.lang].clanPage.donateResource}
                type={"rectangle"}
                style={{alignSelf: "center", marginVertical: styleConstants.primaryGap}}
            />
            <ResourceDonateModal
                isVisible={showResourceDonate}
                onClose={() => setShowResourceDonate(false)}
                onDonate={({selectedResource, cityId, amount}) =>
                    donateResource(selectedResource, cityId, amount)
                }
            />
        </View>
    );
};

export default ClanPageStats;
