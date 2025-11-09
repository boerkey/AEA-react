import React from "react";

import {useSelector} from "react-redux";

import {BackgroundView, AppText2, Divider} from "../../../../Components";
import {styleConstants} from "../../../../Helpers";
import {getThemeColor} from "../../../../Helpers/globalFunctions";
import {lang} from "../../../../Assets";

const AttackDefenceBonuses = () => {
    const theme = useSelector(state => state.uiReducer.theme);
    const city = useSelector(state => state.authReducer.city);
    const user = useSelector(state => state.authReducer.user);

    const attackBonuses = JSON.parse(city.attack_bonuses);
    const defenceBonuses = JSON.parse(city.defence_bonuses);
    return (
        <BackgroundView
            imageStyle={{
                borderRadius: styleConstants.borderRadiusLarge,
            }}
            style={{
                paddingVertical: styleConstants.sizeM,
                paddingHorizontal: styleConstants.primaryGap,
            }}>
            <AppText2
                text={lang[user.lang].home.attackBonuses}
                color={getThemeColor("secondary", theme)}
                type={"subTitle"}
                style={{marginBottom: styleConstants.sizeM}}
            />
            {Object.keys(attackBonuses.bonus_details).map((key, i) => {
                const val = attackBonuses.bonus_details[key];
                if (val === 0) {
                    return;
                }
                return (
                    <AppText2
                        key={i}
                        text={`${key}: ${val.toFixed(2)}%`}
                        color={getThemeColor("contrastColor", theme)}
                        style={{marginTop: 2}}
                    />
                );
            })}
            <AppText2
                text={`Total: ${attackBonuses.total_bonus.toFixed(2)}%`}
                color={getThemeColor("contrastColor", theme)}
                style={{marginTop: 2}}
            />
            <Divider marginVertical={styleConstants.sizeM} />
            <AppText2
                text={lang[user.lang].home.defenceBonuses}
                color={getThemeColor("secondary", theme)}
                type={"subTitle"}
                style={{marginBottom: styleConstants.sizeM}}
            />
            {Object.keys(defenceBonuses.bonus_details).map((key, i) => {
                const val = defenceBonuses.bonus_details[key];
                if (val === 0) {
                    return;
                }
                return (
                    <AppText2
                        key={i}
                        text={`${key}: ${val.toFixed(2)}%`}
                        type={"body"}
                        color={getThemeColor("contrastColor", theme)}
                        style={{marginTop: 2}}
                    />
                );
            })}
            <AppText2
                text={`Total: ${defenceBonuses.total_bonus.toFixed(2)}%`}
                color={getThemeColor("contrastColor", theme)}
                style={{marginTop: 2}}
            />
        </BackgroundView>
    );
};

export default AttackDefenceBonuses;
