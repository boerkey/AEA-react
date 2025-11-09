import React from "react";
import {FlatList, Image, TouchableOpacity, View} from "react-native";

import {useDispatch, useSelector} from "react-redux";

import {AppText2} from "../../../Components";

import {commonActions} from "../../../Redux/Actions";
import {lang, NewImages} from "../../../Assets";
import {globalStyles, styleConstants} from "../../../Helpers";
import {getThemeColor, renderNumbers} from "../../../Helpers/globalFunctions";

const VillageItems = () => {
    const gameValues = useSelector(state => state.commonReducer.gameValues);
    const user = useSelector(state => state.authReducer.user);
    return (
        <FlatList
            contentContainerStyle={{padding: styleConstants.primaryGap}}
            data={gameValues.game_items}
            renderItem={({item}) => <InventoryItem item={item} LL={user.lang} />}
            ListFooterComponent={
                <View style={{alignSelf: "flex-end", marginTop: 5}}>
                    <AppText2
                        text={lang[user.lang].home.pressToStartItemProduction}
                        type={"textContent3"}
                    />
                </View>
            }
        />
    );
};

export default VillageItems;

const InventoryItem = ({item, LL}) => {
    const dispatch = useDispatch();
    const theme = useSelector(state => state.uiReducer.theme);
    const {id, items: cityItems} = useSelector(state => state.authReducer.city);

    const itemExists = cityItems.find(cityItem => cityItem.item_id === item.id);
    const isProductionActive = itemExists?.production_active;

    function getReqIcon(req_production_material) {
        switch (req_production_material) {
            case 1:
                return NewImages.icons.food;
            case 2:
                return NewImages.icons.wood;
            case 3:
                return NewImages.icons.stone;
            case 4:
                return NewImages.icons.iron;
            case 5:
                return NewImages.icons.gold;
            case 6:
                return NewImages.icons.epigraph;
            case 7:
                return NewImages.icons.coin;
            case 8:
                return NewImages.icons.emerald;
        }
    }

    return (
        <TouchableOpacity
            key={item.id}
            onPress={() => dispatch(commonActions.switchItemProduction(id, item.id))}
            style={[
                globalStyles.flexRowSpaceBetween,
                {
                    marginBottom: 2,
                    borderBottomWidth: 1,
                    borderColor: getThemeColor(isProductionActive ? "primary" : "textColor", theme),
                    paddingVertical: 6,
                },
            ]}>
            <View style={globalStyles.flexRowSpaceBetween}>
                <View
                    style={[
                        globalStyles.flexRow,
                        {
                            width: "65%",
                        },
                    ]}>
                    <AppText2
                        text={`${item[`${LL}_name`]} (${
                            renderNumbers(itemExists?.amount, true, 1) || 0
                        })`}
                        color={getThemeColor(isProductionActive ? "primary" : "textColor", theme)}
                        type={isProductionActive ? "subTitle" : "textContent2"}
                    />
                </View>
                <View style={globalStyles.flexRow}>
                    <AppText2
                        text={`${item.production_time} ${lang[LL].home.min}`}
                        type={"textContent3"}
                    />
                    <Image
                        source={NewImages.icons.time}
                        style={[globalStyles.smallIcon, {marginLeft: 5}]}
                    />
                    <AppText2
                        text={`${item.production_cost.toFixed(1)}`}
                        type={"textContent3"}
                        style={{marginLeft: 5}}
                    />
                    <Image
                        source={getReqIcon(item.req_production_material)}
                        style={[globalStyles.tinyIcon, {marginLeft: 3}]}
                    />
                </View>
            </View>
        </TouchableOpacity>
    );
};
