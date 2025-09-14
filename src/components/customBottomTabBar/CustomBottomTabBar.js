import React, { useState, useEffect } from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Dimensions
} from 'react-native';
import HomeIcon from '../../assets/icons/home4.svg';
import IdeaIcon from '../../assets/icons/idea.svg';
import CategoryIcon from '../../assets/icons/category3.svg';
import OrderIcon from '../../assets/icons/order2.svg';
import CartIcon from '../../assets/icons/cart.svg';
import {
  useNavigation,
  useFocusEffect
} from '@react-navigation/native';
import { cartApi } from '../../mocks/cart';

const {
  width
} = Dimensions.get('window');
const responsiveSize = (size) => (width / 375) * size;

const TABS = [{
  name: 'Home',
  icon: HomeIcon
},
{
  name: 'Idea',
  icon: IdeaIcon
},
{
  name: 'Category',
  icon: CategoryIcon
},
{
  name: 'Order',
  icon: OrderIcon
},
{
  name: 'Cart',
  icon: CartIcon
},
];

const CustomBottomTabBar = ({
  state,
  descriptors
}) => {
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
    <View style={styles.tabBar}>
    {
      state.routes.map((route, index) => {
        if (!TABS.find(tab => tab.name === route.name)) return null;
        const {
          options = {}
        } = descriptors[route?.key] || {};
        const label =
          options.tabBarLabel !== undefined ?
            options.tabBarLabel :
            options.title !== undefined ?
              options.title :
              route.name;

        const isFocused = state.index === index;
        const IconComponent = TABS.find(tab => tab.name === route.name)?.icon;
        const iconColor = isFocused ? '#0BBCB5' : '#888';

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={() => {
              if (!isFocused) {
                navigation.navigate('Main', {
                  screen: route.name
                });
              }
            }}
            style={styles.tab}
            activeOpacity={0.7}
          >
            {IconComponent && (
              <View style={{ position: 'relative' }}>
                <IconComponent width={28} height={28} />
                {route.name === 'Cart' && cartCount > 0 && (
                  <View style={styles.cartBadge}>
                    <Text style={styles.cartBadgeText}>{cartCount}</Text>
                  </View>
                )}
              </View>
            )}
            <Text
              style={[
                styles.label,
                {
                  color: isFocused ? '#0BBCB5' : '#000',
                  fontFamily: isFocused ? 'PlayfairDisplay-Medium' : 'PlayfairDisplay-Regular',
                  fontWeight: isFocused ? '600' : '400',
                },
              ]}
            >
              {label}
            </Text>
          </TouchableOpacity>
        );
      })
    }
    </View>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: responsiveSize(56), // Fixed height for consistency
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderTopWidth: 0.5,
    borderTopColor: '#eee',
    alignItems: 'center',
    justifyContent: 'space-around',
    boxShadow: '0px -2px 4px 0px #B9B9B940',
    // No paddingBottom or marginBottom
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: responsiveSize(12), // Increase vertical padding
  },
  label: {
    fontSize: responsiveSize(13),
    marginTop: responsiveSize(2),
    fontFamily: 'PlayfairDisplay-Regular',
    fontWeight: '400',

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

export default CustomBottomTabBar;