import React, {useEffect, useState} from "react";
import {ImageBackground, SafeAreaView, FlatList} from "react-native";

import {useDispatch, useSelector} from "react-redux";

import styles from "./styles";
import {Images, lang} from "../../Helpers";
import {Header, Loader} from "../../Components";

import {AnnouncementItem, AnnouncementModal} from "./components";
import {authActions, commonActions} from "../../Redux/Actions";

const Announcements = ({navigation}) => {
    const dispatch = useDispatch();
    const user = useSelector(state => state.authReducer.user);
    const announcements = useSelector(state => state.commonReducer.announcements);

    const [modalVisible, setModalVisible] = useState(false);
    const [announcement, setAnnouncement] = useState({});

    useEffect(() => {
        getAnnouncements();
    }, []);

    const getAnnouncements = () => dispatch(commonActions.getAnnouncements());

    const keyExtractor = (item, index) => index.toString();

    const showModal = announcement => {
        dispatch(commonActions.viewAnnouncement(announcement.id));
        setModalVisible(true);
        setAnnouncement(announcement);
    };

    const closeModal = () => {
        getAnnouncements();
        setModalVisible(false);
    };

    return (
        <ImageBackground source={Images.patterns.but3} style={styles.container}>
            <SafeAreaView style={styles.container}>
                <ImageBackground source={Images.patterns.but3} style={styles.container}>
                    <Header
                        onLeft={() => navigation.pop()}
                        leftIcon
                        leftsource={Images.icons.left}
                        title={lang[user.lang].announcements.title}
                    />
                    {announcements.length == 0 ? (
                        <Loader centered />
                    ) : (
                        <FlatList
                            data={announcements}
                            keyExtractor={keyExtractor}
                            renderItem={({item, index}) => (
                                <AnnouncementItem
                                    announcement={item}
                                    user={user}
                                    onPress={showModal}
                                />
                            )}
                        />
                    )}
                    <AnnouncementModal
                        user={user}
                        onClose={closeModal}
                        visible={modalVisible}
                        announcement={announcement}
                    />
                </ImageBackground>
            </SafeAreaView>
        </ImageBackground>
    );
};

export default Announcements;
