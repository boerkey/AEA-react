import React from "react";
import { Alert, Image } from "react-native";

import storage from "@react-native-firebase/storage";
import * as LOCALIZE from "react-native-localize";
import Toast from "react-native-toast-message";
import AsyncStorage from "@react-native-community/async-storage";

import globalStyles from "./globalStyles";
import { lang } from "../Assets";
import { NewImages, themeColors } from "../Assets";

import Sound from "react-native-sound";

const theme = new Sound("theme.mp3", Sound.MAIN_BUNDLE);
const message = new Sound("message.mp3", Sound.MAIN_BUNDLE);
const pickAxe = new Sound("pickaxe.mp3", Sound.MAIN_BUNDLE);
const production = new Sound("production.mp3", Sound.MAIN_BUNDLE);
const sword = new Sound("sword.mp3", Sound.MAIN_BUNDLE);
const page = new Sound("page.mp3", Sound.MAIN_BUNDLE);
const march = new Sound("march.mp3", Sound.MAIN_BUNDLE);
const map = new Sound("map.mp3", Sound.MAIN_BUNDLE);

const china = new Sound("china.mp3", Sound.MAIN_BUNDLE);
const egypt = new Sound("egypt.mp3", Sound.MAIN_BUNDLE);
const roman = new Sound("roman.mp3", Sound.MAIN_BUNDLE);
const hun = new Sound("hun.mp3", Sound.MAIN_BUNDLE);
const intro = new Sound("intro.mp3", Sound.MAIN_BUNDLE);

export function renderNumbers(number, decimalEnabled = true, decimalMax = 2) {
    number = Math.abs(number);
    if (number >= 1000 && number < 1000000) {
        number = parseFloat((number / 1000).toFixed(decimalMax)) + "K";
    } else if (number >= 1000000) {
        number = parseFloat((number / 1000000).toFixed(decimalMax)) + "M";
    } else {
        number = Math.floor(number);
    }

    return number;
}

export function renderNumber(number, decimalMax = 2) {
    if (number !== 0 && !number) {
        return 0;
    }
    if (number >= 1000 && number < 1000000) {
        number = parseFloat((number / 1000).toFixed(decimalMax)) + "K";
    } else if (number >= 1000000) {
        number = parseFloat((number / 1000000).toFixed(decimalMax)) + "M";
    } else {
        number = parseFloat(number).toFixed(decimalMax);
    }

    return number;
}

export function renderEmpireImages(user, style) {
    let img_source;

    if (user) {
        let empire_id = user.empire_id;
        let empire_image = user.empire_image;

        if (empire_id === 1) {
            switch (empire_image) {
                case 1:
                    img_source = NewImages.empires[1];
                    break;
                case 2:
                    img_source = NewImages.empires[11];
                    break;
                case 3:
                    img_source = NewImages.empires[12];
                    break;
                case 4:
                    img_source = NewImages.empires[13];
                    break;
                case 5:
                    img_source = NewImages.empires[14];
                    break;
                case 6:
                    img_source = NewImages.empires[15];
                    break;
                case 7:
                    img_source = NewImages.empires[16];
                    break;
            }
        }
        if (empire_id === 2) {
            switch (empire_image) {
                case 1:
                    img_source = NewImages.empires[2];
                    break;
                case 2:
                    img_source = NewImages.empires[21];
                    break;
                case 3:
                    img_source = NewImages.empires[22];
                    break;
                case 4:
                    img_source = NewImages.empires[23];
                    break;
                case 5:
                    img_source = NewImages.empires[24];
                    break;
                case 6:
                    img_source = NewImages.empires[25];
                    break;
                case 7:
                    img_source = NewImages.empires[26];
                    break;
            }
        }
        if (empire_id === 3) {
            switch (empire_image) {
                case 1:
                    img_source = NewImages.empires[3];
                    break;
                case 2:
                    img_source = NewImages.empires[31];
                    break;
                case 3:
                    img_source = NewImages.empires[32];
                    break;
                case 4:
                    img_source = NewImages.empires[33];
                    break;
                case 5:
                    img_source = NewImages.empires[34];
                    break;
                case 6:
                    img_source = NewImages.empires[35];
                    break;
                case 7:
                    img_source = NewImages.empires[36];
                    break;
            }
        }
        if (empire_id === 4) {
            switch (empire_image) {
                case 1:
                    img_source = NewImages.empires[4];
                    break;
                case 2:
                    img_source = NewImages.empires[41];
                    break;
                case 3:
                    img_source = NewImages.empires[42];
                    break;
                case 4:
                    img_source = NewImages.empires[43];
                    break;
                case 5:
                    img_source = NewImages.empires[44];
                    break;
                case 6:
                    img_source = NewImages.empires[45];
                    break;
                case 7:
                    img_source = NewImages.empires[46];
                    break;
            }
        }
    } else {
        img_source = NewImages.empires[1];
    }

    return <Image source={img_source} style={style ? style : globalStyles.defaultEmpireImage} />;
}

