import React, {useState} from "react";
import {TouchableOpacity} from "react-native";

import Tooltip from "react-native-walkthrough-tooltip";

const TooltipContainer = ({children, content}) => {
    const [showTooltip, setShowTooltip] = useState(false);

    return (
        <Tooltip
            onClose={() => setShowTooltip(false)}
            isVisible={showTooltip}
            showChildInTooltip={false}
            placement="bottom"
            childContentSpacing={0}
            displayInsets={{top: 0, left: 0, right: 0, bottom: 0}}
            disableShadow
            contentStyle={{backgroundColor: "transparent"}}
            content={content}>
            <TouchableOpacity onPress={() => setShowTooltip(true)}>{children}</TouchableOpacity>
        </Tooltip>
    );
};

export default TooltipContainer;
