import {lang} from "../../Assets";
import Population from "./HomeTab/Population";
import Units from "./WarTab/Units";
import EconomicWar from "./WarTab/EconomicWar";
import Operations from "./HomeTab/Operations";
import Researches from "./ResearchTab/Researches";
import Buildings from "./ProductionTab/Buildings";
import Management from "./ProductionTab/Management";
import Market from "./ProductionTab/Market";
import VillageUnits from "./HomeTab/VillageUnits";
import VillageResearches from "./HomeTab/VillageResearches";
import VillageBuildings from "./HomeTab/VillageBuildings";
import VillageItems from "./HomeTab/VillageItems";

import {View} from "react-native";

import {walkthroughable, CopilotStep} from "react-native-copilot";
const CopilotView = walkthroughable(View);

export function getHomeTabs(LL, newOperations = false) {
    return [
        {
            title: lang[LL].home.population,
            activeIcon: "populationActive",
            inactiveIcon: "populationInactive",
            content: (
                <CopilotStep order={4} text={lang[LL].walkthroughSteps[4]} name={"Population"}>
                    <CopilotView>
                        <Population />
                    </CopilotView>
                </CopilotStep>
            ),
        },
        {
            title: lang[LL].home.operations,
            activeIcon: "operationsActive",
            inactiveIcon: newOperations ? "operationsWithRedDot" : "operationsInactive",
            content: <Operations />,
        },
        {
            title: lang[LL].home.units,
            activeIcon: "unitsActive",
            inactiveIcon: "unitsInactive",
            content: <VillageUnits />,
        },
        {
            title: lang[LL].home.buildings,
            activeIcon: "buildingsActive",
            inactiveIcon: "buildingsInactive",
            content: <VillageBuildings />,
        },
        {
            title: lang[LL].home.researches,
            activeIcon: "buildingsActive",
            inactiveIcon: "buildingsInactive",
            content: <VillageResearches />,
        },
        {
            title: lang[LL].home.cityInventory,
            activeIcon: "inventoryActive",
            inactiveIcon: "inventoryInactive",
            content: <VillageItems />,
        },
    ];
}

export function getWarTabs(LL) {
    return [
        {
            title: lang[LL].home.units,
            activeIcon: "unitsActive",
            inactiveIcon: "unitsInactive",
            content: <Units />,
        },
        {
            title: lang[LL].home.ecoWar,
            activeIcon: "swordsActive",
            inactiveIcon: "swordsInactive",
            content: <EconomicWar />,
        },
    ];
}

export function getProductionTabs(LL) {
    return [
        {
            title: lang[LL].home.buildings,
            activeIcon: "buildingsActive",
            inactiveIcon: "buildingsInactive",
            content: <Buildings />,
        },
        {
            title: lang[LL].home.management,
            activeIcon: "managementActive",
            inactiveIcon: "managementInactive",
            content: <Management />,
        },
        {
            title: lang[LL].home.market,
            activeIcon: "marketsActive",
            inactiveIcon: "marketsInactive",
            content: <Market />,
        },
    ];
}

export function getResearchTabs(LL) {
    return [
        {
            title: lang[LL].home.researches,
            activeIcon: "unitsActive",
            inactiveIcon: "unitsInactive",
            content: <Researches />,
        },
    ];
}

export const VIEWS = {
    HOME: 0,
    WAR: 1,
    MAP: 2,
    PRODUCTION: 3,
    RESEARCHES: 4,
    EPIGRAPHS: 5,
};
