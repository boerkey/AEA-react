import React from "react";
import {ImageBackground} from "react-native";

import {useSelector} from "react-redux";
import BackgroundView from "../BackgroundView";
import AppText2 from "../AppText2";
import {getThemeColor} from "../../Helpers/globalFunctions";
import {styleConstants} from "../../Helpers";

const LeagueDetails = () => {
    const user = useSelector(state => state.authReducer.user);
    const theme = useSelector(state => state.uiReducer.theme);

    return (
        <BackgroundView
            imageStyle={{
                borderRadius: styleConstants.borderRadiusLarge,
            }}
            style={{
                paddingVertical: styleConstants.sizeM,
                paddingHorizontal: styleConstants.primaryGap,
            }}>
            {user.league_text?.map((text, i) => (
                <AppText2
                    text={text}
                    key={i}
                    type={"body"}
                    style={{marginTop: i > 0 ? 5 : 0}}
                    color={getThemeColor("secondary", theme)}
                />
            ))}
        </BackgroundView>
    );
};

export default LeagueDetails;
