import React from 'react';
import { View, Image, StyleSheet, TouchableOpacity, FlatList, Dimensions } from 'react-native';
import { Text } from '../../components/Theme';
import PathIcon from '../../assets/icons/Path.svg';

const transactions = [
    {
        id: '1',
        name: 'Reem Sekh',
        time: 'Oct 14, 10:24 AM',
        transactionId: '678756#AC345',
        amount: '$15.00',
        avatar: 'https://randomuser.me/api/portraits/women/1.jpg',
    },
    {
        id: '2',
        name: 'Reem Sekh',
        time: 'Oct 14, 10:24 AM',
        transactionId: '678756#AC345',
        amount: '$15.00',
        avatar: 'https://randomuser.me/api/portraits/women/1.jpg',
    },
    {
        id: '3',
        name: 'Reem Sekh',
        time: 'Oct 14, 10:24 AM',
        transactionId: '678756#AC345',
        amount: '$15.00',
        avatar: 'https://randomuser.me/api/portraits/women/1.jpg',
    },
    {
        id: '4',
        name: 'Reem Sekh',
        time: 'Oct 14, 10:24 AM',
        transactionId: '678756#AC345',
        amount: '$15.00',
        avatar: 'https://randomuser.me/api/portraits/women/1.jpg',
    },
];

const Transactions = () => {
    const windowWidth = Dimensions.get('window').width;
    const isSmallScreen = windowWidth < 360;

    return (
        <View style={styles.section}>
            <View style={styles.sectionHeader}>
                <Text fontFamily='semiBold' fontSize={isSmallScreen ? 'xs' : 'sm'} style={styles.sectionTitle}>Last Transactions</Text>
                <TouchableOpacity>
                    <Text fontFamily='semiBold' fontSize={isSmallScreen ? 'xs' : 'sm'} style={styles.viewAll}>View All</Text>
                </TouchableOpacity>
            </View>
            <FlatList
                data={transactions}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <View style={[styles.transactionRow, isSmallScreen && styles.transactionRowSmall]}>
                        <View style={{ position: 'relative' }}>
                            <Image source={{ uri: item.avatar }} style={[styles.transactionAvatar, isSmallScreen && styles.transactionAvatarSmall]} />
                            <View style={[styles.pathIconWrapper, isSmallScreen && styles.pathIconWrapperSmall]}>
                                <PathIcon width={isSmallScreen ? 8 : 10} height={isSmallScreen ? 8 : 10} />
                            </View>
                        </View>
                        <View style={[styles.transactionInfo, isSmallScreen && styles.transactionInfoSmall]}>
                            <Text fontFamily='regular' fontSize={isSmallScreen ? 'xs' : 'sm'} style={styles.transactionName}>{item.name}</Text>
                            <Text fontFamily='regular' fontSize={isSmallScreen ? 'xxxs' : 'xxs'} style={styles.transactionTime}>{item.time}</Text>
                            <Text fontFamily='regular' fontSize={isSmallScreen ? 'xxxs' : 'xxs'} style={styles.transactionId}>Transaction Id: {item.transactionId}</Text>
                        </View>
                        <Text fontFamily='semiBold' fontSize={isSmallScreen ? 'xs' : 'sm'} style={styles.transactionAmount}>{item.amount}</Text>
                        <View style={styles.dashedLine} />
                    </View>
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    section: {
        paddingHorizontal: '3%',
        marginTop: 8,
        width: '100%',
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
        paddingHorizontal: '2%',
    },
    sectionTitle: {
        marginLeft: 5,
    },
    viewAll: {
        color: '#1ccfc9',
        marginRight: 5,
    },
    transactionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: '3%',
        marginBottom: 8,
        marginHorizontal: -5,
        position: 'relative',
    },
    transactionRowSmall: {
        padding: '2%',
    },
    transactionAvatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
    },
    transactionAvatarSmall: {
        width: 32,
        height: 32,
        borderRadius: 16,
    },
    pathIconWrapper: {
        position: 'absolute',
        bottom: -4,
        right: -4,
        backgroundColor: '#fff',
        borderRadius: 16,
        width: 18,
        height: 18,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    pathIconWrapperSmall: {
        width: 14,
        height: 14,
        borderRadius: 12,
    },
    transactionInfo: {
        flex: 1,
        marginLeft: 20,
    },
    transactionInfoSmall: {
        marginLeft: 12,
    },
    transactionName: {
        marginBottom: 2,
    },
    transactionTime: {
        color: '#888',
        marginBottom: 2,
    },
    transactionId: {
        color: '#000000',
    },
    transactionAmount: {
        color: '#222',
        marginLeft: 8,
    },
    dashedLine: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 0.5,
        borderBottomWidth: 1,
        borderColor: '#EEEEEE',
        borderStyle: 'dashed',
        borderDashPattern: [8, 8],
    },
});

export default Transactions; 