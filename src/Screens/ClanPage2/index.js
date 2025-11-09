import React, {useEffect, useState} from "react";
import {View} from "react-native";

import {useDispatch, useSelector} from "react-redux";

import {AEALoader, Header2, Prompt2, ScreenContainer} from "../../Components";
import {lang} from "../../Assets";
import {aeaAxios, getScreenHeight, styleConstants} from "../../Helpers";
import ClansList from "./ClansList";
import BGButton2 from "../../Components/BGButton2";
import {showToast} from "../../Helpers/globalFunctions";
import MyClan from "./MyClan";
import {authActions} from "../../Redux/Actions";

const ClanPage2 = () => {
    const dispatch = useDispatch();
    const user = useSelector(state => state.authReducer.user);
    const [loading, setLoading] = useState(true);
    const [showCreateClanPrompt, setShowCreateClanPrompt] = useState(false);

    const [clans, setClans] = useState([]);
    const [clanInfo, setClanInfo] = useState(null);
    const [memberActions, setMemberActions] = useState([]);

    useEffect(() => {
        getClans();
    }, []);

    function getClans() {
        aeaAxios
            .get("get_clans", {
                params: {
                    token: user.login_token,
                    user_id: user.id,
                },
            })
            .then(res => {
                const data = res.data;
                if (data.clan_details) {
                    if (!clanInfo && data.clan_details?.notice) {
                        showToast(data.clan_details?.notice);
                    }
                    setClans(data.clans);
                    setClanInfo(data);
                    setMemberActions(data.members_actions);
                    /*
                    this.setState({
                        clans: data.clans,
                        clanDetails: data.clan_details,
                        clanMembers: data.clan_members,
                        clanMembersDetails: data.clan_members_details,
                        applications: data.applications,
                        clanMembersLastActivity: data.last_activities,
                        ownDetails: data.own_details,
                        membersActions: data.members_actions,
                        castleNames,
                    });

                     */
                } else {
                    setClans(data.clans);
                    setClanInfo(null);
                }
            })
            .finally(() => setLoading(false));
    }

    function createClan(clanName) {
        if (clanName?.length > 0) {
            setLoading(true);
            aeaAxios
                .post("create_clan", {
                    token: user.login_token,
                    user_id: user.id,
                    clan_name: clanName,
                })
                .then(res => {
                    const data = res.data;
                    if (data.message) {
                        showToast(data.message);
                    } else {
                        getClans();
                        dispatch(authActions.refresh());
                        showToast(data.result);
                    }
                })
                .finally(() => setTimeout(() => setLoading(false), 500));
        }
    }

    return (
        <ScreenContainer>
            <Header2 title={lang[user.lang].clanPage.header} />
            <View style={{padding: styleConstants.primaryGap}}>
                {loading ? (
                    <AEALoader style={{marginTop: getScreenHeight(35)}} />
                ) : clanInfo ? (
                    <MyClan
                        getClans={getClans}
                        clanInfo={clanInfo}
                        clans={clans}
                        memberActions={memberActions}
                    />
                ) : (
                    <View style={{alignItems: "center"}}>
                        <ClansList clans={clans} />
                        <BGButton2
                            text={lang[user.lang].clanPage.createAClan}
                            type={"primary"}
                            style={{marginTop: styleConstants.primaryGap}}
                            onPress={() => setShowCreateClanPrompt(true)}
                        />
                        <Prompt2
                            visible={showCreateClanPrompt}
                            onClose={() => setShowCreateClanPrompt(false)}
                            title={lang[user.lang].clanPage.createAClan}
                            buttonText={lang[user.lang].common.create}
                            onPress={createClan}
                        />
                    </View>
                )}
            </View>
        </ScreenContainer>
    );
};

export default ClanPage2;
