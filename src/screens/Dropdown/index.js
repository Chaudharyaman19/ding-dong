import React from 'react';
import { View, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import DropDownContent from '../../contents/cart/DropDownContent';
import CustomBottomTabBar from '../../components/customBottomTabBar/CustomBottomTabBar';
import { useNavigation } from '@react-navigation/native';




const SelectDeliveryAddress = () => {
    const navigation = useNavigation();
    return (
     <View style={{flex:1}}>
        <DropDownContent/>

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



export default SelectDeliveryAddress;
