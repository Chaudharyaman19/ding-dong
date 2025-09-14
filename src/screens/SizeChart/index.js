import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import HeaderSection from '../../components/header/HederSection';
import SizeChartTable from '../../components/SizeChartTable';
import CustomBottomTabBar from '../../components/customBottomTabBar/CustomBottomTabBar';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { cartApi } from '../../mocks/cart';

const SizeChart = () => {
    const navigation = useNavigation();
    const [cartCount, setCartCount] = useState(0);

    // Fetch cart items on mount
    useEffect(() => {
        async function fetchCartItems() {
            try {
                const res = await cartApi.getCartByUserId();
                if (res && res.data && Array.isArray(res.data)) {
                    setCartCount(res.data.length);
                }
            } catch (e) {
                console.log('Error fetching cart items:', e);
            }
        }
        fetchCartItems();
    }, []);

    // Refresh cart count when screen comes into focus
    useFocusEffect(
        React.useCallback(() => {
            async function refreshCartCount() {
                try {
                    const res = await cartApi.getCartByUserId();
                    if (res && res.data && Array.isArray(res.data)) {
                        setCartCount(res.data.length);
                    }
                } catch (e) {
                    console.log('Error refreshing cart count:', e);
                }
            }
            refreshCartCount();
        }, [])
    );

    return (
        <View style={styles.container}>
            <HeaderSection
                title="Festive Dress"
                onBack={() => navigation.goBack()}
                showCart={true}
                showHeart={true}
                onCartPress={() => navigation.navigate('Cart')}
                cartCount={cartCount}
            />
            <SizeChartTable />


            <View>
                <CustomBottomTabBar
                    state={{
                        index: 0, // highlight Home, change as needed
                        routes: [
                            { key: 'Home', name: 'Home' },
                            { key: 'Idea', name: 'Idea' },
                            { key: 'Category', name: 'Category' },
                            { key: 'Order', name: 'Order' },
                            { key: 'Cart', name: 'Cart' },
                        ],
                    }}
                    descriptors={{
                        Home: { options: {} },
                        Idea: { options: {} },
                        Category: { options: {} },
                        Order: { options: {} },
                        Cart: { options: {} },
                    }}
                    navigation={navigation}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        // borderRadius: 8,
        // margin: 10,
        // paddingTop: 10,
        flex: 1,
    },
    tabsContainer: {

        flexDirection: 'row',
        borderBottomWidth: 1,
        borderColor: '#eee',
        marginBottom: 10,
        paddingHorizontal: 5,
    },
    tabWrapper: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 8,
        position: 'relative',

    },
    tabText: {
        color: '#888',
        fontSize: 15,
        fontWeight: '400',
    },
    activeTabText: {
        color: '#00bcd4',
        fontWeight: '500',
    },
    activeUnderline: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: -1,
        height: 2,
        backgroundColor: '#00bcd4',
        borderRadius: 2,
    },
    tableContainer: {
        backgroundColor: '#fff',
        borderRadius: 8,
        overflow: 'hidden',
        marginHorizontal: 0,
        marginTop: 0,
        flex: 1,
    },
    tableRowHeader: {
        flexDirection: 'row',
        backgroundColor: '#f7f7f7',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderColor: '#eee',
        paddingHorizontal: 15,
    },
    tableHeaderText: {
        fontWeight: '600',
        fontSize: 15,
        color: '#222',
    },
    tableRow: {
        flexDirection: 'row',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderColor: '#f0f0f0',
        paddingHorizontal: 15,
        backgroundColor: '#fff',
    },
    tableCell: {
        fontSize: 15,
        color: '#222',

    },
    boldText: {
        fontWeight: 'bold',
    },
});

export default SizeChart;