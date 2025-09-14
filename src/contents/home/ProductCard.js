// components/ProductCard.js
import React, { useState, useEffect } from 'react';
import { View, Image, TouchableOpacity, StyleSheet, Dimensions, Platform } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Text as TextTheme } from '../../components/Theme';
import CartIcon from '../../assets/icons/cart-light.svg'
import HeartIcon from '../../assets/icons/heart2.svg'
import {API_URL_CONFIG} from "../../config/env"
import { useNavigation } from '@react-navigation/native';
import { cartApi } from '../../mocks/cart';
import Toast from 'react-native-toast-message';
import { getRandomNumber } from '../../lib/utils';


const { width } = Dimensions.get('window');
const responsiveSize = (size) => (width / 375) * size;

const ProductCard = ({ image, item }) => {

  // console.log("item", item)
  const navigation = useNavigation();
  const [isInCart, setIsInCart] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);


  // Check if item is in cart on component mount
  useEffect(() => {
    checkIfInCart();
  }, [item]);

  const checkIfInCart = async () => {
    try {
      const res = await cartApi.getCartByUserId();
      if (res && res.data && Array.isArray(res.data)) {
        const cartItemIds = res.data.map(cartItem => 
          cartItem.productId?._id || cartItem.productId || cartItem._id || cartItem.id
        );
        setIsInCart(cartItemIds.includes(item._id || item.id));
      }
    } catch (error) {
      console.log('Error checking cart status:', error);
    }
  };

  const handleAddToCart = async () => {
    if (isInCart || isAddingToCart) return;
    setIsAddingToCart(true);
    
    // Replace these with actual values from item or context
    const shopkeeperId = item?.shopkeeperId || item?.shopKeeperId || '';
    const merchantShopId = item?.merchantShopId || item?.shopId || '';
    const productId = item?._id || item?.id || '';
    const quantity = 1;
    const productNotes = '';
    const addons = [];
    
    try {
      const res = await cartApi.addToCart({ 
        shopkeeperId, 
        merchantShopId, 
        productId, 
        quantity, 
        productNotes, 
        addons
      });
      // console.log('🔍 Cart API response:', res);
      
      if (res && res.success) {
        // console.log('🔍 Success - adding to cart');
        setIsInCart(true);
        
        // Show success toast
        Toast.show({
          type: 'success',
          text1: 'Product added to cart successfully!'
        });
      } else {
        // console.log('🔍 Failed to add to cart:', res?.error?.msg);
        
        // Show error toast
        Toast.show({
          type: 'error',
          text1: res?.error?.msg || 'Failed to add product to cart'
        });
      }
    } catch (error) {
      console.log('🔍 Error adding to cart:', error);
      
      // Show error toast
      Toast.show({
        type: 'error',
        text1: 'Error adding product to cart. Please try again.'
      });
    } finally {
      setIsAddingToCart(false);
    }
  };


  return (
    <>
      <TouchableOpacity onPress={() => navigation.navigate('RentScreen', { product: item })}>
        <View style={styles.card} >
          <TouchableOpacity style={styles.heartIcon}>
            <HeartIcon />
          </TouchableOpacity>
          <Image
            source={{
              uri:
                `${API_URL_CONFIG}/uploads/products/${item?.mainImage || item?.product_id?.mainImage}`
            }}
            style={styles.image}
            resizeMode="cover"
          />
          <TextTheme fontFamily="semiBold" fontSize="sm" style={styles.title}>{item?.title || item?.product_id?.title || 'Summer Outfit'}</TextTheme>
          <View style={styles.priceRow}>
            <TextTheme fontFamily="medium" style={styles.price}>
              ₹{
                item?.costPerItem
                  ? (String(item.costPerItem).endsWith('.0') || String(item.costPerItem).endsWith('.00')
                      ? item.costPerItem
                      : `${item.costPerItem}.00`)
                  : '899.00'
              }
            </TextTheme>
            <TextTheme fontFamily="medium" fontSize="xs" style={styles.oldPrice}>
              ₹{
                item?.regularPrice
                  ? (String(item.regularPrice).endsWith('.0') || String(item.regularPrice).endsWith('.00')
                      ? item.regularPrice
                      : `${item.regularPrice}.00`)
                  : '1199.00'
              }
            </TextTheme>
          </View>
          <View style={styles.bottomRow}>
            <View style={styles.rating}>
              <View style={styles.ratingText}>
                <Icon name="star" size={responsiveSize(10)} color="#fff" />
                <TextTheme fontFamily="semiBold" style={styles.ratingNumber}>4.5</TextTheme>
              </View>
              <TextTheme fontFamily="regular" style={styles.reviewText}>{getRandomNumber() || 0}</TextTheme>
            </View>
            <TouchableOpacity 
              style={[
                styles.cartButton,
                isInCart && styles.cartButtonAdded,
                isAddingToCart && styles.cartButtonLoading
              ]}
              onPress={handleAddToCart}
              disabled={isAddingToCart}
            >
              <CartIcon />
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
      

    </>
  );
};

const styles = StyleSheet.create({
  card: {
    width: responsiveSize(134),
    marginRight: responsiveSize(7),
    padding: responsiveSize(10),
    backgroundColor: '#fff',
    borderRadius: responsiveSize(12),
    position: 'relative',
    borderWidth: 1,
    borderColor: '#D8D8D8'
  },
  image: {
    width: '100%',
    height: responsiveSize(122),
    borderRadius: responsiveSize(10),
    boxShadow: '4px 3px 3px 0px #00000040'
  },
  title: {
    marginTop: responsiveSize(8),
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  price: {
    color: '#000',
    fontSize: responsiveSize(13)
  },
  oldPrice: {
    marginLeft: responsiveSize(8),
    textDecorationLine: 'line-through',
    color: '#999',
  },
  bottomRow: {
    marginTop: responsiveSize(5),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    backgroundColor: '#056C47',
    borderRadius: responsiveSize(3),
    flexDirection: 'row',
    alignItems: 'center',
    gap: responsiveSize(3),
    // width: responsiveSize(33),
    height: responsiveSize(20),
    justifyContent: 'center',
    paddingHorizontal: responsiveSize(5)
  },
  ratingNumber: {
    color: '#fff',
    fontSize: responsiveSize(10),
    marginTop: responsiveSize(2)
  },
  reviewText: {
    marginLeft: responsiveSize(4),
    color: '#95989A',
    fontSize: responsiveSize(10),
    paddingTop: responsiveSize(8),
    lineHeight: responsiveSize(9)
  },
  heartIcon: {
    position: 'absolute',
    right: responsiveSize(5),
    top: responsiveSize(5),
    zIndex: 2,
    backgroundColor: '#fff',
    borderRadius: responsiveSize(15),
    height: responsiveSize(28),
    width: responsiveSize(28),
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: responsiveSize(2),
        },
        shadowOpacity: 0.25,
        shadowRadius: responsiveSize(3.84),
      },
      android: {
        elevation: 2,
      },
    }),
  },
  cartButton: {
    backgroundColor: '#0cb8b6',
    borderBottomEndRadius: responsiveSize(10),
    position: 'absolute',
    right: responsiveSize(-10),
    bottom: responsiveSize(-10),
    borderTopLeftRadius: responsiveSize(3),
    width: responsiveSize(34),
    height: responsiveSize(27),
    justifyContent: 'center',
    alignItems: 'center'
  },
  cartButtonAdded: {
    backgroundColor: '#6C7278', // Grey background when item is in cart
  },
  cartButtonLoading: {
    backgroundColor: '#0A9A94', // Slightly darker when loading
    opacity: 0.7,
  }
});

export default ProductCard;
