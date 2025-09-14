import React from 'react';
import { View, Text } from 'react-native';
import OrderContent from '../../contents/order/OrderContent';
const OrderScreen = () => {
  return (
    <View style={{ flex: 1,backgroundColor:'#fff' }}>
      <OrderContent />
    </View>
  );
};

export default OrderScreen;
