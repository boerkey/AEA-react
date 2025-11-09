import React, {useEffect, useState} from "react";
import {FlatList, Image, TouchableOpacity, View} from "react-native";

import {useSelector} from "react-redux";

import {AppText2, Header2, ScreenContainer} from "../../Components";
import {lang, NewImages} from "../../Assets";
import {aeaAxios, globalStyles, styleConstants} from "../../Helpers";
import {getThemeColor} from "../../Helpers/globalFunctions";

const Tutorials2 = () => {
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);

    const [view, setView] = useState("faq");
    const [faqs, setFaqs] = useState([]);
    const [empiresInformation, setEmpiresInformation] = useState([]);

    useEffect(() => {
        aeaAxios.get("get_faq").then(res => {
            setFaqs(res.data);
        });

        aeaAxios.get("get_empires_information").then(res => {
            setEmpiresInformation(res.data);
        });
    }, []);

    const isFaq = view === "faq";

    return (
        <ScreenContainer>
            <Header2 title={lang[user.lang].tutorials.header} />
            <View style={{padding: styleConstants.primaryGap}}>
                <View
                    style={[
                        globalStyles.flexRowSpaceBetween,
                        {marginBottom: styleConstants.primaryGap},
                    ]}>
                    <AppText2
                        onPress={() => setView("faq")}
                        text={lang[user.lang].tutorials.faq}
                        color={getThemeColor(isFaq ? "primary" : "textColor", theme)}
                        style={{textDecorationLine: isFaq ? "underline" : "none"}}
                    />
                    <AppText2
                        onPress={() => setView("empiresInfo")}
                        text={lang[user.lang].tutorials.empiresInfo}
                        color={getThemeColor(!isFaq ? "primary" : "textColor", theme)}
                        style={{textDecorationLine: !isFaq ? "underline" : "none"}}
                    />
                </View>
                {view === "faq" ? (
                    <FlatList
                        contentContainerStyle={{paddingBottom: styleConstants.sizeL * 3}}
                        showsVerticalScrollIndicator={false}
                        data={faqs}
                        renderItem={({item, index}) => (
                            <TutorialItem item={item} index={index} LL={user.lang} />
                        )}
                    />
                ) : (
                    <FlatList
                        contentContainerStyle={{paddingBottom: styleConstants.sizeL * 3}}
                        data={empiresInformation}
                        renderItem={({item, index}) => (
                            <EmpireDetailItem item={item} index={index} LL={user.lang} />
                        )}
                    />
                )}
            </View>
        </ScreenContainer>
    );
};

export default Tutorials2;

const TutorialItem = ({item, index, LL}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const question = item[LL + "_question"];
    const answer = item[LL + "_description"];

    const [isOpen, setIsOpen] = useState(false);

    return (
        <TouchableOpacity
            onPress={() => setIsOpen(prev => !prev)}
            style={{
                marginBottom: styleConstants.primaryGap,
                backgroundColor: getThemeColor("mainBackground", theme),
                padding: styleConstants.sizeM,
                borderRadius: styleConstants.borderRadiusSmall,
            }}>
            <AppText2 text={`${index + 1} - ${question}`} centered />
            {isOpen && (
                <AppText2
                    text={answer}
                    type={"textContent2"}
                    style={{marginTop: styleConstants.sizeM}}
                />
            )}
        </TouchableOpacity>
    );
};

const EmpireDetailItem = ({item, index, LL}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    const name = item[LL + "_name"] ?? item.en_name;
    const bonuses = item[LL + "_bonuses"] ?? item.en_bonuses;
    return (
        <View
            style={{
                backgroundColor: getThemeColor("mainBackground", theme),
                marginBottom: styleConstants.primaryGap,
                padding: styleConstants.primaryGap,
            }}>
            <View style={[globalStyles.flexRow, {alignSelf: "center"}]}>
                <Image source={NewImages.empires[index + 1]} style={globalStyles.normalIcon} />
                <AppText2 text={name} style={{marginLeft: styleConstants.sizeM}} />
            </View>

            {bonuses.map(each => (
                <AppText2 text={each} style={{marginTop: styleConstants.sizeM / 2}} />
            ))}
        </View>
    );
};
