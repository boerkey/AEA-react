import React, {useState} from "react";
import {View} from "react-native";

import {useSelector} from "react-redux";

import {globalStyles, styleConstants} from "../../Helpers";
import {AppText2} from "../../Components";
import {lang} from "../../Assets";
import {getThemeColor} from "../../Helpers/globalFunctions";
import ClanPage from "./ClanPage";
import Members from "./Members";
import ClanLocation from "./ClanLocation";
import ClansList from "./ClansList";

const MyClan = ({clanInfo, getClans, clans, memberActions}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);
    const [view, setView] = useState(1);

    function renderViews() {
        switch (view) {
            case 1:
                return (
                    <ClanPage
                        getClans={getClans}
                        clanDetails={clanInfo.clan_details}
                        membersAmount={clanInfo.clan_members.length}
                    />
                );
            case 2:
                return (
                    <Members
                        clanDetails={clanInfo.clan_details}
                        clanMembers={clanInfo.clan_members}
                        applications={clanInfo.applications}
                        getClans={getClans}
                        memberActions={memberActions}
                    />
                );
            case 3:
                return <ClanLocation clanDetails={clanInfo.clan_details} getClans={getClans} />;
        }
        return <ClansList clans={clans} />;
    }

    return (
        <View style={{padding: 5}}>
            <View style={globalStyles.flexRowSpaceBetween}>
                <AppText2
                    text={lang[user.lang].clanPage.header}
                    type={"subTitle"}
                    color={getThemeColor(view === 1 ? "primary" : "white", theme)}
                    onPress={() => setView(1)}
                />
                <AppText2
                    text={lang[user.lang].clanPage.clanMembers}
                    type={"subTitle"}
                    color={getThemeColor(view === 2 ? "primary" : "white", theme)}
                    onPress={() => setView(2)}
                />
                <AppText2
                    text={lang[user.lang].clanPage.clansLocation}
                    type={"subTitle"}
                    color={getThemeColor(view === 3 ? "primary" : "white", theme)}
                    onPress={() => setView(3)}
                />
                <AppText2
                    text={lang[user.lang].clanPage.clanList}
                    type={"subTitle"}
                    color={getThemeColor(view === 4 ? "primary" : "white", theme)}
                    onPress={() => setView(4)}
                />
            </View>
            <View style={{marginTop: styleConstants.primaryGap}}>{renderViews()}</View>
        </View>
    );
};

export default MyClan;
