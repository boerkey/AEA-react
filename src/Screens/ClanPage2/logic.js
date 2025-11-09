import {firebase} from "@react-native-firebase/database";

export function sendMessageToClan(user, message) {
    let date = firebase.database().getServerTime().getTime();
    let reference = "Chat/" + user.clan_id;

    firebase
        .database()
        .ref(reference)
        .push({
            message,
            user_name: "System",
            user_id: user.id,
            date,
        })
        .then(data => {})
        .catch(error => {});
}