export function calculateDistance(details, user, selectedCity, corx, cory, corz, multiplier = 1.5) {
    let rowNumber = 12;

    corx = parseInt(corx);
    cory = parseInt(cory);
    corz = parseInt(corz);

    let movement_speed_multiplier = details[selectedCity].city_details.movement_speed_multiplier;
    let city = user.cities[selectedCity];

    let x_distance = Math.abs(corx - city.cor_x);
    let y_distance = Math.abs(cory - city.cor_y);

    let current_spot_map_x = city.cor_z % rowNumber;
    current_spot_map_x = current_spot_map_x === 0 ? rowNumber : current_spot_map_x;

    let current_spot_map_y = Math.ceil(city.cor_z / rowNumber);

    let target_spot_map_x = corz % rowNumber;
    target_spot_map_x = target_spot_map_x === 0 ? rowNumber : target_spot_map_x;

    let target_spot_map_y = Math.ceil(corz / rowNumber);

    let difference_x = Math.abs(current_spot_map_x - target_spot_map_x);
    let difference_y = Math.abs(current_spot_map_y - target_spot_map_y);

    let last_total_distance = Math.ceil(
        Math.sqrt(difference_x * difference_x + difference_y * difference_y),
    );

    if (cory !== city.cor_y || corx !== city.cor_x) {
        let map_block_distance = Math.sqrt(x_distance * x_distance + y_distance * y_distance);
        last_total_distance = Math.ceil(map_block_distance * 4) + last_total_distance;
    }

    last_total_distance = last_total_distance * movement_speed_multiplier;
    last_total_distance = last_total_distance * multiplier;

    return parseInt(last_total_distance).toFixed(0);
}

export function calculateDistance2(cityDetails, city, corx, cory, corz, multiplier = 2) {
    let rowNumber = 12;

    corx = parseInt(corx);
    cory = parseInt(cory);
    corz = parseInt(corz);

    let movement_speed_multiplier = cityDetails.city_details.movement_speed_multiplier;

    let x_distance = Math.abs(corx - city.cor_x);
    let y_distance = Math.abs(cory - city.cor_y);

    let current_spot_map_x = city.cor_z % rowNumber;
    current_spot_map_x = current_spot_map_x === 0 ? rowNumber : current_spot_map_x;

    let current_spot_map_y = Math.ceil(city.cor_z / rowNumber);

    let target_spot_map_x = corz % rowNumber;
    target_spot_map_x = target_spot_map_x === 0 ? rowNumber : target_spot_map_x;

    let target_spot_map_y = Math.ceil(corz / rowNumber);

    let difference_x = Math.abs(current_spot_map_x - target_spot_map_x);
    let difference_y = Math.abs(current_spot_map_y - target_spot_map_y);

    let last_total_distance = Math.ceil(
        Math.sqrt(difference_x * difference_x + difference_y * difference_y),
    );

    if (cory !== city.cor_y || corx !== city.cor_x) {
        let map_block_distance = Math.sqrt(x_distance * x_distance + y_distance * y_distance);
        last_total_distance = Math.ceil(map_block_distance * 4) + last_total_distance;
    }

    last_total_distance = last_total_distance * movement_speed_multiplier;
    last_total_distance = (last_total_distance + last_total_distance) * ((1 / multiplier) * 1.25);

    return parseInt(last_total_distance).toFixed(0);
}

export function getTimerDate(hours, minutes, seconds) {
    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;
    return hours + ":" + minutes + ":" + seconds;
}

export function getTimerBasicDate(hours, minutes, lang) {
    let hour = lang === "tr" ? "sa" : "hr";
    let minute = lang === "tr" ? "dk" : "min";

    let hoursText = hours > 0 ? hours + " " + hour : "";
    let minutesText = minutes > 0 ? minutes + " " + minute : "";

    if (hours === 0 && minutesText === 0) {
        minutesText = "<1 " + minute;
    }

    return hoursText + " " + minutesText;
}

export function getBuildingType(type, LL) {
    switch (type) {
        case 1:
            return lang[LL].home.production;
        case 2:
            return lang[LL].home.army;
        case 3:
            return lang[LL].home.administrative;
        case 4:
            return lang[LL].home.defence;
    }
}

