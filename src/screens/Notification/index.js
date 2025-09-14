import React from 'react';
import Header from '../../components/header/HederSection';
import NotificationCard from '../../components/NotificationCard';
import { View } from 'react-native';
import CustomBottomTabBar from '../../components/customBottomTabBar/CustomBottomTabBar';
import { useNavigation } from '@react-navigation/native';
const Notification = () => {
    const navigation = useNavigation();
    return (
        <View style={{flex:1,backgroundColor:'#fff'}}>
            <Header title="Notifications" onBack={() => navigation.goBack()}/>

            <View style={{flex:1}}>
            <NotificationCard />
            </View>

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

export default Notification;