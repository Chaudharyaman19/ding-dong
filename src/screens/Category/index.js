import React, { useState, useEffect } from 'react';
import { View, TouchableOpacity, Image, StyleSheet } from 'react-native';
import CategoryContent from '../../contents/category/CategoryScreen';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { Text as TextTheme } from '../../components/Theme';
import Icon from 'react-native-vector-icons/Ionicons';
import BackIcon from '../../assets/icons/back2.svg';
import HeaderSection from '../../components/header/HederSection';
import { cartApi } from '../../mocks/cart';

const CategoryScreen = () => {
  const navigation = useNavigation();
  const [cartCount, setCartCount] = useState(0);

  // Fetch cart items on mount
  useEffect(() => {
    async function fetchCartItems() {
      try {
        const res = await cartApi.getCartByUserId();
        if (res && res.data && Array.isArray(res.data)) {
          setCartCount(res.data.length);
        }
      } catch (e) {
        console.log('Error fetching cart items:', e);
      }
    }
    fetchCartItems();
  }, []);

  // Refresh cart count when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      async function refreshCartCount() {
        try {
          const res = await cartApi.getCartByUserId();
          if (res && res.data && Array.isArray(res.data)) {
            setCartCount(res.data.length);
          }
        } catch (e) {
          console.log('Error refreshing cart count:', e);
        }
      }
      refreshCartCount();
    }, [])
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <HeaderSection
        title="All Categories"
        onBack={() => navigation.goBack()}
        showCart={true}
        onCartPress={() => navigation.navigate('Cart')}
        cartCount={cartCount}
      />

      <CategoryContent />
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 2,
    borderBottomColor: '#eee',
    marginTop: 35,
    shadowColor: '#000',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  backIcon: {
    resizeMode: 'contain',
  },
  headerTitle: {
    color: '#000',
  },
  cartIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
});

export default CategoryScreen;
