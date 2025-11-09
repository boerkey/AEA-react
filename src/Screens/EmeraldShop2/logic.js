import {lang, NewImages} from "../../Assets";

export function getBonusDetails({game_details}) {
    if (game_details?.purchase_event_duration > 0) {
        return {bonus: game_details.purchase_bonus, duration: game_details.purchase_event_duration};
    }
    return false;
}

export function getLogoStyles(empireId, LL) {
    return [
        {
            name: lang[LL].empireLogos[2] + " " + lang[LL].empireNames[empireId],
            id: 2,
            price: 3000,
        },
        {
            name: lang[LL].empireLogos[3] + " " + lang[LL].empireNames[empireId],
            id: 3,
            price: 5000,
        },
        {
            name: lang[LL].empireLogos[4] + " " + lang[LL].empireNames[empireId],
            id: 4,
            price: 10000,
        },
    ];
}

export const VILLAGE_STYLE_PRICE = 100000;

export function getVillageStyles(setId, LL) {
    return [
        {
            name: `(${setId - 1}) ${lang[LL].emeraldShop.villageStyle} -> ${lang[LL].home.age} 1`,
            image: NewImages.mapIcons.villageIcons[setId][1],
        },
        {
            name: `(${setId - 1}) ${lang[LL].emeraldShop.villageStyle} -> ${lang[LL].home.age} 2`,
            image: NewImages.mapIcons.villageIcons[setId][2],
        },
        {
            name: `(${setId - 1}) ${lang[LL].emeraldShop.villageStyle} -> ${lang[LL].home.age} 3`,
            image: NewImages.mapIcons.villageIcons[setId][3],
        },
        {
            name: `(${setId - 1}) ${lang[LL].emeraldShop.villageStyle} -> ${lang[LL].home.age} 4`,
            image: NewImages.mapIcons.villageIcons[setId][4],
        },
    ];
}

export function getPackageIds() {
    return ["aea.starter.package", "aea.advanced.package", "aea.premium.membership"];
}
