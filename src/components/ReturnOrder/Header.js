import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { Text } from '../Theme';

const Header = () => {
    const navigation = useNavigation();
    return (
        <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
                <Icon name="arrow-back" size={24} color="#000" />
            </TouchableOpacity>
            <Text fontFamily='semiBold' fontSize='lg'  style={styles.headerTitle}>Return </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#E0E0E0',
        paddingBottom: 10,
        paddingHorizontal: 16,
        backgroundColor: '#fff',
        elevation: 5,
        height: 86,
        paddingTop: 26,
    },
    headerTitle: {
        marginLeft: 5,
        marginTop: 4,
        
    }
});

export default Header; 