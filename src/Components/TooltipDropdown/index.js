import React, {useState} from "react";
import {TouchableOpacity} from "react-native";

import Tooltip from "react-native-walkthrough-tooltip";

import {AEADropdown} from "../index";
import tr from "../../Assets/languages/tr";

const TooltipDropdown = ({
    children,
    options = [],
    selectedIndex = 0,
    onSelect,
    paddingHorizontal = 6,
    dropdownWidth,
    dropdownHeight,
    onIconPress,
    itemsCentered,
    onToolTipVisibilityChange,
    childContentSpacing = 0,
    showDropdownIcons,
}) => {
    const [showTooltip, setShowTooltip] = useState(false);

    return (
        <Tooltip
            onClose={() => {
                setShowTooltip(false);
                onToolTipVisibilityChange && onToolTipVisibilityChange(false);
            }}
            isVisible={showTooltip}
            showChildInTooltip={false}
            placement="bottom"
            childContentSpacing={childContentSpacing}
            displayInsets={{top: 0, left: 0, right: 0, bottom: 0}}
            disableShadow
            contentStyle={{backgroundColor: "transparent", width: "auto", height: "auto"}}
            content={
                <AEADropdown
                    showIcons={showDropdownIcons}
                    itemsCentered={itemsCentered}
                    width={dropdownWidth}
                    height={dropdownHeight}
                    options={options}
                    selectedIndex={selectedIndex}
                    onSelect={(index, item) => {
                        setShowTooltip(false);
                        onSelect(index, item);
                    }}
                    onIconPress={(index, item) => {
                        setShowTooltip(false);
                        onIconPress(index, item);
                    }}
                />
            }>
            <TouchableOpacity
                disabled={options.length === 0}
                onPress={() => {
                    setShowTooltip(true);
                    onToolTipVisibilityChange && onToolTipVisibilityChange(true);
                }}
                style={{paddingHorizontal}}>
                {children}
            </TouchableOpacity>
        </Tooltip>
    );
};
export default TooltipDropdown;
