import React from 'react'
import ReturnPolicyContent from '../../contents/returnPolicy/ReturnPolicyContent'
import { View } from 'react-native';

const ReturnPolicy = () => {
  return (
   <View style={{flex:1,backgroundColor:'#fff'}}>
    <ReturnPolicyContent/>
   </View>
  )
}

export default ReturnPolicy;