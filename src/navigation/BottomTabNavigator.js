import React, { useState, useEffect } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/Home';
import IdeaScreen from '../screens/Idea';
import CategoryScreen from '../screens/Category';
import OrderScreen from '../screens/Order';
import CartScreen from '../screens/Cart';
import OutletsScreen from '../screens/Outlets';
import { Text, StatusBar, StyleSheet, Dimensions, Platform, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import HomeIcon from '../assets/icons/home4.svg';
import IdeaIcon from '../assets/icons/idea.svg';
import CategoryIcon from '../assets/icons/category3.svg';
import OrderIcon from '../assets/icons/order2.svg';
import CartIcon from '../assets/icons/cart.svg';
import { FONTS, FONT_WEIGHTS } from '../constants/theme';
import FocusedIdeaIcon from '../assets/icons/idea2.svg';
import FocusedCategoryIcon from '../assets/icons/category4.svg';
import FocusedOrderIcon from '../assets/icons/order4.svg';
import FocusedCartIcon from '../assets/icons/cart5.svg';
import { useSelector, useDispatch } from 'react-redux';
import { fetchCartData } from '../redux/slices/cart';

// Get screen dimensions
const { width } = Dimensions.get('window');

// Calculate responsive sizes based on screen dimensions
const responsiveSize = (size) => {
  const scale = width / 375; // 375 is standard iPhone width
  return size * scale;
};

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
  const { cartCount } = useSelector(state => state.cart);
  const dispatch = useDispatch();

  // Fetch cart data on mount
  useEffect(() => {
    dispatch(fetchCartData());
  }, [dispatch]);

  // Refresh cart data when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      dispatch(fetchCartData());
    }, [dispatch])
  );

  useFocusEffect(() => {
    StatusBar.setBarStyle('dark-content');
    StatusBar.setTranslucent(true);
    StatusBar.setBackgroundColor('transparent');
  });

  return (
    <SafeAreaView style={styles.container} edges={['right', 'bottom', 'left']}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused }) => {
            const iconColor = focused ? '#0BBCB5' : '#888';

            switch (route.name) {
              case 'Home':
                return <HomeIcon width={33} height={36} fill={iconColor} />;
              case 'Idea':
                return focused ?
                  <FocusedIdeaIcon width={28} height={28} /> :
                  <IdeaIcon width={28} height={28} />;
              case 'Category':
                return focused ?
                  <FocusedCategoryIcon width={28} height={28} /> :
                  <CategoryIcon width={28} height={28} />;
              case 'Order':
                return focused ?
                  <FocusedOrderIcon width={28} height={28} /> :
                  <OrderIcon width={28} height={28} />;
              case 'Cart':
                return (
                  <View style={{ position: 'relative' }}>
                    {focused ?
                      <FocusedCartIcon width={28} height={28} /> :
                      <CartIcon width={28} height={28} />
                    }
                    {cartCount > 0 && (
                      <View style={styles.cartBadge}>
                        <Text style={styles.cartBadgeText}>{cartCount.toString()}</Text>
                      </View>
                    )}
                  </View>
                );

              default:
                return null;
            }
          },
          tabBarLabel: ({ focused }) => (
            <Text
              style={[
                styles.label,
                {
                  color: focused ? '#0BBCB5' : '#000',
                  fontFamily: focused ? 'PlayfairDisplay-Bold' : 'PlayfairDisplay-Regular',
                  // marginBottom:5
                  // fontWeight: focused ? '600' : '500'
                }
              ]}
            >
              {route.name || ''}
            </Text>
          ),
          tabBarStyle: styles.tabBar,
          headerShown: false,
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Idea" component={IdeaScreen} />
        <Tab.Screen name="Category" component={CategoryScreen} />
        <Tab.Screen name="Order" component={OrderScreen} />
        <Tab.Screen
          name="Cart"
          component={CartScreen}
          options={{
            tabBarStyle: { display: 'none' }
          }}
        />
      </Tab.Navigator>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    
  },
  
  tabBar: {
    height: responsiveSize(68),
    paddingTop: responsiveSize(2),
    paddingBottom: responsiveSize(12),
    borderTopWidth: 0.5,
    borderTopColor: '#eee',
    backgroundColor: '#fff',
  },
  label: {
    fontSize: responsiveSize(12),
    marginTop: responsiveSize(8),
    fontFamily: 'PlayfairDisplay-Regular',
  },
  cartBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#E53935',
    borderRadius: 10,
    paddingHorizontal: 4,
    paddingVertical: 1,
    minWidth: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
});

export default BottomTabNavigator;