import React from "react";
import {FlatList, View} from "react-native";

import {useSelector} from "react-redux";

import {BuildingAndResearchItem} from "./VillageResearches";
import {styleConstants} from "../../../Helpers";

const VillageBuildings = () => {
    const user = useSelector(state => state.authReducer.user);
    const cityDetails = useSelector(state => state.authReducer.cityDetails);
    return (
        <View style={{paddingHorizontal: styleConstants.sizeL}}>
            <FlatList
                numColumns={2}
                data={cityDetails.buildings.sort((a, b) => (a.type > b.type ? 1 : -1))}
                renderItem={({item}) => (
                    <BuildingAndResearchItem item={item} LL={user.lang} type={"buildings"} />
                )}
            />
        </View>
    );
};

export default VillageBuildings;