export function getResearchType(type, LL) {
    switch (type) {
        case 1:
            return lang[LL].home.production;
        case 2:
            return lang[LL].home.administrative;
        case 3:
            return lang[LL].home.army;
    }
}

export function getDayDifferenceWithServerDate(date) {
    let now = new Date();
    let createdYear = date.substr(0, 4);
    let createdMonth = date.substr(5, 2);
    let createdDay = date.substr(8, 2);
    let createdDate = new Date(createdYear, createdMonth - 1, createdDay);

    return parseInt((now - createdDate) / (1000 * 60 * 60 * 24), 10);
}

export function getDeviceLanguage() {
    const lang = LOCALIZE?.getLocales?.()?.[0]?.languageCode || "en";
    const existingLanguages = ["en", "tr", "ru", "pt", "fr", "es", "it"];
    if (!existingLanguages.includes(lang)) {
        return "en";
    }
    return lang;
}

export function uriToBlob(uri) {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.onload = function () {
            // return the blob
            resolve(xhr.response);
        };
        xhr.onerror = function () {
            // something went wrong
            reject(new Error("uriToBlob failed"));
        };
        // this helps us get a blob
        xhr.responseType = "blob";
        xhr.open("GET", uri, true);
        xhr.send(null);
    });
}

export async function uploadImageToFirebase(uri, fileName, folderName = "Images") {
    try {
        fileName = fileName ? fileName : getRandomId();
        let ref = await storage().ref(folderName).child(fileName);
        await ref.putFile(uri);
        return await ref.getDownloadURL();
    } catch (e) {
        console.warn(e);
    }
}

export function getImageUrl(imgUrl, showDefaultImage = true) {
    let source;
    if (imgUrl === null || !imgUrl || imgUrl.length < 5) {
        if (showDefaultImage) {
            return NewImages.icons.logo;
        }
        return;
    }
    if (imgUrl.includes("firebase")) {
        source = imgUrl + ".gif";
    } else {
        source = "https://aeaonline.info/profile_images/" + imgUrl;
    }

    return { uri: source };
}

export function getEmpireImage(empire_id, empire_image = 1) {
    let imageId;

    if (empire_id === 1) {
        switch (empire_image) {
            case 1:
                imageId = 1;
                break;
            case 2:
                imageId = 11;
                break;
            case 3:
                imageId = 12;
                break;
            case 4:
                imageId = 13;
                break;
            case 5:
                imageId = 14;
                break;
            case 6:
                imageId = 15;
                break;
            case 7:
                imageId = 16;
                break;
        }
    }
    if (empire_id === 2) {
        switch (empire_image) {
            case 1:
                imageId = 2;
                break;
            case 2:
                imageId = 21;
                break;
            case 3:
                imageId = 22;
                break;
            case 4:
                imageId = 23;
                break;
            case 5:
                imageId = 24;
                break;
            case 6:
                imageId = 25;
                break;
            case 7:
                imageId = 26;
                break;
        }
    }
    if (empire_id === 3) {
        switch (empire_image) {
            case 1:
                imageId = 3;
                break;
            case 2:
                imageId = 31;
                break;
            case 3:
                imageId = 32;
                break;
            case 4:
                imageId = 33;
                break;
            case 5:
                imageId = 34;
                break;
            case 6:
                imageId = 35;
                break;
            case 7:
                imageId = 36;
                break;
        }
    }
    if (empire_id === 4) {
        switch (empire_image) {
            case 1:
                imageId = 4;
                break;
            case 2:
                imageId = 41;
                break;
            case 3:
                imageId = 42;
                break;
            case 4:
                imageId = 43;
                break;
            case 5:
                imageId = 44;
                break;
            case 6:
                imageId = 45;
                break;
            case 7:
                imageId = 46;
                break;
        }
    }
    return NewImages.empires[imageId];
}

export function removeItemFromArray(array, id, findType = "id") {
    if (findType === "id") {
        let item = array.find(item => item.id === id);
        let index = array.indexOf(item);
        array.splice(index, 1);
        return [...array];
    } else {
        array.splice(id, 1);
        return [...array];
    }
}

export function getRoleName(role, lang) {
    if (role === 2) {
        return lang === "tr" ? "Görevli Oyuncu" : "Authorized Player";
    }
    if (role === 3) {
        return "Admin";
    }
    if (role === 4) {
        return lang === "tr" ? "Moderatör" : "Moderator";
    }
    return "";
}

export function getRandomId(length = 8) {
    let result = "";
    let characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let charactersLength = characters.length;
    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
}

export function showAlert(message, title = "") {
    return Alert.alert(title, message);
}

