import React from "react";
import {Image, TouchableOpacity, View} from "react-native";

import {useDispatch, useSelector} from "react-redux";

import {globalStyles, screenWidth, styleConstants} from "../../Helpers";
import {getThemeColor} from "../../Helpers/globalFunctions";
import {AppText2, Avatar} from "../index";
import {NewImages} from "../../Assets";
import {notificationActions} from "../../Redux/Actions";

const ProfileCommentItem = ({item, index, onCommentDelete}) => {
    const dispatch = useDispatch();
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);
    const {
        ago,
        info: {comment, user_name, img_url, id, user_id},
    } = item;
    return (
        <View
            style={{
                paddingVertical: styleConstants.sizeM,
                paddingHorizontal: styleConstants.primaryGap,
                backgroundColor: getThemeColor("mainBackground", theme),
                width: "100%",
                height: 80,
                marginBottom: styleConstants.sizeM,
                borderRadius: 20,
                flexDirection: "row",
            }}>
            <Avatar source={img_url} size={60} />
            <View style={{marginLeft: 10}}>
                <View
                    style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center",
                        width: screenWidth(60),
                    }}>
                    <AppText2
                        text={user_name}
                        type={"body"}
                        color={getThemeColor("nameTextInput", theme)}
                    />
                    <View style={globalStyles.flexRow}>
                        <AppText2
                            text={ago}
                            type={"caption1"}
                            color={getThemeColor("textFieldsColor", theme)}
                        />
                        {user?.role > 2 && (
                            <TouchableOpacity
                                onLongPress={() => {
                                    dispatch(
                                        notificationActions.deleteContent(3, id, comment, user_id),
                                    );
                                    onCommentDelete(id);
                                }}>
                                <Image
                                    source={NewImages.icons.delete}
                                    style={{width: 15, height: 15, marginLeft: 5}}
                                />
                            </TouchableOpacity>
                        )}
                    </View>
                </View>
                <AppText2
                    text={comment}
                    type={"caption2"}
                    style={{marginTop: 5, width: screenWidth(60)}}
                />
            </View>
        </View>
    );
};

export default ProfileCommentItem;
