import React from 'react';
import {ActivityIndicator} from 'react-native';

const Loader = ({style, centered, bottom, color = 'black'}) => {
    function getMarginTop() {
        if (centered) {
            return 220;
        } else if (bottom) {
            return '90%';
        }
        return 0;
    }

    const conditionalStyle = {
        marginTop: getMarginTop(),
    };

    return <ActivityIndicator style={[style, conditionalStyle]} color={color} />;
};

export default Loader;
