import React from 'react';
import DetailOrder from '../../contents/orderDetail/DetailOrder';
import { View,  } from 'react-native';

const OrderDetail = () => {
    return (
        <View style={{ flex: 1, backgroundColor: '#fff' }}>
        <DetailOrder/>
        </View>
    );
};



export default OrderDetail;