import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Image, FlatList, TouchableOpacity, Dimensions, ScrollView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Text } from '../../components/Theme';
import HeaderSection from '../../components/header/HederSection';
import LogoImage from '../../assets/images/logo2.svg';
import CustomBottomTabBar from '../../components/customBottomTabBar/CustomBottomTabBar';
import OutletImage from '../../assets/images/outletdetail3.svg'
import HundredGif from '../../assets/images/100.gif'
import StarGif from '../../assets/images/stargif.gif'
import HeartGif from '../../assets/images/heartgif.gif'
import StartGif2 from '../../assets/images/stargif2.gif'
import { useDispatch, useSelector } from 'react-redux';
import { getShopDetails, getShopList } from '../../redux/slices/shop';
// import { API_URL } from '@env';
const API_URL = "https://d4dramadresses.com:8000"
import LoaderDesign from '../../components/loader/LoaderDesign';

const { width } = Dimensions.get('window');
const responsiveSize = (size) => (width / 375) * size;
const cardWidth = (width - responsiveSize(40)) / 2;

const featuredCollections = [
  { label: 'New Arrivals', icon: require('../../assets/images/kid1.png') },
  { label: 'High Quality', icon: require('../../assets/images/kid2.png') },
  { label: 'Best Selling', icon: require('../../assets/images/kid3.png') },
  { label: 'Customers Choice', icon: require('../../assets/images/kid3.png') },
];

const products = Array.from({ length: 4 }).map((_, i) => ({
  id: i + 1,
  title: 'Summer Outfit',
  location: 'D4, Palasiya',
  rating: 4.5,
  reviews: 682,
  price: 899,
  oldPrice: 1199,
  image: require('../../assets/images/product3.png'),
}));

