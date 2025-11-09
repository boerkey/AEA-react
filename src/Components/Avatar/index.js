import React from "react";
import {Image, Touchable, TouchableOpacity} from "react-native";

import FastImage from "react-native-fast-image";

import {globalFunctions} from "../../Helpers";
import {NewImages} from "../../Assets";
import {getEmpireImage, getThemeColor} from "../../Helpers/globalFunctions";
import TooltipContainer from "../TooltipContainer";
import LeagueDetails from "./LeagueDetails";
import {useSelector} from "react-redux";

const Avatar = ({
    source,
    empireId,
    empireImage,
    size = 130,
    otherSizes = size * 0.55,
    league = 0,
    showLeagueDetails = true,
    onPress,
    onLongPress,
    style,
    showEmpire = false,
    showBorders,
    showBackgroundColor,
    ignoreGetImage,
    resizeMode = "cover",
    children,
}) => {
    const theme = useSelector(state => state.uiReducer.theme);
    return (
        <TouchableOpacity
            onPress={onPress}
            onLongPress={onLongPress}
            style={{width: size, height: size}}>
            <FastImage
                resizeMode={resizeMode}
                style={[
                    {
                        width: size,
                        height: size,
                        borderRadius: !showEmpire && empireId ? 0 : size,
                        borderWidth: showBorders ? 2 : 0,
                        borderColor: getThemeColor("primary", theme),
                    },
                    style,
                ]}
                source={
                    !showEmpire && empireId
                        ? getEmpireImage(empireId, empireImage)
                        : ignoreGetImage
                        ? source
                        : globalFunctions.getImageUrl(source)
                }
            />
            {league > 0 && (
                <TooltipContainer
                    content={showLeagueDetails ? <LeagueDetails /> : <></>}
                    children={
                        <Image
                            source={NewImages.leagues[league]}
                            style={{
                                width: otherSizes,
                                height: otherSizes,
                                position: "absolute",
                                bottom: -otherSizes * 0.04,
                                right: -otherSizes * 0.15,
                                backgroundColor: showBackgroundColor ? "#282828" : "transparent",
                                borderRadius: 30,
                                borderWidth: showBorders ? 1 : 0,
                                borderColor: getThemeColor("primary", theme),
                            }}
                        />
                    }
                />
            )}
            {showEmpire && (
                <Image
                    source={getEmpireImage(empireId, empireImage)}
                    style={{
                        width: otherSizes,
                        height: otherSizes,
                        position: "absolute",
                        top: -otherSizes * 0.04,
                        right: -otherSizes * 0.15,
                        backgroundColor: showBackgroundColor ? "#282828" : "transparent",
                        borderRadius: 30,
                        borderWidth: showBorders ? 1 : 0,
                        borderColor: getThemeColor("primary", theme),
                    }}
                />
            )}
            {children}
        </TouchableOpacity>
    );
};

export default Avatar;
