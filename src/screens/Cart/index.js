import React from 'react';
import { View, Text } from 'react-native';
import CartContent from '../../contents/cart/CartContent';

const CartScreen = () => {
  return (
    <View style={{ flex: 1,backgroundColor:'#fff' }}>
      <CartContent/>
    </View>
  );
};

export default CartScreen;
