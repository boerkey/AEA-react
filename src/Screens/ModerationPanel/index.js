import React, {useEffect, useState} from "react";
import {View, Alert, ActivityIndicator} from "react-native";

import {useSelector} from "react-redux";

import {globalStyles, lang, styleConstants} from "../../Helpers";
import {
    EasyButton2,
    Header2,
    AEAInput2,
    ScreenContainer,
    Checkbox,
    AEADropdown,
} from "../../Components";
import {commonApis, moderatorApis} from "../../Apis";

const ModerationPanel = () => {
    const user = useSelector(state => state.authReducer.user);
    const [name, setName] = useState("");
    const [searchName, setSearchName] = useState("");
    const [resets, setResets] = useState([false, false, false]);
    const [searchedUsers, setSearchedUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [shouldSearch, setShouldSearch] = useState(true); // New flag to control search API call

    useEffect(() => {
        const handler = setTimeout(() => {
            if (shouldSearch) {
                setSearchName(name);
            }
        }, 500); // Delay of 500ms

        // Clean up the timeout if the user keeps typing
        return () => {
            clearTimeout(handler);
        };
    }, [name, shouldSearch]);

    useEffect(() => {
        // Trigger the search API with the debouncedTerm only when `shouldSearch` is true
        if (searchName && shouldSearch) {
            setLoading(true);
            commonApis.searchUser(searchName).then(res => {
                setSearchedUsers(res.data);
                setLoading(false);
            });
        }
    }, [searchName, shouldSearch]);

    function unmuteUser() {
        return moderatorApis.unmuteUser(name).then(showAlert).catch(catchAlert);
    }

    function assignRole(role) {
        return moderatorApis.assignRole(name, role).then(showAlert).catch(catchAlert);
    }

    function resetUserDetails() {
        return moderatorApis
            .resetUserDetails(name, resets[0], resets[1], resets[2])
            .then(showAlert)
            .catch(catchAlert);
    }

    function resetHeroDetails() {
        return moderatorApis
            .resetHeroDetails(name, resets[0], resets[1])
            .then(showAlert)
            .catch(catchAlert);
    }

    function showAlert(res) {
        Alert.alert("", res.data.result);
        setName("");
        setResets([false, false, false]);
    }

    function catchAlert() {
        Alert.alert("", "Beklenmedik bir hata oluştu, küfür etmeden önce ADMİNe yaz");
    }

    function getNameList() {
        const list = [];
        searchedUsers.forEach(each => {
            list.push({
                name: each.name,
            });
        });
        return list;
    }

    return (
        <ScreenContainer>
            <Header2 title={lang[user.lang].moderationPanel.header} />
            <View style={{padding: styleConstants.primaryGap}}>
                <AEAInput2
                    value={name}
                    onChangeText={text => {
                        setShouldSearch(true); // Enable search when user is typing
                        setName(text);
                    }}
                    inputwidth={"100%"}
                    label={lang[user.lang].moderationPanel.placeholder}
                    rightIcon={loading && <ActivityIndicator />}
                />
                {searchedUsers.length > 0 && (
                    <View style={{height: "25%"}}>
                        <AEADropdown
                            width={"92%"}
                            options={getNameList()}
                            selectedIndex={0}
                            onSelect={(index, item) => {
                                setShouldSearch(false);
                                setName(item.name);
                                setSearchedUsers([]);
                            }}
                            onIconPress={() => {
                                onIconPress();
                            }}
                        />
                    </View>
                )}
                <View
                    style={[
                        globalStyles.flexRowSpaceBetween,
                        {marginTop: styleConstants.primaryGap},
                    ]}>
                    <Checkbox
                        checked={resets[0]}
                        onPress={() => setResets([!resets[0], resets[1], resets[2]])}
                        text={lang[user.lang].moderationPanel.resetName}
                    />
                    <Checkbox
                        checked={resets[1]}
                        onPress={() => setResets([resets[0], !resets[1], resets[2]])}
                        text={lang[user.lang].moderationPanel.resetPP}
                    />
                    <Checkbox
                        checked={resets[2]}
                        onPress={() => setResets([resets[0], resets[1], !resets[2]])}
                        text={lang[user.lang].moderationPanel.resetCityName}
                    />
                </View>
                <EasyButton2
                    text={`1) ${lang[user.lang].moderationPanel.unmuteUser}`}
                    containerStyle={{
                        marginTop: styleConstants.primaryGap,
                        width: "100%",
                        height: 45,
                    }}
                    onPress={unmuteUser}
                />
                <EasyButton2
                    text={`2) ${lang[user.lang].moderationPanel.makeNormalPlayer}`}
                    containerStyle={{marginTop: styleConstants.sizeM, width: "100%", height: 45}}
                    onPress={() => assignRole(1)}
                />
                <EasyButton2
                    text={`3) ${lang[user.lang].moderationPanel.makeHelperPlayer}`}
                    containerStyle={{marginTop: styleConstants.sizeM, width: "100%", height: 45}}
                    onPress={() => assignRole(2)}
                />
                <EasyButton2
                    text={`4) ${lang[user.lang].moderationPanel.makeModerator}`}
                    containerStyle={{marginTop: styleConstants.sizeM, width: "100%", height: 45}}
                    onPress={() => assignRole(4)}
                />
                <EasyButton2
                    text={`5) ${lang[user.lang].moderationPanel.resetUserInformation}`}
                    containerStyle={{marginTop: styleConstants.sizeM, width: "100%", height: 45}}
                    onPress={resetUserDetails}
                />
                <EasyButton2
                    text={`6) ${lang[user.lang].moderationPanel.resetHeroInformation}`}
                    containerStyle={{marginTop: styleConstants.sizeM, width: "100%", height: 45}}
                    onPress={resetHeroDetails}
                />
            </View>
        </ScreenContainer>
    );
};

export default ModerationPanel;
