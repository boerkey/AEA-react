import React, {Component, createRef} from "react";
import {View, FlatList, Image} from "react-native";

import {connect} from "react-redux";

import {
    BottomTabs2,
    ScreenContainer,
    Header2,
    AEALoader,
    Prompt2,
    TooltipDropdown,
} from "../../Components";
import {aeaAxios, getScreenHeight, styleConstants, screenHeight, globalStyles} from "../../Helpers";
import mapDispatchToProps from "../../Redux/Actions";
import {lang, NewImages} from "../../Assets";

import {commonApis} from "../../Apis";
import UserRankItem from "./UserRankItem";

class Ranks extends Component {
    constructor(props) {
        super(props);

        this.state = {
            loaded: false,
            users: [],
            activeTab: 0,
            profile_id: 0,
            view: 2,
            showSearchPrompt: false,
            languages: [],
            selectedLanguageIndex: -1,
        };

        this.flatListRef = createRef();
    }

    componentDidMount() {
        this.getRanks();
        this.getLanguages();
    }

    getRanks(type = 1) {
        const {languages, selectedLanguageIndex} = this.state;
        const {user} = this.props;
        this.setState({loaded: false});

        aeaAxios
            .get("get_ranks", {
                params: {
                    token: user.login_token,
                    type: type,
                    user_id: user.id,
                    lang: selectedLanguageIndex !== -1 ? [languages[selectedLanguageIndex][1]] : [],
                },
            })
            .then(res => {
                this.setState({users: res.data, loaded: true});
            });
    }

    getLanguages() {
        aeaAxios.get("get_languages").then(res => this.setState({languages: res.data}));
    }

    getLanguageOptions() {
        const dataLanguages = [];
        this.state.languages.forEach(each =>
            dataLanguages.push({name: each[0], language: each[1]}),
        );
        return dataLanguages;
    }

    searchUser(name) {
        this.setState({loaded: false});

        commonApis.searchUser(name).then(res => {
            this.setState({users: res.data, loaded: true});
        });
    }

    _keyExtractor = (item, index) => item.id.toString();

    scrollToMe() {
        const myIndex = this.state.users.findIndex(eachUser => eachUser.id === this.props.user.id);
        myIndex >= 0 &&
            this.flatListRef?.scrollToIndex({
                index: myIndex,
                animated: true,
            });
    }

    render() {
        const {loaded, showSearchPrompt, users, activeTab, languages, selectedLanguageIndex} =
            this.state;
        const {user} = this.props;

        return (
            <ScreenContainer>
                <Header2
                    title={lang[user.lang].ranks.header}
                    leftIcon2
                    onLeft2={() => this.scrollToMe()}
                    rightIcon
                    rightIcon2
                    leftsource2={NewImages.themeIcons[this.props.theme].crown}
                    rightsource={NewImages.themeIcons[this.props.theme].eye}
                    onRight={() => this.setState({showSearchPrompt: true})}
                    rightComponent={
                        <View style={{position: "absolute", right: 50}}>
                            <TooltipDropdown
                                options={this.getLanguageOptions()}
                                onSelect={index =>
                                    this.setState({selectedLanguageIndex: index}, this.getRanks)
                                }
                                selectedIndex={this.state.selectedLanguageIndex}>
                                <Image
                                    source={
                                        NewImages.flags[
                                            selectedLanguageIndex == -1
                                                ? user.lang
                                                : languages[selectedLanguageIndex][1]
                                        ]
                                    }
                                    style={[globalStyles.smallIcon]}
                                />
                            </TooltipDropdown>
                        </View>
                    }
                />
                <View style={{padding: styleConstants.primaryGap}}>
                    <Prompt2
                        onPress={name => this.searchUser(name)}
                        placeholder={lang[user.lang].ranks.playerName}
                        title={lang[user.lang].ranks.searchPlayer}
                        buttonText={lang[user.lang].ranks.search}
                        maxLength={12}
                        visible={showSearchPrompt}
                        onClose={() => this.setState({showSearchPrompt: false})}
                    />
                    {loaded ? (
                        <View style={{height: getScreenHeight(87.5)}}>
                            <View style={{height: getScreenHeight(76)}}>
                                <FlatList
                                    ref={ref => (this.flatListRef = ref)}
                                    renderItem={({item, index}) => (
                                        <UserRankItem
                                            user={item}
                                            index={index}
                                            activeTab={activeTab}
                                            LL={user.lang}
                                            isMe={item.id === user.id}
                                        />
                                    )}
                                    keyExtractor={this._keyExtractor}
                                    numColumns={1}
                                    initialNumToRender={6}
                                    removeClippedSubviews={true}
                                    data={users}
                                    getItemLayout={(data, index) => ({
                                        length: 105,
                                        offset: 105 * index,
                                        index,
                                    })}
                                />
                            </View>
                        </View>
                    ) : (
                        <AEALoader
                            centered
                            style={{alignSelf: "center", marginTop: screenHeight(30)}}
                        />
                    )}
                </View>

                <BottomTabs2
                    activeTab={activeTab}
                    onTabChange={activeTab => {
                        this.setState({activeTab});
                        this.getRanks(activeTab + 1);
                    }}
                    tabs={[
                        {icon: NewImages.icons.homePage},
                        {icon: NewImages.icons.sword},
                        {icon: NewImages.icons.productionPage},
                        {icon: NewImages.icons.researchPage},
                    ]}
                />
            </ScreenContainer>
        );
    }
}

function mapStateToProps(state) {
    return {
        user: state.authReducer.user,
        theme: state.uiReducer.theme,
    };
}

export default connect(mapStateToProps, mapDispatchToProps)(Ranks);
