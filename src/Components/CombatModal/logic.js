import {enums, globalFunctions} from "../../Helpers";
import {calculateDistance2} from "../../Helpers/globalFunctions";
import {lang, NewImages} from "../../Assets";

export function getCityList(user) {
    let cityList = [];
    user.cities.map(city => {
        cityList.push({
            name: city.name + ` (${city.cor_x}x ${city.cor_y}y ${city.cor_z}z)`,
        });
    });
    return cityList;
}

export function getTargetLocationDetails(coordinates, currentMap, cities, selectedSpot) {
    let possibleDetails = [],
        spot = selectedSpot;
    if (coordinates) {
        spot = currentMap.find(each => each.cor_z === coordinates.cor_z);
    }

    if (spot) {
        if (spot.spot_type === 0) {
            switch (spot.type) {
                case 0:
                    {
                        possibleDetails = [
                            {
                                goal: enums.COMBAT_GOALS.SETTLING_VILLAGE,
                                population: ["prophet"],
                            },
                        ];
                    }
                    break;
                case 1:
                    {
                        let populationNames = "";
                        let units = false;
                        let goal = enums.COMBAT_GOALS.RESOURCE_GATHERING;
                        switch (spot.type_id) {
                            case 1:
                                populationNames = ["hunter"];
                                break;
                            case 2:
                                populationNames = ["woodcutter"];
                                break;
                            case 3:
                                populationNames = ["stone_miner"];
                                break;
                            case 4:
                                populationNames = ["iron_miner"];
                                break;
                            case 5:
                                populationNames = ["gold_miner"];
                                break;
                            case 10:
                            case 11:
                                units = true;
                                goal = enums.COMBAT_GOALS.PLUNDERING;
                                break;
                        }
                        possibleDetails = [
                            {
                                goal,
                                units,
                                population: populationNames,
                            },
                        ];
                    }
                    break;
                case 2:
                    {
                        // If it is MY CITY
                        if (cities.find(city => city.id === spot.type_id)) {
                            possibleDetails = [
                                {
                                    goal: enums.COMBAT_GOALS.UNIT_DEPLOYMENT,
                                    units: true,
                                },
                                {
                                    goal: enums.COMBAT_GOALS.RESOURCE_TRANSPORTATION,
                                    population: ["caravan"],
                                },
                                {
                                    goal: enums.COMBAT_GOALS.POPULATION_DEPLOYMENT,
                                    population: ["worker", "horse", "cow"],
                                },
                            ];
                        } else {
                            possibleDetails = [
                                {
                                    goal: enums.COMBAT_GOALS.SPYING,
                                    population: ["spy"],
                                },
                                {
                                    goal: enums.COMBAT_GOALS.PLUNDERING,
                                    units: true,
                                },
                                {
                                    goal: enums.COMBAT_GOALS.CONSTANT_WAR,
                                    units: true,
                                    warType: enums.CONSTANT_WAR_TYPES.CITY_WAR,
                                },
                                {
                                    goal: enums.COMBAT_GOALS.RESOURCE_TRANSPORTATION,
                                    population: ["caravan"],
                                },
                                {
                                    goal: enums.COMBAT_GOALS.UNIT_DEPLOYMENT,
                                    units: true,
                                },
                            ];
                        }
                    }
                    break;
            }
        }
        if (spot.spot_type === 1) {
            switch (spot.type) {
                case 1:
                    {
                        let populationNames = "";
                        let goal = enums.COMBAT_GOALS.RESOURCE_GATHERING;
                        switch (spot.type_id) {
                            case 1:
                                populationNames = ["hunter"];
                                break;
                            case 2:
                                populationNames = ["woodcutter"];
                                break;
                            case 3:
                                populationNames = ["stone_miner"];
                                break;
                            case 4:
                                populationNames = ["iron_miner"];
                                break;
                            case 5:
                                populationNames = ["gold_miner"];
                                break;
                        }
                        possibleDetails = [
                            {
                                goal,
                                population: [...populationNames],
                            },
                            {
                                goal: enums.COMBAT_GOALS.SPYING,
                                population: ["spy"],
                            },
                        ];
                    }
                    break;
            }
        }
        if (spot.spot_type > 1) {
            possibleDetails = [
                {
                    goal: enums.COMBAT_GOALS.CONSTANT_WAR,
                    units: true,
                    warType:
                        spot.spot_type === 4
                            ? enums.CONSTANT_WAR_TYPES.CLAN_WAR
                            : enums.CONSTANT_WAR_TYPES.AREA_WAR,
                },
                {
                    goal: enums.COMBAT_GOALS.UNIT_DEPLOYMENT,
                    units: true,
                },
            ];
        }
    }

    return possibleDetails;
}

export function calculateFoodConsumption(
    cityDetails,
    city,
    amount,
    coordinates,
    consumption = 5,
    speed = 2,
) {
    const {cor_x, cor_y, cor_z} = coordinates;
    const distance = calculateDistance2(cityDetails, city, cor_x, cor_y, cor_z, speed);
    let consumption_multiplier = cityDetails.city_details.consumption_multiplier;

    consumption = consumption_multiplier * consumption;

    return globalFunctions.renderNumbers(distance * consumption * amount);
}

export function getResourcesList(LL) {
    return [
        {name: lang[LL].home.food, image: NewImages.icons.food},
        {name: lang[LL].home.wood, image: NewImages.icons.wood},
        {name: lang[LL].home.stone, image: NewImages.icons.stone},
        {name: lang[LL].home.iron, image: NewImages.icons.iron},
        {name: lang[LL].home.gold, image: NewImages.icons.gold},
        {name: lang[LL].marketList.knowledge, image: NewImages.icons.science},
    ];
}

export function getSpeed(units) {
    if (units.length > 0) {
        const slowestUnit = units.reduce((lowest, current) => {
            return current.speed < lowest.speed ? current : lowest;
        });
        return slowestUnit.speed;
    }
    return 2;
}
