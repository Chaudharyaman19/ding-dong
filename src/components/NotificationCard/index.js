import React from 'react';
import { View, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Happy from '../../assets/images/happy.svg';
import { Text } from '../../components/Theme';

const { width } = Dimensions.get('window');

const NotificationCard = () => {
    return (
        <View style={styles.card}>
            <Text fontFamily='regular' fontSize='sm' style={styles.title}>
                <Text fontFamily='regular' fontSize='sm' style={styles.emoji}>🌻✨☺️ </Text>
                What is Happiness?
            </Text>
            <Text fontFamily='regular' fontSize='xs' style={styles.subtitle}>
                getting Flat 60% OFF. Buy trendy looks for your lil ones till 6 PM ................
            </Text>
            <View style={styles.bannerContainer}>
                <Happy width="100%" height="100%" style={styles.banner} />
            </View>
            <View style={styles.footer}>
                <Text fontFamily='regular' fontSize='xs' style={styles.time}>5 hours ago</Text>
                <TouchableOpacity style={styles.deleteBtn} onPress={() => { /* handle delete */ }}>
                    <MaterialCommunityIcons name="trash-can-outline" size={22} color="#888" />
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: '3%',
        marginHorizontal: '2%',
        marginTop: '2%',
        borderWidth: 1,
        borderColor: '#F4F4F5',
        boxShadow: '0px 2px 4px 0px #0000001A',
        width: '96%',
        alignSelf: 'center',
    },
    title: {
        flexWrap: 'wrap',
    },
    emoji: {
        flexWrap: 'wrap',
    },
    subtitle: {
        color: '#222',
        marginBottom: '2%',
        flexWrap: 'wrap',
    },
    bannerContainer: {
        width: '100%',
        aspectRatio: 2.08, // This maintains the original image ratio
        marginVertical: '2%',
    },
    banner: {
        borderRadius: 4,
        width: '100%',
        height: '100%',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: '2%',
        marginTop: '2%',
    },
    time: {
        color: '#888',
    },
    deleteBtn: {
        padding: '1%',
    },
});

export default NotificationCard; 