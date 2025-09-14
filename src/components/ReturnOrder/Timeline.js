import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Text } from '../Theme';
import TickIcon from '../../assets/icons/ordertick.svg';

const TimelineLine = () => (
    <View style={styles.timelineLine} />
);

const TimelineItem = ({ icon, color, title, subtitle, showLine = true }) => (
    <View style={styles.timelineItem}>
        <View style={styles.iconContainer}>
            <TickIcon width={26} height={26} color={color} style={styles.timelineIcon} />
            {showLine && <TimelineLine />}
        </View>
        <View style={styles.contentContainer}>
            <Text fontFamily='regular' fontSize={styles.timelineTitle} style={styles.timelineTitle}>{title}</Text>
            {typeof subtitle === 'string' ? (
                <Text fontFamily='light' fontSize={styles.timelineSubtitle} style={styles.timelineSubtitle}>{subtitle}</Text>
            ) : (
                subtitle
            )}
        </View>
    </View>
);

const TimelineContent = () => {
    return (
        <View style={styles.timeline}>
            <TimelineItem
                icon="check-circle"
                color="#27ae60"
                title="Order Confirmed"
                subtitle="12:45 PM | September 09may, 2018"
            />
            <TimelineItem
                icon="check-circle"
                color="#27ae60"
                title="Product Delivered"
                subtitle="12:45 PM | September 12may, 2018"
            />
            <TimelineItem
                icon="check-circle"
                color="#bdbdbd"
                title="Rent Duration"
                subtitle={
                    <>
                        <Text fontFamily='light' fontSize={styles.timelineText} style={styles.timelineText}>📅 From: September 09, 2018</Text>
                        <Text fontFamily='light' fontSize={styles.timelineText} style={styles.timelineText}>📅 To: 12may, 2018</Text>
                        <Text fontFamily='light' fontSize={styles.timelineText} style={styles.timelineText}>🕒 Total Duration: 4 days</Text>
                    </>
                }
            />
            <TimelineItem
                icon="check-circle"
                color="#bdbdbd"
                title="Expected Return"
                subtitle="12:45 PM | September 12may, 2018"
                showLine={false}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    timeline: {
        backgroundColor: '#fff',
        width: '100%',
        paddingHorizontal: '4%',
    },
    timelineItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 0,
        marginTop: 8,
        width: '100%',
    },
    iconContainer: {
        alignItems: 'center',
        marginRight: '3%',
        position: 'relative',
        width: '10%',
    },
    timelineIcon: {
        marginTop: 2,
        zIndex: 1,
        width: 26,
        height: 26,
    },
    contentContainer: {
        flex: 1,
        paddingTop: 2,
        width: '87%',
    },
    timelineTitle: {
        fontSize: Math.min(14, Dimensions.get('window').width * 0.035),
    },
    timelineSubtitle: {
        color: '#888',
        fontSize: Math.min(12, Dimensions.get('window').width * 0.03),
    },
    timelineText: {
        color: '#888',
        fontSize: Math.min(12, Dimensions.get('window').width * 0.03),
        marginVertical: 1,
    },
    timelineLine: {
        position: 'absolute',
        width: 1,
        height: '100%',
        borderStyle: 'dashed',
        borderLeftWidth: 1,
        borderColor: '#686868',
        top: 28,
        left: 13,
        marginVertical: 2,
        borderDashPattern: [2, 2]
    },
});

export default TimelineContent; 