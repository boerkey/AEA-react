import {StyleSheet} from 'react-native';
import {globalStyles, colors, FULL_SW, SW, SH, FULL_SH} from '../../Helpers';

const componentStyle = StyleSheet.create({
    announcementContainer: {
        marginTop: 8 * SH,
        marginHorizontal: 15 * SW,
        borderWidth: SW,
        borderColor: '#F6E5C3',
        maxHeight: 80 * SH,
        padding: 5 * SH,
    },
    announcementTitle: {
        fontSize: 17 * SW,
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: SH,
    },
    announcementPointsContainer: {
        marginTop: 5 * SH,
        flexDirection: 'row',
        alignItems: 'center',
        borderTopWidth: SW,
        borderColor: '#60312D',
        marginHorizontal: -5 * SW,
    },
    eachIconContainer: {
        marginRight: 15 * SW,
        flexDirection: 'row',
        alignItems: 'center',
    },
    innerContainer: {
        height: FULL_SH,
        width: FULL_SW,
    },
    textContainer: {
        marginTop: 5 * SH,
        padding: 8 * SW,
        width: '95%',
        alignSelf: 'center',
        backgroundColor: colors.transparentGray,
    },
    dateText: {
        fontSize: 10 * SW,
        textAlign: 'right',
    },
});

const styles = {...componentStyle, ...globalStyles};

export default styles;
