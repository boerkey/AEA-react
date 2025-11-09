import React, {useEffect, useState} from "react";
import {ScrollView, View} from "react-native";

import {useSelector} from "react-redux";

import {aeaAxios, globalStyles, styleConstants} from "../../../Helpers";
import {AEALoader, AppText2} from "../../../Components";
import {lang} from "../../../Assets";
import {getThemeColor} from "../../../Helpers/globalFunctions";
import {consumptionColumn, productionLeftColumn, productionRightColumn} from "./logic";

const Management = () => {
    const theme = useSelector(state => state.uiReducer.theme);
    const city = useSelector(state => state.authReducer.city);
    const cityDetails = useSelector(state => state.authReducer.cityDetails);
    const user = useSelector(state => state.authReducer.user);

    const [view, setView] = useState("production");
    const [consumption, setConsumption] = useState({});
    const production = JSON.parse(city.production);

    useEffect(() => {
        getConsumption();
    }, []);

    function getConsumption() {
        aeaAxios
            .post("get_consumption", {
                city_id: city.id,
                user_id: user.id,
            })
            .then(res => {
                setConsumption(res.data);
            });
    }

    function renderProduction() {
        return (
            <View>
                <AppText2
                    text={`${lang[user.lang].home.maxHousing}: ${
                        cityDetails.city_details.max_housing
                    }`}
                    color={getThemeColor("textColor", theme)}
                    style={{marginBottom: 8}}
                />
                <AppText2
                    text={`${lang[user.lang].home.maxStorage}: ${
                        cityDetails.city_details.max_storage
                    }`}
                    color={getThemeColor("textColor", theme)}
                    style={{marginBottom: 8}}
                />
                <AppText2
                    text={`${lang[user.lang].home.birthSpeed}: +1 (${
                        cityDetails.city_details.birth_speed
                    }%/h)`}
                    color={getThemeColor("textColor", theme)}
                    style={{marginBottom: 8}}
                />
                <AppText2
                    text={`${lang[user.lang].home.animalBirthSpeed}: +${Math.floor(
                        cityDetails.city_details.animal_birth_amount,
                    )} (${cityDetails.city_details.animal_birth_speed}%/h)`}
                    color={getThemeColor("textColor", theme)}
                    style={{marginBottom: 8}}
                />
                {cityDetails.newbie_boost && (
                    <AppText2
                        text={lang[user.lang].home.newbieBoostEnabled}
                        color={getThemeColor("textColor", theme)}
                        style={{marginBottom: 8}}
                    />
                )}
                {production.embargo_penalty && (
                    <AppText2
                        text={
                            lang[user.lang].war.embargoProductionPenalty +
                            ": -%" +
                            production.embargo_penalty
                        }
                        color={getThemeColor("textColor", theme)}
                        style={{marginBottom: 8}}
                    />
                )}
                <View style={{marginTop: styleConstants.sizeM}}>
                    <View style={globalStyles.flexRowSpaceBetween}>
                        {productionLeftColumn(production, user.lang, theme)}
                        {productionRightColumn(production, user.lang, theme)}
                    </View>
                </View>
            </View>
        );
    }

    function renderConsumption() {
        return (
            <View style={{marginTop: styleConstants.sizeM}}>
                <ScrollView horizontal style={globalStyles.flexRowOnly}>
                    {consumptionColumn(consumption, user.lang, theme, "left", city.name)}
                    {consumptionColumn(consumption, user.lang, theme, "right", city.name)}
                </ScrollView>
            </View>
        );
    }

    return (
        <View
            style={{
                paddingHorizontal: styleConstants.sizeL,
                paddingVertical: styleConstants.sizeM,
            }}>
            <View style={globalStyles.flexRowSpaceBetween}>
                <AppText2
                    onPress={() => setView("production")}
                    text={lang[user.lang].home.productionsummary}
                    color={view === "production" && getThemeColor("primary", theme)}
                />
                <AppText2
                    onPress={() => setView("consumption")}
                    text={lang[user.lang].home.consumptionSummary}
                    color={view === "consumption" && getThemeColor("primary", theme)}
                />
            </View>
            {Object.keys(consumption).length > 0 && Object.keys(production).length > 0 ? (
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    style={{marginVertical: styleConstants.sizeM}}>
                    {view === "production" ? renderProduction() : renderConsumption()}
                </ScrollView>
            ) : (
                <AEALoader style={{marginTop: "50%"}} size={50} />
            )}
        </View>
    );
};

export default Management;
