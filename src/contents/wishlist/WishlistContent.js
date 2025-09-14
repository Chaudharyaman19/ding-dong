import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Dimensions,
  RefreshControl,
} from 'react-native';
import { useNavigation, useRoute, useFocusEffect } from '@react-navigation/native';
import { useSelector, useDispatch } from 'react-redux';
import FavouriteIcon from '../../assets/icons/heart.svg';
import Icon from 'react-native-vector-icons/Ionicons';
import { Text } from '../../components/Theme';
import HeaderSection from '../../components/header/HederSection';
import { getWishlistItems, removeItemFromWishlist } from '../../redux/slices/wishlist';
import { cartApi } from '../../mocks/cart';
import Toast from 'react-native-toast-message';
import { API_URL_CONFIG } from '../../config/env';



const { width } = Dimensions.get('window');
const responsiveSize = (size) => (width / 375) * size;

// Helper function to get image source
const getImageSource = (imageName) => {
  if (!imageName) {
    // console.log('[getImageSource] No imageName, using placeholder');
    return require('../../assets/images/rent.jpg');
  }
  const uri = `${API_URL_CONFIG}/uploads/products/${imageName}`;
  // console.log('[getImageSource] Using uri:', uri);
  return { uri };
};

const WishlistContent = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const dispatch = useDispatch();
  const category = route.params?.category || 'Wishlist';

  // Get wishlist data from Redux store with safety check
  const wishlistState = useSelector(state => state.wishlist);
  const { wishlistItems = [], loading = false, error = null } = wishlistState || {};
  const [refreshing, setRefreshing] = useState(false);
  const [cartProductIds, setCartProductIds] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [addingToCart, setAddingToCart] = useState({}); // Track loading state for each product
  


  // Debug Redux store state - only select what we need
  // console.log('[WishlistContent] Redux wishlistState:', wishlistState);
  // console.log('[WishlistContent] wishlistItems:', wishlistItems);
  // console.log('[WishlistContent] loading:', loading, 'error:', error, 'refreshing:', refreshing);

  // Load wishlist data when component mounts
  useEffect(() => {
    // console.log('[WishlistContent] useEffect: dispatching getWishlistItems');
    dispatch(getWishlistItems());
  }, [dispatch]); // Remove wishlistState dependency to prevent infinite loop

  // Fetch cart items and update cartProductIds
  const fetchCartProductIds = async () => {
    try {
      const cart = await cartApi.getCartByUserId();
      if (cart && cart.data) {
        // cart.data is an array of cart items, each with productId field (object or string)
        const ids = cart.data.map(item => {
          if (typeof item.productId === 'object') {
            return item.productId._id || item.productId.id;
          }
          return item.productId;
        });
        setCartProductIds(ids);
        setCartCount(cart.data.length);
      } else {
        setCartProductIds([]);
        setCartCount(0);
      }
    } catch (e) {
      setCartProductIds([]);
      setCartCount(0);
    }
  };

  // Fetch cart product IDs on mount and when wishlist changes
  useEffect(() => {
    fetchCartProductIds();
  }, []);

  // Refresh cart count when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      fetchCartProductIds();
    }, [])
  );


  const onRefresh = async () => {
    // console.log('[WishlistContent] Pull to refresh triggered');
    setRefreshing(true);
    await dispatch(getWishlistItems());
    setRefreshing(false);
    // console.log('[WishlistContent] Refresh complete');
  };

  const handleRemoveFromWishlist = async (productId) => {
    // console.log('[WishlistContent] Remove from wishlist requested for productId:', productId);
    
    try {
      const res = await dispatch(removeItemFromWishlist(productId));
      if (res && res.payload && res.payload.success) {
        Toast.show({ 
          type: 'success', 
          text1: 'Removed from wishlist!',
          text2: 'Product has been removed from your wishlist.'
        });
      } else {
        Toast.show({ 
          type: 'error', 
          text1: 'Failed to remove from wishlist',
          text2: res?.payload?.message || 'Please try again.'
        });
      }
    } catch (error) {
      //console.error('[WishlistContent] Error removing from wishlist:', error);
      Toast.show({ 
        type: 'error', 
        text1: 'Error removing from wishlist',
        text2: 'Please try again.'
      });
    }
  };

  // Add to cart handler
  const handleAddToCart = async (item) => {
    const productId = item._id || item.id || '';
    
    // Check if item is already in cart
    if (cartProductIds.includes(productId)) {
      Toast.show({
        type: 'info',
        text1: 'Product already in cart'
      });
      return;
    }

    // Check if already adding to cart
    if (addingToCart[productId]) {
      return;
    }

    // Set loading state for this product
    setAddingToCart(prev => ({ ...prev, [productId]: true }));

    // Try to extract the same fields as in ProductScreen.js
    const shopkeeperId = item.shopkeeperId || item.shopKeeperId || '';
    const merchantShopId = item.merchantShopId || item.shopId || '';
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
      if (res && res.success) {
        fetchCartProductIds(); // Refresh cart state after adding
        
        // Show success toast
        Toast.show({
          type: 'success',
          text1: 'Product added to cart successfully!'
        });
      } else {
        // Show error toast
        Toast.show({
          type: 'error',
          text1: res?.error?.msg || 'Failed to add product to cart'
        });
      }
    } catch (e) {
      //console.error('[WishlistContent] Error adding to cart:', e);
      
      // Show error toast
      Toast.show({
        type: 'error',
        text1: 'Error adding product to cart. Please try again.'
      });
    } finally {
      // Clear loading state for this product
      setAddingToCart(prev => ({ ...prev, [productId]: false }));
    }
  };



  const renderItem = ({ item, index }) => {
    // console.log('[WishlistContent] Rendering item at index', index, ':', item);

    const productId = item._id || item.id || '';
    const isInCart = cartProductIds.includes(productId);

    return (
      <View style={styles.card}>
        <View style={styles.imageWrap}>
          <Image source={getImageSource(item.mainImage)} style={styles.image} />
          <TouchableOpacity
            style={styles.heartBtn}
            onPress={() => handleRemoveFromWishlist(item._id)}
          >
            <Icon name='close' size={responsiveSize(18)} color='#6C7278' />
          </TouchableOpacity>
        </View>
        <Text fontFamily='semiBold' fontSize='sm' style={styles.title}>{item.title || ''}</Text>
        <Text fontFamily='medium' fontSize='xs' style={styles.location}>
          {item.productAttributes?.Size ? `Size: ${item.productAttributes.Size}` : 'Size: N/A'}
        </Text>
        <View style={styles.ratingRow}>
          <View style={styles.ratingBox}>
            <Text fontFamily='bold' fontSize='xs' style={styles.ratingText}>
              {`★ ${item.ratingData?.length > 0 ? (item.ratingData.reduce((sum, rating) => sum + rating.rating, 0) / item.ratingData.length).toFixed(1) : '0.0'}`}
            </Text>
          </View>
          <Text fontFamily='medium' fontSize='xxs' style={styles.reviews}>
            {`(${item.ratingData?.length || 0})`}
          </Text>
        </View>
        <View style={styles.priceRow}>
          <Text fontFamily='medium' fontSize='md' style={styles.price}>{`₹${item.regularPrice || 0}.00`}</Text>
          {item.discountData?.length > 0 && (
            <Text fontFamily='medium' fontSize='xs' style={styles.oldPrice}>
              {`₹${(item.regularPrice + item.discountData[0].discountAmount).toFixed(0)}.00`}
            </Text>
          )}
        </View>
        <TouchableOpacity 
          style={[
            styles.cartBtn,
            isInCart && styles.cartBtnAdded,
            addingToCart[productId] && styles.cartBtnLoading
          ]} 
          onPress={() => handleAddToCart(item)} 
          disabled={isInCart || addingToCart[productId]}
        >
          <Text fontFamily='semiBold' fontSize='xs' style={[
            styles.cartBtnText,
            isInCart && styles.cartBtnTextAdded,
            addingToCart[productId] && styles.cartBtnTextLoading
          ]}>
            {addingToCart[productId] ? 'Adding...' : (isInCart ? 'Added to cart' : 'Add to cart')}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  // Empty state component
  const EmptyWishlist = () => (
    <View style={styles.emptyContainer}>
      <FavouriteIcon width={responsiveSize(40)} height={responsiveSize(40)} />
      <Text fontFamily="semiBold" fontSize="md" style={styles.emptyTitle}>Wishlist is empty</Text>
      <Text fontFamily="medium" fontSize="sm" style={styles.emptySubtext}>You don't have any products in your wishlist</Text>
    </View>
  );

  // Log before rendering
  // console.log('[WishlistContent] About to render. loading:', loading, 'error:', error, 'wishlistItems.length:', wishlistItems.length);

  return (
    <View style={styles.container}>
      <HeaderSection
        title={category}
        onBack={() => { console.log('[WishlistContent] Back pressed'); navigation.goBack(); }}
        showCart={true}
        onCartPress={() => { console.log('[WishlistContent] Cart pressed'); navigation.navigate('Cart'); }}
        cartCount={cartCount}
        itemCount={true}
      />

      {(() => {
        console.log('[WishlistContent] Rendering condition check:', {
          loading,
          error,
          wishlistItemsCount: wishlistItems?.length || 0
        });

        if (loading) {
          // console.log('[WishlistContent] Showing loading state');
          return (
            <View style={styles.loadingContainer}>
              <Text fontFamily="medium" fontSize="md" style={styles.loadingText}>Loading wishlist...</Text>
            </View>
          );
        } else if (error) {
          // console.log('[WishlistContent] Showing error state:', error);
          return (
            <View style={styles.errorContainer}>
              <Text fontFamily="medium" fontSize="md" style={styles.errorText}>{error}</Text>
              <TouchableOpacity
                style={styles.retryBtn}
                onPress={() => { console.log('[WishlistContent] Retry pressed'); dispatch(getWishlistItems()); }}
              >
                <Text fontFamily="semiBold" fontSize="sm" style={styles.retryBtnText}>Retry</Text>
              </TouchableOpacity>
            </View>
          );
        } else if (wishlistItems && wishlistItems.length > 0) {
          // console.log('[WishlistContent] Showing wishlist with', wishlistItems.length, 'items');
          return (
            <View style={styles.container}>
              <FlatList
                data={wishlistItems}
                renderItem={renderItem}
                keyExtractor={item => {
                  // console.log('[WishlistContent] keyExtractor for item:', item);
                  return item._id;
                }}
                numColumns={2}
                columnWrapperStyle={styles.columnWrapper}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                refreshControl={
                  <RefreshControl
                    refreshing={refreshing}
                    onRefresh={onRefresh}
                    colors={['#0BBCB5']}
                    tintColor="#0BBCB5"
                  />
                }
                ListHeaderComponent={() => {
                  // console.log('[WishlistContent] FlatList ListHeaderComponent rendered');
                  return null;
                }}
                ListFooterComponent={() => {
                  // console.log('[WishlistContent] FlatList ListFooterComponent rendered');
                  return null;
                }}
              />
            </View>
          );
        } else {
          // console.log('[WishlistContent] Showing empty state');
          return <EmptyWishlist />;
        }
      })()}
      

    </View>
  );
};

const cardWidth = (width - responsiveSize(40)) / 2;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F3F3',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: responsiveSize(12),
    paddingHorizontal: responsiveSize(10),
    width: cardWidth,
    borderWidth: 1,
    borderColor: '#D8D8D8',
    marginBottom: responsiveSize(3),
    flex: 1,
    paddingVertical: responsiveSize(8)
  },
  imageWrap: {
    position: 'relative',
    alignItems: 'center',
    marginBottom: responsiveSize(4),
  },
  image: {
    width: '100%',
    height: responsiveSize(150),
    borderRadius: responsiveSize(8),
    resizeMode: 'cover',
    boxShadow: '0px 3px 4px 0px #AFAFAF40'

  },
  heartBtn: {
    position: 'absolute',
    top: responsiveSize(-5),
    right: responsiveSize(-5),
    backgroundColor: '#fff',
    borderRadius: responsiveSize(16),
    elevation: 2,
    height: responsiveSize(24),
    width: responsiveSize(24),
    alignItems: 'center',
    justifyContent: 'center'
  },
  title: {
    color: '#222',
    lineHeight: responsiveSize(18),
    marginTop: responsiveSize(2)
  },
  location: {
    color: '#888',
    lineHeight: responsiveSize(15)
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveSize(2),
    gap: responsiveSize(4),
    marginTop: responsiveSize(4)
  },
  ratingBox: {
    backgroundColor: '#056C47',
    borderRadius: responsiveSize(4),
    paddingHorizontal: responsiveSize(6),
    paddingVertical: responsiveSize(3),
  },
  ratingText: {
    color: '#fff',
    lineHeight: responsiveSize(15)
  },
  reviews: {
    color: '#888',
    lineHeight: responsiveSize(15),
    marginTop: 3
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveSize(3),
    gap: responsiveSize(8),
    marginTop: responsiveSize(1)
  },
  price: {
    color: '#222',
    lineHeight: responsiveSize(20)
  },
  oldPrice: {
    color: '#888',
    textDecorationLine: 'line-through',
    lineHeight: responsiveSize(15)
  },
  cartBtn: {
    borderWidth: 1,
    borderColor: '#0BBCB5',
    borderRadius: responsiveSize(6),
    paddingVertical: responsiveSize(6),
    marginTop: 2
  },
  cartBtnAdded: {
    backgroundColor: '#0BBCB5',
    borderColor: '#0BBCB5',
  },
  cartBtnLoading: {
    backgroundColor: '#E0E0E0',
    borderColor: '#E0E0E0',
    opacity: 0.7,
  },
  cartBtnText: {
    color: '#0BBCB5',
    textAlign: 'center',
    lineHeight: responsiveSize(15)
  },
  cartBtnTextAdded: {
    color: '#FFFFFF',
  },
  cartBtnTextLoading: {
    color: '#999999',
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: responsiveSize(3),
    paddingHorizontal: responsiveSize(11),
    gap: responsiveSize(5)
  },
  listContent: {
    paddingBottom: responsiveSize(10),
    paddingTop: responsiveSize(5)
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: responsiveSize(20),
    backgroundColor: '#F3F3F3'
  },
  emptyTitle: {
    color: '#222',
    marginBottom: responsiveSize(8),
    lineHeight: responsiveSize(20)
  },
  emptySubtext: {
    color: '#888',
    textAlign: 'center',
    lineHeight: responsiveSize(18)
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F3F3'
  },
  loadingText: {
    color: '#222',
    lineHeight: responsiveSize(20)
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: responsiveSize(20),
    backgroundColor: '#F3F3F3'
  },
  errorText: {
    color: '#FF4444',
    textAlign: 'center',
    marginBottom: responsiveSize(16),
    lineHeight: responsiveSize(20)
  },
  retryBtn: {
    backgroundColor: '#0BBCB5',
    paddingHorizontal: responsiveSize(20),
    paddingVertical: responsiveSize(10),
    borderRadius: responsiveSize(6)
  },
  retryBtnText: {
    color: '#FFFFFF',
    lineHeight: responsiveSize(15)
  },
  mockDataBanner: {
    backgroundColor: '#FFF3CD',
    borderColor: '#FFEAA7',
    borderWidth: 1,
    paddingHorizontal: responsiveSize(12),
    paddingVertical: responsiveSize(8),
    marginHorizontal: responsiveSize(11),
    marginTop: responsiveSize(5),
    borderRadius: responsiveSize(6),
  },
  mockDataText: {
    color: '#856404',
    textAlign: 'center',
    lineHeight: responsiveSize(14)
  },
});

export default WishlistContent;
