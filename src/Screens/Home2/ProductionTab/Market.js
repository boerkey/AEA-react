import React, {useState} from "react";
import {View} from "react-native";

import {useSelector} from "react-redux";

import {AppText2} from "../../../Components";
import {lang} from "../../../Assets";
import {getThemeColor} from "../../../Helpers/globalFunctions";
import {globalStyles, styleConstants} from "../../../Helpers";
import MarketTrade from "./MarketTrade";
import MarketEmeraldTrade from "./MarketEmeraldTrade";
import MarketSaleList from "./MarketSaleList";

const Market = () => {
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);
    const [view, setView] = useState("trade");

    function renderViews() {
        switch (view) {
            case "trade":
                return <MarketTrade />;
            case "emeraldTrade":
                return <MarketEmeraldTrade />;
            case "market":
                return <MarketSaleList />;
        }
    }

    return (
        <View
            style={{
                paddingHorizontal: styleConstants.sizeL,
                paddingVertical: styleConstants.sizeM,
            }}>
            <View style={globalStyles.flexRowSpaceBetween}>
                <AppText2
                    onPress={() => setView("trade")}
                    text={lang[user.lang].home.trade}
                    color={getThemeColor(view === "trade" ? "primary" : "lineColor", theme)}
                />
                <AppText2
                    onPress={() => setView("emeraldTrade")}
                    text={lang[user.lang].home.emeraldTrade}
                    color={getThemeColor(view === "emeraldTrade" ? "primary" : "lineColor", theme)}
                />
                <AppText2
                    onPress={() => setView("market")}
                    text={lang[user.lang].home.market}
                    color={getThemeColor(view === "market" ? "primary" : "lineColor", theme)}
                />
            </View>
            {renderViews()}
        </View>
    );
};

export default Market;
