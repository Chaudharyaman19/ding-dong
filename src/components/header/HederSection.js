import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons'; // or Ionicons, etc.
import BackIcon from '../../assets/icons/back2.svg';
import CartIcon from '../../assets/icons/cart.svg';
import HeartIcon from '../../assets/icons/heart.svg';
import { Text } from '../Theme';

const HeaderSection = ({
  title,
  onBack,
  showCart = false,
  showHeart = false,
  onCartPress,
  cartCount = 0,
  rightContent = null,
  itemCount = false,
}) => {
  return (
    <View style={styles.header}>
      {/* Back Button */}
      <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
        <TouchableOpacity onPress={onBack} style={styles.iconButton}>
          <BackIcon width={24} height={24} style={styles.backIcon} />
        </TouchableOpacity>
        {/* Title */}
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text fontFamily='semiBold' fontSize='lg' style={styles.title}>{title} </Text>
          {itemCount && (
            <Text fontFamily='regular' fontSize='xs' style={styles.itemCount}>(12 items)</Text>
          )}
        </View>
      </View>

      {/* Right Side: Cart or custom content */}
      <View style={styles.rightContainer}>
        {showHeart && (
          <TouchableOpacity style={styles.iconButton}>
            <HeartIcon width={24} height={24} style={styles.backIcon} />
          </TouchableOpacity>
        )}
        {showCart && (
          <TouchableOpacity onPress={onCartPress} style={[styles.iconButton, { marginLeft: 5 }]}>
            <CartIcon width={25} height={25} style={styles.backIcon} />
            {cartCount > 0 && (
              <View style={styles.cartBadge}>
                <Text fontFamily='semiBold' fontSize='sm' style={styles.cartBadgeText}>{cartCount.toString()}</Text>
              </View>
            )}
          </TouchableOpacity>
        )}
        {rightContent}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    height: 75,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    backgroundColor: '#fff',
    justifyContent: 'space-between',
    paddingTop: 25,
    boxShadow: '0px 2px 2px 0px #00000040',
    zIndex: 1000

  },
  iconButton: {

  },
  title: {
    textAlign: 'center',
    color: '#000',
    lineHeight: 18
  },
  rightContainer: {
    minWidth: 32,
    alignItems: 'flex-end',
    flexDirection: 'row',
    gap: 5,
  },
  cartBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
    backgroundColor: '#E53935',
    borderRadius: 8,
    paddingHorizontal: 4,
    paddingVertical: 1,
    minWidth: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  itemCount: {
    color: '#6C7278',
    lineHeight: 16,
  }

},
);

export default HeaderSection;
