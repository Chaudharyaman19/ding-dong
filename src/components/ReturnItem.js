import React from 'react';
import { View, StyleSheet, Image, TouchableOpacity, Dimensions } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Text } from './Theme';
import ReturnIcon from '../assets/icons/return.svg';

const { width } = Dimensions.get('window');
const scale = width / 375; // Using 375 as base width (iPhone standard)

const normalize = (size) => {
  return Math.round(scale * size);
};

const StarRating = ({ rating }) => (
  <View style={{ flexDirection: 'row', marginVertical: normalize(2) }}>
    {[1, 2, 3, 4, 5].map(i => (
      <Icon
        key={i}
        name="star"
        size={normalize(19)}
        color={i <= rating ? '#FFD700' : '#E0E0E0'}
        style={{ marginRight: normalize(6) }}
      />
    ))}
  </View>
);

const ReturnItem = ({ item, onPress }) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <Image source={item.image} style={styles.image} />
      <View style={{ flex: 1, marginLeft: normalize(10) }}>
        <Text fontSize="xs" fontFamily='medium' style={styles.deliveredText}>
          Delivered on {item.deliveryDate}
        </Text>
        {/* <Text fontSize="xs" fontFamily='regular' style={styles.returnTillText}>
          Return till {item.returnTill}
        </Text> */}
        <Text
          fontSize="xsm"
          fontFamily='medium'
          style={styles.productName}
          numberOfLines={1}
        >
          {item.productName}
        </Text>
        <Text fontSize="xs" fontFamily='medium' style={styles.productType}>
          Product: <Text fontFamily="medium" fontSize="xs" style={{ color: '#0BBCB5' }}>{item.productType}</Text>
        </Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View>
            <StarRating rating={item.rating} />
            <Text fontSize="xxs" fontFamily='medium' style={styles.rateProduct}>
              Rate this product now
            </Text>
          </View>
          <View>
            <TouchableOpacity style={styles.returnButton}>
              <ReturnIcon size={normalize(20)} color="#0000" />
              <Text fontSize="xxs" fontFamily='medium' style={styles.returnText}>Return</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginHorizontal: normalize(8),
    marginVertical: normalize(3),
    borderRadius: normalize(12),
    borderWidth: 1,
    borderColor: '#F4F4F5',
    padding: normalize(8),
    alignItems: 'flex-start',
    boxShadow: "2.15px 4.31px 8.62px 0px #0000000D",
  },
  image: { 
    width: normalize(86), 
    height: normalize(105.5), 
    borderRadius: normalize(4) ,
  
  },
  deliveredText: { 
    color: '#000000',
    marginBottom: normalize(2)
  },
  returnTillText: { 
    color: '#888',
    marginBottom: normalize(2)
  },
  productName: { 
    color: '#6C7278',
    // marginBottom: normalize(2)
  },
  productType: { 
    color: '#888',
    // marginBottom: normalize(2)
  },
  returnButton: {
    marginTop: normalize(20),
    marginRight: normalize(5),
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(2),
  },
  returnText: { 
    color: '#000000',
    marginLeft: normalize(2)
  },
  rateProduct: { 
    color: '#000000',
    // marginTop: normalize(2)
  },
});

export default ReturnItem; 