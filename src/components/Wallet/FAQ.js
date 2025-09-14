import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text } from '../../components/Theme';
import Icon from 'react-native-vector-icons/MaterialIcons';

const FAQ = () => {
    const [faqOpen, setFaqOpen] = useState(false);

    return (
        <View style={styles.faqContainer}>
            <TouchableOpacity
                style={styles.faqHeader}
                onPress={() => setFaqOpen(!faqOpen)}
            >
                <Text fontFamily='medium' fontSize='xs' style={styles.faqTitle}>FAQs</Text>
                <Icon name={faqOpen ? 'keyboard-arrow-up' : 'keyboard-arrow-down'} size={24} />
            </TouchableOpacity>
            {faqOpen && (
                <View style={styles.faqContent}>
                    <Text>Here are some frequently asked questions...</Text>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    faqContainer: {
        backgroundColor: '#fff',
        borderRadius: 3,
        margin: 16,
        marginTop: 24,
        // paddingVertical: 16,
        paddingHorizontal: 10,
        borderWidth: 0.5,
        borderColor: '#D4D4D433',
        borderStyle: 'dotted',
        marginBottom: 50,
        boxShadow: '0px 2px 4px 0px #0000001A',
        marginHorizontal: 10,
        height:50,
        justifyContent:'center',


    },
    faqHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        // height:50

    },
    faqTitle: {
    
    },
    faqContent: {
        padding: 8,
        borderTopWidth: 1,
        borderTopColor: '#eee',
    },
});

export default FAQ; 