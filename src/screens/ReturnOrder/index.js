import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Text } from '../../components/Theme';
import Header from '../../components/ReturnOrder/Header';
import ProductCard from '../../components/ReturnOrder/ProductCard';
import ExtendTime from '../../components/ReturnOrder/ExtendTime';
import TimelineContent from '../../components/ReturnOrder/Timeline';
import CustomBottomTabBar from '../../components/customBottomTabBar/CustomBottomTabBar';
import { useNavigation } from '@react-navigation/native';
import HeaderSection from '../../components/header/HederSection';
import ReturnModal from '../../components/returnModal/ReturnModal';

const ReturnOrderScreen = () => {
    const navigation = useNavigation();
    const [showReturnModal, setShowReturnModal] = useState(false);

    return (
        <View style={styles.mainContainer}>
            <HeaderSection title="Return" onBack={() => navigation.goBack()} />
            <ScrollView>
                <View style={styles.container}>
                    {/* Order ID */}
                    <Text fontFamily='medium' fontSize='xs' style={styles.orderId}>
                        Order ID- 25745Odfg1345677666bgh
                    </Text>

                    <View style={styles.dividerContainer}>
                        <View style={styles.divider}></View>
                    </View>

                    <ProductCard />
                    <TimelineContent />
                    <ExtendTime />

                    {/* Return Request Button */}
                    <TouchableOpacity style={styles.button} onPress={() => setShowReturnModal(true)}>
                        <Text fontFamily='semiBold' fontSize='sm' style={styles.buttonText}>
                            Return Request
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>

            <ReturnModal
                visible={showReturnModal}
                onClose={() => setShowReturnModal(false)}
            />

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
    mainContainer: {
        flex: 1,
        backgroundColor: '#ECECEC',
    },
    container: {
        flex: 1,
        backgroundColor: '#ffffff',
        marginHorizontal: 11,
        marginTop: 5,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        paddingHorizontal: 10,
    },
    orderId: {
        color: '#888',
        marginVertical: 5,
        paddingTop: 5,
        backgroundColor: '#fff',
        borderRadius: 5,
    },
    dividerContainer: {
        marginHorizontal: -10,
    },
    divider: {
        width: '100%',
        height: 1,
        backgroundColor: '#EEEEEE',
    },
    button: {
        backgroundColor: '#0BBCB5',
        borderRadius: 6,
       
        alignItems: 'center',
        marginBottom: 60,
        marginHorizontal: 11,
        height: 45,
        justifyContent: 'center',
       
    },
    buttonText: {
        color: '#fff',
    }
});

export default ReturnOrderScreen;