import React, {useEffect, useState} from "react";
import {ScrollView, View} from "react-native";

import {useSelector} from "react-redux";
import {useRoute} from "@react-navigation/native";

import {aeaAxios, globalStyles, screenWidth, styleConstants, SW} from "../../Helpers";
import {lang, NewImages} from "../../Assets";
import {AppText2, Avatar, Header2, ScreenContainer, Prompt2} from "../../Components";
import {getThemeColor, showToast} from "../../Helpers/globalFunctions";
import Comments from "./Comments";

const EpigraphDetails = () => {
    const route = useRoute();
    const epigraphId = route.params.epigraphId;
    const theme = useSelector(state => state.uiReducer.theme);
    const user = useSelector(state => state.authReducer.user);

    const [epigraphDetail, setEpigraphDetail] = useState({});
    const [epigraphComments, setEpigraphComments] = useState([]);
    const [showCommentPrompt, setShowCommentPrompt] = useState(false);

    useEffect(() => {
        getEpigraphDetail(1);
    }, []);

    function getEpigraphDetail(isRefresh) {
        aeaAxios
            .get("get_epigraph_detail", {
                params: {
                    token: user.login_token,
                    id: epigraphId,
                    user_id: user.id,
                    is_refresh: isRefresh,
                },
            })
            .then(res => {
                setEpigraphDetail(res.data.epigraph);
                setEpigraphComments(res.data.epigraph_comments);
            })
            .catch(e => console.warn(e));
    }

    function sendComment(comment) {
        if (comment.length < 5) {
            return showToast(lang[user.lang].epigraphDetailModal.commentLength);
        }
        aeaAxios
            .post("comment_epigraph", {
                epigraph_id: epigraphId,
                comment,
                user_id: user.id,
            })
            .then(res => {
                showToast(res.data.result);
                getEpigraphDetail();
            })
            .catch(e => console.warn(e));
    }

    return (
        <ScreenContainer>
            <Header2
                title={epigraphDetail?.title}
                rightIcon
                rightsource={NewImages.themeIcons[theme].letter}
                onRight={() => setShowCommentPrompt(true)}
            />
            <View>
                <View style={{padding: styleConstants.primaryGap}}>
                    <View style={{alignItems: "center"}}>
                        <Avatar source={epigraphDetail.img_url} size={130} />
                        <AppText2
                            text={epigraphDetail.user_name}
                            style={{marginTop: styleConstants.sizeM}}
                        />
                        <AppText2
                            text={`${lang[user.lang].epigraphDetailModal.date}: ${
                                epigraphDetail.date
                            }`}
                            style={{marginTop: styleConstants.sizeM}}
                        />
                        <View
                            style={[
                                globalStyles.flexRowSpaceBetween,
                                {marginTop: styleConstants.primaryGap, width: screenWidth(85)},
                            ]}>
                            <View style={{alignItems: "center"}}>
                                <AppText2 text={epigraphDetail.duration + "h"} fontSize={20} />
                                <AppText2
                                    text={`${lang[user.lang].epigraphDetailModal.duration}`}
                                    style={{marginTop: 4}}
                                />
                            </View>
                            <View style={{alignItems: "center"}}>
                                <AppText2 text={epigraphDetail.point} fontSize={20} />
                                <AppText2
                                    text={`${lang[user.lang].epigraphDetailModal.point}`}
                                    style={{marginTop: 4}}
                                />
                            </View>
                            <View style={{alignItems: "center"}}>
                                <AppText2 text={epigraphDetail.comment_count} fontSize={20} />
                                <AppText2
                                    text={`${lang[user.lang].epigraphDetailModal.commentCount}`}
                                    style={{marginTop: 4}}
                                />
                            </View>
                            <View style={{alignItems: "center"}}>
                                <AppText2 text={epigraphDetail.view_count} fontSize={20} />
                                <AppText2
                                    text={`${lang[user.lang].epigraphDetailModal.viewCount}`}
                                    style={{marginTop: 4}}
                                />
                            </View>
                        </View>

                        <View
                            style={{
                                backgroundColor: getThemeColor("mainBackground", theme),
                                padding: styleConstants.sizeM,
                                marginTop: styleConstants.sizeM,
                                borderRadius: styleConstants.borderRadiusXLarge,
                                width: "100%",
                                minHeight: 50,
                                maxHeight: 250,
                            }}>
                            <AppText2 text={epigraphDetail.title} centered />
                            <ScrollView>
                                <AppText2
                                    text={epigraphDetail.text}
                                    style={{marginTop: styleConstants.sizeM}}
                                    type={"textContent2"}
                                />
                            </ScrollView>
                        </View>
                        <AppText2
                            text={`${lang[user.lang].epigraphDetailModal.commentCount}`}
                            style={{marginVertical: styleConstants.sizeM}}
                            fontSize={14}
                        />
                        <Comments comments={epigraphComments} />
                    </View>
                </View>
            </View>
            <Prompt2
                multiline={true}
                onPress={sendComment}
                placeholder={lang[user.lang].epigraphDetailModal.typeYourComment}
                buttonText={lang[user.lang].epigraphDetailModal.share}
                maxLength={140}
                visible={showCommentPrompt}
                onClose={() => setShowCommentPrompt(false)}
            />
        </ScreenContainer>
    );
};

export default EpigraphDetails;
