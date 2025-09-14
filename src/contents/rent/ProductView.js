import React from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import {Text} from '../../components/Theme';
import Icon from 'react-native-vector-icons/Ionicons';
import {mockProducts} from '../../mocks/product';
import {
  API_URL_CONFIG,
} from "../../config/env";
import { getRandomNumber } from '../../lib/utils';
import Toast from 'react-native-toast-message';
import { cartApi } from '../../mocks/cart';

const {width} = Dimensions.get('window');
const responsiveSize = size => (width / 375) * size;

const ProductView = ({
  similiarProductsArr = mockProducts || [],
}) => {
  const navigation = useNavigation();
  const route = useRoute();
  const category = route.params?.category || 'Products';
  const [isInCart, setIsInCart] = React.useState(false);

  // Filter products by category if the field exists, otherwise show all
  const filteredProducts = similiarProductsArr || mockProducts.filter(
    p => !p.category || p.category === category,
  );
  const renderItem = ({item}) => {
    const mainImage = item.mainImage
      ? {
          uri: item.mainImage.startsWith('http')
            ? item.mainImage
            : `${API_URL_CONFIG}/uploads/products/${item.mainImage}`,
        }
      : require('../../assets/images/product3.png');
        // Add to Cart handler
        const handleAddToCart = async () => {
          console.log('Adding to cart...',isInCart);
            if(isInCart) return;
            const shopkeeperId = item?.shopkeeperId || item?.shopKeeperId || '';
            const merchantShopId = item?.merchantShopId || item?.shopId || '';
            const productId = item?._id || item?.id || '';
            if (!shopkeeperId || !merchantShopId || !productId) {
                Toast.show({
                    type: 'error',
                    text1: 'Product information is incomplete'
                });
                return;
            }

            try {
                const res = await cartApi.addToCart({
                    shopkeeperId,
                    merchantShopId,
                    productId,
                    quantity: 1,
                    productNotes: '',
                    addons: []
                });
                console.log('🔍 Cart API response:', res);
                if (res && res.success) {
                    setIsInCart(true);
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
                // Show error toast
                Toast.show({
                    type: 'error',
                    text1: 'Error adding product to cart. Please try again.'
                });
            }
        };
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('RentScreen', {product: item})}>
        <View style={styles.imageWrap}>
          <Image
            source={
              mainImage
            }
            style={styles.image}
          />
          <TouchableOpacity style={styles.heartBtn}>
            <Icon
              name="heart-outline"
              size={responsiveSize(16)}
              color="#6C7278"
            />
          </TouchableOpacity>
        </View>
        <Text fontFamily="semiBold" fontSize="sm" style={styles.title}>
          {item.title}
        </Text>
        <Text fontFamily="medium" fontSize="xs" style={styles.location}>
          {item.location}
        </Text>
        <View style={styles.ratingRow}>
          <View style={styles.ratingBox}>
            <Text fontFamily="bold" fontSize="xs" style={styles.ratingText}>
              ★ {item.rating || 4.5}
            </Text>
          </View>
          <Text fontFamily="medium" fontSize="xxs" style={styles.reviews}>
            ({item.reviews || getRandomNumber()})
          </Text>
        </View>
        <View style={styles.priceRow}>
          <Text fontFamily="medium" fontSize="md" style={styles.price}>
            ₹{item.costPerItem || item.price}.00
          </Text>
          <Text fontFamily="medium" fontSize="xs" style={styles.oldPrice}>
            ₹{item.regularPrice || item.oldPrice}.00
          </Text>
        </View>
        <TouchableOpacity style={styles.cartBtn} onPress={handleAddToCart} disabled={isInCart}>
          <Text fontFamily="semiBold" fontSize="xs" style={styles.cartBtnText}>
            Add to cart
          </Text>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <View style={{flex: 1, backgroundColor: '#fff', marginBottom: 50}}>
      <FlatList
        data={filteredProducts}
        renderItem={renderItem}
        keyExtractor={item => (item._id || item.id).toString()}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const cardWidth = (width - responsiveSize(40)) / 2;

const styles = StyleSheet.create({
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    marginTop: 0,
  },
  backArrow: {
    fontSize: 22,
    color: '#222',
  },
  headerTitle: {
    color: '#222',
  },
  itemCount: {
    color: '#888',
  },
  cartIcon: {
    fontSize: 22,
    color: '#222',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: responsiveSize(12),
    paddingHorizontal: responsiveSize(10),
    width: cardWidth,
    borderWidth: 1,
    borderColor: '#D8D8D8',
    marginBottom: responsiveSize(3),
    flex: 1,
    paddingVertical: responsiveSize(8),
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
    boxShadow: '0px 3px 4px 0px #AFAFAF40',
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
    justifyContent: 'center',
  },
  title: {
    color: '#222',
    lineHeight: responsiveSize(18),
  },
  location: {
    color: '#888',
    lineHeight: responsiveSize(15),
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveSize(2),
    gap: responsiveSize(4),
    marginTop: 5,
  },
  ratingBox: {
    backgroundColor: '#056C47',
    borderRadius: responsiveSize(4),
    paddingHorizontal: responsiveSize(6),
    paddingVertical: responsiveSize(3),
  },
  ratingText: {
    color: '#fff',
    lineHeight: responsiveSize(15),
  },
  reviews: {
    color: '#888',
    lineHeight: responsiveSize(15),
    marginTop: 3,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveSize(3),
    gap: responsiveSize(8),
    marginTop: responsiveSize(1),
  },
  price: {
    color: '#222',
    lineHeight: responsiveSize(20),
  },
  oldPrice: {
    color: '#888',
    textDecorationLine: 'line-through',
    lineHeight: responsiveSize(15),
  },
  cartBtn: {
    borderWidth: 1,
    borderColor: '#0BBCB5',
    borderRadius: responsiveSize(6),
    marginTop: responsiveSize(2),
    height: responsiveSize(29.5),
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBtnText: {
    color: '#0BBCB5',
    textAlign: 'center',
    lineHeight: responsiveSize(15),
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: responsiveSize(3),
    paddingHorizontal: responsiveSize(11),
    gap: responsiveSize(5),
  },
  listContent: {
    paddingBottom: responsiveSize(10),
    paddingTop: responsiveSize(10),
  },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: responsiveSize(59),
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    zIndex: 10,
  },
  bottomBarItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: responsiveSize(45),
  },
  bottomBarBorder: {
    borderRightWidth: 1,
    borderRightColor: '#eee',
  },
  bottomBarText: {
    color: '#222',
    marginTop: responsiveSize(2),
  },
  bottomBarItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: responsiveSize(5),
  },
  sortIcon: {
    width: responsiveSize(20),
    height: responsiveSize(20),
  },
  filterIcon: {
    width: responsiveSize(20),
    height: responsiveSize(20),
  },
});

export default ProductView;
