import React, {useEffect} from "react";
import Toast from "react-native-toast-message";

import {AEAInput2} from "../../Components";
import BackgroundView from "../../Components/BackgroundView";
import ScreenContainer from "../../Components/ScreenContainer";
import AppText2 from "../../Components/AppText2";
import AEALoader from "../../Components/AEALoader";

const Test = () => {
    useEffect(() => {
        setTimeout(() => {
            Toast.show({
                type: "aea",
                position: "bottom",
                text1: "This is an info message",
            });
        }, 1500);
    }, []);
    return (
        <ScreenContainer style={{flex: 1}}>
            <AEAInput2 placeholder="Enter test text" />
            <BackgroundView
                style={{
                    height: 400,
                    width: "95%",
                    alignSelf: "center",
                    marginTop: 10,
                    padding: 10,
                }}>
                <AppText2 text={"Hey test message"} type={"h1"} />
                <AppText2 text={"Hey test message"} type={"h2"} />
                <AppText2 text={"Hey test message"} type={"h3"} />
                <AppText2 text={"Hey test message"} type={"h4"} />
                <AppText2 text={"Hey test message"} type={"title"} />
                <AppText2 text={"Hey test message"} type={"subTitle"} />
                <AppText2 text={"Hey test message"} type={"textContent1"} />
                <AppText2 text={"Hey test message"} type={"textContent2"} />
                <AppText2 text={"Hey test message"} type={"textContent3"} />
                <AppText2 text={"Hey test message"} type={"description"} />
                <AppText2 text={"Hey test message"} type={"body"} />
                <AppText2 text={"Hey test message"} type={"button"} />
                <AppText2 text={"Hey test message"} type={"caption1"} />
                <AppText2 text={"Hey test message"} type={"caption2"} />
            </BackgroundView>
            <AEALoader />
        </ScreenContainer>
    );
};

export default Test;