const OutletsDetailContent = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const route = useRoute();
  console.log('OutletDetail route params:', route.params);
  const { shopId } = route.params || {};
  const [loading, setLoading] = useState(false);
  const { shop } = useSelector((state) => state.shop);
  // Find the shop details by shopId
  const shopDetails = shop.find((s) => s._id === shopId) || {};

  const fetchShopList = async () => {
    setLoading(true);
    const response = await dispatch(getShopList());
    setLoading(false);
    // No need to do anything else, shop list will be in redux state
  };

  useEffect(() => {
    fetchShopList();
  }, []);

  const renderProduct = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('RentScreen', { product: item })}
    >
      <View style={styles.imageWrap}>
        <Image source={{ uri: `${API_URL}/uploads/products/${item?.mainImage}` }} style={styles.image} />
        <TouchableOpacity style={styles.heartBtn}>
          <Icon name='close' size={responsiveSize(18)} color='#6C7278' />
        </TouchableOpacity>
      </View>
      <Text fontFamily="semiBold" fontSize="sm" style={styles.title}>{item.title}</Text>
      <Text fontFamily="medium" fontSize="xs" style={styles.location}>{item.location || "D4, Palasiya"}</Text>
      <View style={styles.ratingRow}>
        <View style={styles.ratingBox}>
          <Text fontFamily="bold" fontSize="xs" style={styles.ratingText}>★ {item.rating || 4.5}</Text>
        </View>
        <Text fontFamily="medium" fontSize="xxs" style={styles.reviews}>({item.reviews || 682})</Text>
      </View>
      <View style={styles.priceRow}>
        <Text fontFamily="medium" fontSize="md" style={styles.price}>₹{item?.costPerItem}.00</Text>
        <Text fontFamily="medium" fontSize="xs" style={styles.oldPrice}>₹{item?.regularPrice}.00</Text>
      </View>
      <TouchableOpacity style={styles.cartBtn}>
        <Text fontFamily="semiBold" fontSize="xs" style={styles.cartBtnText}>Add to cart</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (

    <View style={{ flex: 1, backgroundColor: '#F3F3F3' }}>
      <HeaderSection
        title="Outlet Details"
        onBack={() => navigation.goBack()}
        showCart={false}
        onCartPress={() => navigation.navigate('Cart')}
      // cartCount={3}
      />

      <ScrollView style={{ backgroundColor: '#F3F3F3', }}>
        {/* Outlet Card */}

        <View style={{
          backgroundColor: '#fff', marginHorizontal: 10, borderRadius: 10, marginTop: 5, shadowColor: '#000',
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.2,
          shadowRadius: 2,
          elevation: 2,
          marginBottom: 10
        }}>


          <View style={styles.outletCard}>

            <View style={{ width: '100%', height: 196, backgroundColor: '#fff', borderRadius: 10, marginBottom: 5, justifyContent: 'center', alignItems: 'center' }}>
              <LogoImage />
            </View>


            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <View style={{ width: '80%' }}>
                <Text fontFamily='semiBold' fontSize='sm' style={styles.outletName}>{shopDetails?.description}</Text>
                <Text fontFamily='regular' fontSize='sm' style={styles.outletAddress}>
                  {shopDetails?.address?.street && `${shopDetails?.address?.street}, `}
                  {shopDetails?.address?.city && `${shopDetails?.address?.city},`}{"\n"}
                  {shopDetails?.address?.state && `${shopDetails?.address?.state} `}
                  {shopDetails?.address?.zipCode && `${shopDetails?.address?.zipCode}, `}{"\n"}
                  {/* {shopDetails?.shopData?.address?.country} {"\n"} */}
                  {shopDetails?.contactNo} {"\n"}
                  {shopDetails?.email || "borap584@gmail.com"}
                </Text>
              </View>
              <View style={styles.productCountCircle}>
                <Text fontFamily='semiBold' fontSize='md' style={styles.productCountText}>{shopDetails?.prodCount}+</Text>
                <Text fontFamily='semiBold' style={styles.productCountSub}>Products</Text>
              </View>
            </View>
          </View>

          {/* Featured Collections */}
          <Text fontFamily='semiBold' fontSize='md' style={styles.featuredTitle}>🏆 Featured Collections 🏆</Text>

          <View style={{ position: 'relative' }}>
            <View style={{ width: '100%', height: responsiveSize(335), borderRadius: responsiveSize(10), backgroundColor: '#fff', overflow: 'hidden' }}>
              <OutletImage height={responsiveSize(335)} width={'100%'} preserveAspectRatio="xMidYMid slice" />
            </View>

            <Image source={HundredGif} style={{ position: 'absolute', top: '36%', width: 12, height: 12, right: '25%' }} />
            <Image source={StarGif} style={{ position: 'absolute', top: '36%', width: 12, height: 12, left: '25%' }} />
            <Image source={HeartGif} style={{ position: 'absolute', top: '84%', width: 12, height: 12, right: '25%' }} />
            <Image source={StartGif2} style={{ position: 'absolute', top: '84%', width: 12, height: 12, left: '25%' }} />
          </View>

          <View style={{ width: '100%', height: 1, backgroundColor: '#D8D8D8' }}>
          </View>

          <View style={styles.latestHeader}>
            <Text fontFamily='semiBold' fontSize='md' style={styles.latestTitle}>Latest Products</Text>
            <TouchableOpacity>
              <Text fontFamily='medium' fontSize='sm' style={styles.viewAll}>View all</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={shopDetails?.shopProd}
            renderItem={renderProduct}
            keyExtractor={item => item._id}
            numColumns={2}
            columnWrapperStyle={{ justifyContent: 'space-between', marginBottom: responsiveSize(5), paddingHorizontal: responsiveSize(11), gap: responsiveSize(5) }}
            contentContainerStyle={{ paddingTop: 10 }}
            scrollEnabled={false}
          />
        </View>
      </ScrollView>

      <View>
        <CustomBottomTabBar
          state={{
            index: 0, // highlight Home, change as needed
            routes: [
              { key: 'Home', name: 'Home' },
              { key: 'Idea', name: 'Idea' },
              { key: 'Category', name: 'Category' },
              { key: 'Order', name: 'Order' },
              { key: 'Cart', name: 'Cart' },
            ],
          }}
          descriptors={{
            Home: { options: {} },
            Idea: { options: {} },
            Category: { options: {} },
            Order: { options: {} },
            Cart: { options: {} },
          }}
          navigation={navigation}
        />
      </View>

      {loading && <LoaderDesign/>}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 2,
    borderBottomColor: '#eee',
    marginTop: Platform.OS === 'ios' ? 0 : 35,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  backIcon: {
    width: 22,
    height: 22,
    resizeMode: 'contain',
  },
  headerTitle: {

    color: '#000',
    textAlign: 'center',
    // marginLeft: 8,
  },
  outletCard: {
    backgroundColor: '#0BBCB5',
    borderRadius: 6,
    // margin: 16,
    paddingHorizontal: 11,
    paddingVertical: 8,
    alignItems: 'center',
    position: 'relative',
  },
  outletLogo: {
    width: 183,
    height: 183,
    borderRadius: 10,
    backgroundColor: '#fff',
    marginBottom: 8,
  },
  outletName: {

    color: '#fff',
    marginBottom: 2,
  },
  outletAddress: {
    color: '#fff',
    fontSize: 13,
    marginBottom: 2,
    textAlign: 'left',
    lineHeight: 17
  },
  productCountCircle: {
    backgroundColor: '#fff',
    borderRadius: 30,
    width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  productCountText: {

    color: '#000',
    lineHeight: responsiveSize(15),
    

  },
  productCountSub: {
    color: '#555',
    fontSize: 7.72

  },
  featuredTitle: {

    color: '#19C6C1',

    textAlign: 'center',
    marginTop: 5,
    marginBottom: 8,
  },
  featuredRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 18,
    marginHorizontal: 8,
  },
  featuredItem: {
    alignItems: 'center',
    width: 80,
  },
  featuredIcon: {
    width: 70,
    height: 70,
    marginBottom: 4,
  },
  featuredLabel: {

    color: '#222',
    textAlign: 'center',

  },
  latestHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 11,
    marginTop: 8,
    marginBottom: -5,
  },
  latestTitle: {

    color: '#0BBCB5',

  },
  viewAll: {
    color: '#939393',

  },
  // Product card styles (copied from ProductScreen)
  card: {
    backgroundColor: '#fff',
    borderRadius: responsiveSize(12),
    padding: responsiveSize(10),
    width: cardWidth,
    borderWidth: 1,
    borderColor: '#D8D8D8',
    flex: 1,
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
    boxShadow:'0px 2.8px 3.74px 0px #AFAFAF40'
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
    fontSize: responsiveSize(14),
  },
  location: {
    color: '#888',
    lineHeight: responsiveSize(15),

    fontSize: responsiveSize(12),
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveSize(2),
    gap: responsiveSize(4),
    marginTop: responsiveSize(4),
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
  },
  cartBtnText: {
    color: '#0BBCB5',
    textAlign: 'center',
    lineHeight: responsiveSize(15)
  },
  featuredImage: {
    width: '100%',
    height: 335,
    borderRadius: 8,
    resizeMode: 'contain',
  },
});

export default OutletsDetailContent;