export function verifyNumber(
    value,
    eliminateZero = true,
    eliminateNegative = true,
    returnType = "integer",
) {
    const fixedValue = returnType === "integer" ? parseInt(value) : parseFloat(value);

    let isValid = true;
    if (isNaN(value)) {
        isValid = false;
    }
    if (eliminateZero && fixedValue === 0) {
        isValid = false;
    }
    if (eliminateNegative && fixedValue < 0) {
        isValid = false;
    }

    return {
        value: fixedValue,
        isValid,
    };
}

export function hasPremium(user) {
    if (user?.premium_membership) {
        const { premium_membership } = user;
        const now = new Date();
        const year = premium_membership.substr(0, 4);
        const month = premium_membership.substr(5, 2);
        const day = premium_membership.substr(8, 2);
        const hours = premium_membership.substr(11, 2);
        const minutes = premium_membership.substr(14, 2);
        const endDate = new Date(year, month - 1, day, hours, minutes);
        if (now.getTime() < endDate.getTime()) {
            return true;
        }
    }
    return false;
}

export function divideAndCut(text, divideAndCutLength = 12) {
    if (divideAndCutLength && text.length > divideAndCutLength) {
        const words = text.split(" ").filter(word => word.length > 0);
        if (words.length === 1) {
            return text.substr(0, divideAndCutLength) + ".";
        }

        const abbreviatedWords = words.map((word, index) => {
            if (word.length <= 3) {
                // For words of length 3 or less, return as is, without a dot.
                return word;
            } else {
                // For longer words, abbreviate and add a dot.
                const substrLength = index === 0 ? 5 : 3;
                return word.substr(0, substrLength) + ".";
            }
        });

        return abbreviatedWords.join(" ");
    }
    return text;
}

export function isBlocked(blockedList, blockedUserId) {
    return blockedList.find(each => each.blocked_user_id === blockedUserId);
}

export function getDynamicLanguageString(string, lang, key = "name") {
    const lastName = lang + "_" + key;
    return string[lastName];
}

export function getThemeColor(colorName, theme) {
    return themeColors[theme][colorName];
}

export function hexToRgba(hex, opacity = 1) {
    // Ensure hex is valid
    if (!/^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/.test(hex)) {
        throw new Error("Invalid hex color code");
    }

    // Remove the hash symbol if present
    hex = hex.replace(/^#/, "");

    // Handle shorthand hex colors (e.g., #f00)
    if (hex.length === 3) {
        hex = hex
            .split("")
            .map(char => char + char)
            .join("");
    }

    // Parse the hex color into RGB components
    const bigint = parseInt(hex, 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;

    // Ensure opacity is within the valid range
    opacity = Math.max(0, Math.min(1, opacity));

    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}

export function showToast(message = "", title = "") {
    const messageLength = message?.length;
    Toast.show({
        type: "aea",
        position: "bottom",
        text1: message,
        visibilityTime: 1500 + (messageLength / 20) * 300,
    });
}

export function getLocationOfTheEntity($entity, oldKey = false) {
    if ($entity.cor_x > 0 && $entity.cor_y > 0) {
        return oldKey ? "northeast" : "NORTH_EAST";
    }
    if ($entity.cor_x < 0 && $entity.cor_y > 0) {
        return oldKey ? "northwest" : "NORTH_WEST";
    }
    if ($entity.cor_x > 0 && $entity.cor_y < 0) {
        return oldKey ? "southeast" : "SOUTH_EAST";
    }
    if ($entity.cor_x < 0 && $entity.cor_y < 0) {
        return oldKey ? "southwest" : "SOUTH_WEST";
    }
}

export async function playMusic(name, stop = false) {
    let toPlay = await AsyncStorage.getItem("isMuted");
    toPlay = toPlay !== "yes";
    if (toPlay) {
        switch (name) {
            case "intro":
                intro.play();
                break;
            case "theme":
                if (stop) {
                    theme.pause();
                } else {
                    theme.setNumberOfLoops(-1);
                    theme.setCurrentTime(0);
                    theme.play();
                }
                break;
            case "message":
                message.play();
                break;
            case "pickaxe":
                pickAxe.play();
                break;
            case "production":
                production.play();
                break;
            case "sword":
                sword.play();
                break;
            case "page":
                page.play();
                break;
            case "march":
                march.play();
                break;
            case "map":
                map.play();
                break;

            case "china":
                china.play();
                break;

            case "egypt":
                egypt.play();
                break;

            case "roman":
                roman.play();
                break;

            case "hun":
                hun.play();
                break;
        }
    }
}

export function getRoleTag(user, LL) {
    return lang[LL].common.roles[user.role];
}
