import React from 'react';
import {View} from 'react-native';

import {colors} from '../../Helpers';

const StatusIndicator = ({status = 0, size = 20}) => {
    function getColor() {
        switch (status) {
            case 0:
                return colors.transparentGray;
            case 1:
                return colors.transparentGreen;
            case 2:
                return colors.transparentRed;
        }
    }
    return (
        <View
            style={{
                alignSelf: 'center',
                width: size,
                height: size,
                borderRadius: size / 2,
                backgroundColor: getColor(),
            }}
        />
    );
};

export default StatusIndicator;
