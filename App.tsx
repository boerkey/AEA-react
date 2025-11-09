import React, { useEffect } from "react";
import {Platform, StatusBar, Alert} from "react-native";
import Config from "react-native-config";

import ReactNativeBlobUtil from "react-native-blob-util";
import hotUpdate from "react-native-ota-hot-update";
import {CopilotProvider} from "react-native-copilot";

import Toast from "react-native-toast-message";
import {Provider} from "react-redux";

import Router from "./src/router";
import store from "./src/Redux/Store";
import AEAToast from "./src/Components/AEAToast";
import {themeColors} from "./src/Assets";

export const toastConfig = {
    aea: ({text1, text2}) => <AEAToast text1={text1} text2={text2} />,
};

const updateUrl = Config.FIREBASE_STORAGE_UPDATE_URL || "https://firebasestorage.googleapis.com/v0/b/YOUR_PROJECT_ID.appspot.com/o/Updates%2Fupdate.json?alt=media";

const App = () => {
    useEffect(() => {
        // 1. Fetch and parse update.json
        fetch(
            updateUrl,
        )
            .then(response => response.json())
            .then(async updateData => {
                const serverVersion = updateData.version;
                const downloadUrl =
                    Platform.OS === "ios"
                        ? updateData.downloadIosUrl
                        : updateData.downloadAndroidUrl;
                const shouldDownload =
                    Platform.OS === "ios"
                        ? updateData.shouldDownloadIos
                        : updateData.shouldDownloadAndroid;

                // 2. Get current installed OTA version
                const currentVersion = await hotUpdate.getCurrentVersion();
                console.log(
                    `Current OTA Version: ${currentVersion}, Server Version: ${serverVersion}`,
                );

                // 3. Only download if server version is newer
                if (serverVersion > currentVersion && shouldDownload) {
                    Alert.alert(
                        "Güncelleme - Update",
                        "Güncelleme - Update",
                        [
                            {
                                text: "Later",
                                onPress: () =>
                                    console.log("User declined update"),
                                style: "cancel",
                            },
                            {
                                text: "Yes, Update",
                                onPress: () => {
                                    console.log(
                                        `Attempting to download update version: ${serverVersion}`,
                                    );
                                    // 4. Call downloadBundleUri with the correct version
                                    hotUpdate.downloadBundleUri(
                                        ReactNativeBlobUtil,
                                        downloadUrl,
                                        serverVersion, // Pass the actual version from update.json (e.g., 1)
                                        {
                                            updateSuccess: () => {
                                                console.log(
                                                    "Update successful!",
                                                );
                                            },
                                            updateFail: message => {
                                            },
                                            restartAfterInstall: true,
                                        },
                                    );
                                },
                            },
                        ],
                        {cancelable: false},
                    );
                } else {
                    console.log("App is up to date or download not enforced.");
                }
            })
            .catch(error => console.error("Error during update check:", error));
    }, []);

    return (
        <CopilotProvider
            labels={{
                next: "Next",
                previous: "Back",
                skip: "Skip",
                finish: "Done",
            }}
            backdropColor="rgba(0, 0, 0, 0.7)"
            arrowColor={themeColors.dark.primary}
            verticalOffset={StatusBar.currentHeight}
            overlay={"view"}>
            <Provider store={store}>
                <Router />
                <Toast config={toastConfig} />
            </Provider>
        </CopilotProvider>
    );
};

export default App;
