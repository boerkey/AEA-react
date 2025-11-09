import axios from "axios";
import {Platform} from "react-native";
import Config from "react-native-config";

axios.defaults.headers.common["version"] = 831;
axios.defaults.headers.common["os"] = Platform.OS;

const serverURL = Config.API_URL || "https://your-api-domain.com/api";
const localURL = Config.LOCAL_API_URL || "http://127.0.0.1:8000/api";

const instance = axios.create({
    baseURL: serverURL,
    timeout: 15000,
});

export function setHeader(authToken, user_id, lang = "tr") {
    instance.defaults.headers.common.uid = user_id;
    instance.defaults.headers.common.token = authToken;
    instance.defaults.headers.common.lang = lang;
}

export default instance;
