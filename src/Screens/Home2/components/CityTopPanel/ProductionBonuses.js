import React from "react";

import {useSelector} from "react-redux";

import {BackgroundView, AppText2, Divider} from "../../../../Components";
import {styleConstants} from "../../../../Helpers";
import {getThemeColor} from "../../../../Helpers/globalFunctions";

const ProductionBonuses = ({production_bonuses}) => {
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
            {Object.keys(production_bonuses.production_details).map((key, i) => {
                const val = production_bonuses.production_details[key];
                if (val === 0) {
                    return;
                }
                return (
                    <AppText2
                        key={i}
                        text={`${key}: ${val}%`}
                        type={"body"}
                        color={getThemeColor("secondary", theme)}
                        style={{marginTop: 2}}
                    />
                );
            })}
            <Divider marginVertical={4} />
            <AppText2
                text={`Total: ${(production_bonuses.production_bonus * 100).toFixed(2)}%`}
                type={"body"}
                color={getThemeColor("secondary", theme)}
            />
        </BackgroundView>
    );
};

export default ProductionBonuses;
