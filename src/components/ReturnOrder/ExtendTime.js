import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Text } from '../Theme';

const { width } = Dimensions.get('window');

const ExtendTime = () => {
    return (
        <View style={styles.extendBox}>
            <View style={styles.extendBox2}>
                <Icon name="calendar-today" size={14} color="#00B2B2" />
                <Text fontFamily='semiBold' fontSize='xs' style={styles.extendTitle}>Extend Time</Text>
            </View>
            <View style={styles.contentContainer}>
                <View style={styles.dateContainer}>
                    <Text fontFamily='medium' fontSize='xsm' style={styles.extendLabel}>Rent Duration:</Text>
                    <View style={styles.dateWrapper}>
                        <View style={styles.dateBox}>
                            <Text fontFamily='medium' fontSize='xsm' style={styles.dateText}>09-05-2025</Text>
                        </View>
                        <Text fontFamily='regular' fontSize='xxs' style={styles.timeText}>12:34 PM</Text>
                    </View>
                </View>
                <View style={styles.dateContainer}>
                    <Text fontFamily='medium' fontSize='xsm' style={styles.extendLabel}>Extend Duration:</Text>
                    <View style={styles.dateWrapper}>
                        <View style={styles.dateBox}>
                            <Text fontFamily='medium' fontSize='xsm' style={styles.dateText}>09-05-2025 <Icon name="calendar-today" size={10} color="#00B2B2" style={styles.calendarIcon} /></Text>
                        </View>
                        <Text fontFamily='regular' fontSize='xxs' style={styles.timeText}>12:34 PM</Text>
                    </View>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    extendBox: {
        borderRadius: 10,
        padding: width * 0.04,
        marginBottom: 20,
        backgroundColor: '#F9F9F9',
        marginTop: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        width: '100%'
    },
    extendBox2: {
        flexDirection: 'row',
        gap: 10,
        alignItems: 'center',
        marginBottom: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#E0E0E0',
        paddingBottom: 10,
        marginHorizontal: -12,
        paddingHorizontal: 12,
        flex: 1
    },
    contentContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: width * 0.02
    },
    dateContainer: {
        flex: 1,
        minWidth: width * 0.4
    },
    dateWrapper: {
        flexDirection: 'row',
        gap: 5,
        marginTop: 5,
        alignItems: 'center',
        flexWrap: 'wrap'
    },
    dateBox: {
        borderRadius: 8,
        justifyContent: 'center',
        height: 21,
    },
    dateText: {
        color: '#222',
        backgroundColor: '#EEEEEE',
        borderRadius: 3,
        paddingHorizontal: 5
    },
    timeText: {
        color: '#888'
    },
    calendarIcon: {
        marginLeft: 4,
        marginTop: 8
    },
    extendTitle: {
        marginTop: 4,
    },
    extendLabel: {
        color: '#888',
    }
});

export default ExtendTime; 