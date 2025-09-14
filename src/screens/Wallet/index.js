import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import HeaderSection from '../../components/header/HederSection';
import Banner from '../../components/Wallet/Banner';
import Transactions from '../../components/Wallet/Transactions';
import CustomBottomTabBar from '../../components/customBottomTabBar/CustomBottomTabBar';
import { useNavigation } from '@react-navigation/native';
const WalletScreen = () => {
    const navigation = useNavigation();
    return (
        <View style={styles.container}>
            <HeaderSection title="Wallet" onBack={() => navigation.goBack()}/>
            <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollViewContent}>
                <Banner />

                <View style={{ backgroundColor: '#fff', borderBottomWidth: 1 , borderColor: '#EEEEEE', marginTop: 20 }} />

                <Transactions />

                <View style={{ backgroundColor: '#fff', borderBottomWidth: 1 , borderColor: '#EEEEEE', marginTop: 20 }} />

            </ScrollView>

            <View >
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
        flex: 1,
        backgroundColor: '#fff',
    },
    scrollView: {
        flex: 1,
        marginTop: 10,
    },
    scrollViewContent: {
        flexGrow: 1,
    },
});

export default WalletScreen;

