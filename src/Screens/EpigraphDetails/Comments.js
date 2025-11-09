import React from "react";
import {FlatList, Image, TouchableOpacity, View} from "react-native";

import {useDispatch, useSelector} from "react-redux";

import {getThemeColor} from "../../Helpers/globalFunctions";
import {getScreenHeight, globalStyles, screenWidth, styleConstants} from "../../Helpers";
import {AppText2, Avatar} from "../../Components";
import {useNavigation} from "@react-navigation/native";
import {notificationActions} from "../../Redux/Actions";
import {NewImages} from "../../Assets";

const Comments = ({comments}) => {
    return (
        <FlatList
            contentContainerStyle={{paddingBottom: styleConstants.primaryGap}}
            showsVerticalScrollIndicator={false}
            style={{width: "100%", height: getScreenHeight(18, false)}}
            data={comments}
            renderItem={({item}) => <CommentItem item={item} />}
        />
    );
};

const CommentItem = ({item}) => {
    const dispatch = useDispatch();
    const user = useSelector(state => state.authReducer.user);
    const navigation = useNavigation();
    const theme = useSelector(state => state.uiReducer.theme);
    return (
        <View
            style={{
                height: 80,
                width: "100%",
                backgroundColor: getThemeColor("mainBackground", theme),
                padding: styleConstants.sizeM,
                marginBottom: styleConstants.sizeM,
                borderRadius: styleConstants.borderRadiusXLarge,
                flexDirection: "row",
            }}>
            <Avatar
                source={item.img_url}
                size={60}
                onPress={() => navigation.navigate("ProfileModal", {profile_id: item.user_id})}
            />
            <View style={{marginLeft: styleConstants.sizeM}}>
                <View style={[globalStyles.flexRowSpaceBetween, {width: screenWidth(68)}]}>
                    <AppText2 text={item.user_name} />
                    <AppText2
                        text={item.date}
                        type={"caption1"}
                        color={getThemeColor("textFieldsColor", theme)}
                    />
                </View>
                <AppText2
                    text={item.comment}
                    type={"caption2"}
                    style={{
                        marginTop: styleConstants.sizeM * 0.5,
                        width: screenWidth(72),
                    }}
                />
                {user.role > 2 && (
                    <TouchableOpacity
                        onLongPress={() => {
                            dispatch(
                                notificationActions.deleteContent(
                                    2,
                                    item.id,
                                    item.comment,
                                    item.user_id,
                                ),
                            );
                        }}
                        style={{position: "absolute", right: 10, top: 15}}>
                        <Image source={NewImages.icons.delete} style={globalStyles.smallIcon} />
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
};

export default Comments;
