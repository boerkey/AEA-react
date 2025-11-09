import React from "react";
import {
    Image,
    ImageBackground,
    Modal,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import {Images, SH, SW, globalFunctions} from "../../Helpers";
import {AppText} from "../../Components";
import styles from "./styles";
import Header from "../../Components/Header";
import {useDispatch} from "react-redux";
import {commonActions} from "../../Redux/Actions";

export const AnnouncementItem = ({user, announcement, onPress}) => {
    const {view_amount, vote, shared_at} = announcement;
    const title = user.lang == "tr" ? announcement.tr_title : announcement.en_title;

    return (
        <TouchableOpacity
            onPress={() => onPress(announcement)}
            style={styles.announcementContainer}>
            <AppText text={title} maxLength={25} style={styles.announcementTitle} />
            <View style={styles.announcementPointsContainer}>
                <View style={styles.eachIconContainer}>
                    <Image source={Images.icons.textPoint} style={styles.normalIcon} />
                    <AppText text={globalFunctions.renderNumbers(vote)} />
                </View>
                <View style={styles.eachIconContainer}>
                    <Image source={Images.icons.eye} style={styles.normalIcon} />
                    <AppText text={globalFunctions.renderNumbers(view_amount)} />
                </View>
                <View style={styles.eachIconContainer}>
                    <Image source={Images.icons.time} style={styles.normalIcon} />
                    <AppText text={shared_at} />
                </View>
            </View>
        </TouchableOpacity>
    );
};

export const AnnouncementModal = ({user, announcement, visible, onClose}) => {
    const dispatch = useDispatch();
    const title = user.lang == "tr" ? announcement.tr_title : announcement.en_title;
    const text = user.lang == "tr" ? announcement.tr_text : announcement.en_text;

    function voteAnnouncement(vote) {
        dispatch(commonActions.voteAnnouncement(announcement.id, vote));
    }

    return (
        <Modal
            statusBarTranslucent={true}
            animationType="fade"
            transparent={true}
            visible={visible}
            onRequestClose={() => onClose()}>
            <View style={styles.container}>
                <ImageBackground
                    source={Images.patterns.but3}
                    imageStyle={{borderRadius: 5 * SW}}
                    style={styles.innerContainer}>
                    <Header
                        onLeft={() => onClose()}
                        leftIcon
                        leftsource={Images.icons.x}
                        rightIcon
                        rightsource={Images.icons.plus}
                        rightIcon2
                        rightsource2={Images.icons.minus}
                        onRight={() => voteAnnouncement(1)}
                        onRight2={() => voteAnnouncement(-1)}
                    />
                    <ScrollView>
                        <View style={styles.textContainer}>
                            <AppText text={title} style={styles.announcementTitle} />
                        </View>
                        <View style={styles.textContainer}>
                            <AppText text={text} />
                            <AppText
                                text={"(" + announcement.shared_at + ")"}
                                style={styles.dateText}
                            />
                        </View>
                        <View style={{height: 15}} />
                    </ScrollView>
                </ImageBackground>
            </View>
        </Modal>
    );
};
