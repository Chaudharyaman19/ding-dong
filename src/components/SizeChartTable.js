import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { Text } from './Theme';

const TABS = [
    'Normal Dresses',
    'Kanha / Radha',
    'Police / Army',
];

const NORMAL_SIZE_DATA = [
    { size: '20', age: '0 - 2 Years' },
    
    { size: '24', age: '3 - 4 Years' },
    
    { size: '28', age: '5 - 6 Years' },
    
    { size: '32', age: '7 - 8 Years' },
   
    { size: '36', age: '10 - 12 Years' },
    { size: '38', age: '14 - 16 Years' },
    { size: '40', age: 'Adult', },
];

const KANHA_RADHA_SIZE_DATA = [
    { size: '20', age: '0 - 2 Years' },
    { size: '22', age: '2 - 3 Years' },
    { size: '24', age: '3 - 4 Years' },
    { size: '26', age: '4 - 5 Years' },
    { size: '28', age: '5 - 6 Years' },
    { size: '30', age: '6 - 7 Years' },
    { size: '32', age: '7 - 8 Years' },
    { size: '34', age: '8 - 10 Years' },
    { size: '36', age: '10 - 12 Years' },
    { size: '38/40', age: 'Adult',  },
];

const POLICE_ARMY_SIZE_DATA = [
    { size: '3', age: '2 - 3 Years' },
    { size: '4', age: '3 - 4 Years' },
    { size: '5', age: '4 - 5 Years' },
    { size: '6', age: '5 - 6 Years' },
    { size: '7', age: '6 - 7 Years' },
    { size: '8', age: '7 - 8 Years' },
    { size: '9', age: '8 - 10 Years' },
    { size: '10', age: '10 - 12 Years' },
    { size: '11', age: '12 - 14 Years' },
    { size: '12', age: '14 - 16 Years' },
    { size: '13', age: '16 - 18 Years' },
    { size: '14', age: '18 - 20 Years' },
    { size: '15', age: 'Adult' },
   
];

const SizeChartTable = () => {
    const [activeTab, setActiveTab] = useState(0);
    const windowWidth = Dimensions.get('window').width;

    const getSizeData = () => {
        switch (activeTab) {
            case 0:
                return NORMAL_SIZE_DATA;
            case 1:
                return KANHA_RADHA_SIZE_DATA;
            case 2:
                return POLICE_ARMY_SIZE_DATA;
            default:
                return NORMAL_SIZE_DATA;
        }
    };

    return (
        <ScrollView style={styles.container}>
            {/* Tabs */}
            <View style={styles.tabsContainer}>
                {TABS.map((tab, idx) => (
                    <TouchableOpacity
                        key={tab}
                        style={styles.tabWrapper}
                        onPress={() => setActiveTab(idx)}
                    >
                        <Text
                            fontFamily={idx === activeTab ? 'semiBold' : 'regular'}
                            fontSize={windowWidth < 360 ? 'xxsm' : 'xsm'}
                            style={[
                                styles.tabText,
                                idx === activeTab && styles.activeTabText,
                            ]}
                            numberOfLines={1}
                        >
                            {tab}
                        </Text>
                        {idx === activeTab && <View style={styles.activeUnderline} />}
                    </TouchableOpacity>
                ))}
            </View>

            {/* Table */}
            <View style={styles.tableContainer}>
                {/* Header */}
                <View style={styles.tableRowHeader}>
                    <Text fontFamily='semiBold' fontSize={windowWidth < 360 ? 'xxsm' : 'xsm'} style={[styles.tableHeaderText, { flex: 1 }]}>Size</Text>
                    <Text fontFamily='semiBold' fontSize={windowWidth < 360 ? 'xxsm' : 'xsm'} style={[styles.tableHeaderText, { flex: 2 }]}>Age Group</Text>
                </View>
                {/* Data */}
                <ScrollView>
                    {getSizeData().map((item, idx) => (
                        <View
                            key={item.size}
                            style={[
                                styles.tableRow,
                                idx === getSizeData().length - 1 && {
                                    borderBottomWidth: 0,
                                    backgroundColor: '#fff'
                                },
                            ]}
                        >
                            <Text fontFamily='semiBold' fontSize={windowWidth < 360 ? 'xxsm' : 'sm'}
                                style={[
                                    styles.tableCell,
                                    { flex: 1 },
                                    item.bold && styles.boldText,
                                ]}
                            >
                                {item.size}
                            </Text>
                            <Text fontFamily='medium' fontSize={windowWidth < 360 ? 'xxsm' : 'sm'}
                                style={[
                                    styles.tableCell,
                                    { flex: 2 },
                                    item.bold && styles.ageText,
                                ]}
                            >
                                {item.age}
                            </Text>
                        </View>
                    ))}
                </ScrollView>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        marginHorizontal: '2%',
        marginTop: 5,
        boxShadow: '2.08px 4.15px 8.3px 0px #0000000D',
        borderWidth: 1,
        borderColor: '#F4F4F5',
        borderRadius: 5,
        flex: 1,
    },
    tabsContainer: {
        flexDirection: 'row',
        marginBottom: 10,
        paddingHorizontal: '1%',
    },
    tabWrapper: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 8,
        position: 'relative',
    },
    tabText: {
        color: '#888',
        textAlign: 'center',
    },
    activeTabText: {
        color: '#00bcd4',
    },
    activeUnderline: {
        position: 'absolute',
        left: '10%',
        right: '10%',
        bottom: -1,
        height: 2,
        backgroundColor: '#00bcd4',
        borderRadius: 2,
    },
    tableContainer: {
        backgroundColor: '#fff',
        overflow: 'hidden',
        marginHorizontal: 0,
        marginTop: 0,
    },
    tableRowHeader: {
        flexDirection: 'row',
        backgroundColor: '#f7f7f7',
        height: 47,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: '3%',
        marginBottom: 10,
    },
    tableHeaderText: {
        color: '#000000',
        textAlign: 'center',
    },
    tableRow: {
        flexDirection: 'row',
        paddingVertical: 0,
        marginBottom: 10,
        paddingHorizontal: '3%',
        backgroundColor: '#fff',
    },
    tableCell: {
        color: '#222',
        textAlign: 'center',
    },
    boldText: {
        color: '#000000',
    },
    ageText: {
        color: '#4A4A4A',
    },
});

export default SizeChartTable; 