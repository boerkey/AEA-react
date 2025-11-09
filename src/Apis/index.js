import {aeaAxios} from "../Helpers";
import * as authApis from "./authApis";
import * as notificationApis from "./notificationApis";
import * as commonApis from "./commonApis";
import * as actionApis from "./actionApis";
import * as premiumApis from "./premiumApis";
import * as craftingApis from "./craftingApis";
import * as moderatorApis from "./moderatorApis";

export function buyEmeraldWithCoin(user, amount) {
    return aeaAxios.post("buy_emerald_from_stock_market", {
        token: user.login_token,
        user_id: user.id,
        amount,
    });
}

export function sellEmeraldToStockMarket(user, amount) {
    return aeaAxios.post("sell_emerald_to_stock_market", {
        token: user.login_token,
        user_id: user.id,
        amount,
    });
}

export function healPatientWithEmerald(user, id) {
    return aeaAxios.post("heal_patience_with_emerald", {
        token: user.login_token,
        user_id: user.id,
        id,
    });
}

export {
    authApis,
    notificationApis,
    commonApis,
    actionApis,
    premiumApis,
    craftingApis,
    moderatorApis,
};
