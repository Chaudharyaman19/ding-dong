import React, { useEffect, useState } from 'react'
import { StyleSheet, View, TouchableOpacity, Image, Platform, FlatList, Dimensions, ScrollView, ActivityIndicator, TextInput } from 'react-native'
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Text } from '../../components/Theme';
import BackIcon from '../../assets/icons/back2.svg';
import CustomBottomTabBar from '../../components/customBottomTabBar/CustomBottomTabBar';
import { useDispatch, useSelector } from 'react-redux';
import { getTrendingList } from '../../redux/slices/home';
import { fetchProductsWithFilters } from '../../redux/slices/product';

const { width } = Dimensions.get('window');
const responsiveSize = (size) => (width / 375) * size;
const cardWidth = (width - responsiveSize(40)) / 2;

const SearchContent = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { trending } = useSelector((state) => state.home);
  const { products, loading, error } = useSelector((state) => state.product);
  const [search, setSearch] = useState('');
  const [searchMode, setSearchMode] = useState(false);

  useEffect(() => {
    dispatch(getTrendingList());
  }, [dispatch]);

  const handleInputChange = (text) => {
    setSearch(text);
    if (text.length >= 3) {
      setSearchMode(true);
      dispatch(fetchProductsWithFilters({ page: 1, perPage: 20, search: text }));
    } else {
      setSearchMode(false);
    }
  };

  const handleSearch = () => {
    if (search.length >= 3) {
      setSearchMode(true);
      dispatch(fetchProductsWithFilters({ page: 1, perPage: 20, search: search }));
    }
  };

  const renderProduct = ({ item }) => {
    // If trending, use product_id, else use item directly
    const product = searchMode ? item : (item.product_id || item);
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('RentScreen', { product })}
        activeOpacity={0.8}
      >
        <View style={styles.imageWrap}>
          <Image
            source={
              product.mainImage
                ? { uri: product.mainImage.startsWith('http') ? product.mainImage : `https://d4dramadresses.com:8000/uploads/products/${product.mainImage}` }
                : require('../../assets/images/product3.png')
            }
            style={styles.image}
            resizeMode="cover"
            onError={(e) => { }}
          />
          <TouchableOpacity style={styles.heartBtn}>
            <Ionicons name="heart-outline" size={responsiveSize(16)} color="#6C7278" />
          </TouchableOpacity>
        </View>
        <Text fontFamily="semiBold" fontSize="sm" style={styles.title}>{product.title || product.name || 'No Title'}</Text>
        <Text fontFamily="medium" fontSize="xs" style={styles.location}>{product.location || 'N/A'}</Text>
        <View style={styles.ratingRow}>
          <View style={styles.ratingBox}>
            <Text fontFamily="bold" fontSize="xs" style={styles.ratingText}>★ {product.rating || 0}</Text>
          </View>
          <Text fontFamily="medium" fontSize="xxs" style={styles.reviews}>({product.reviews || 0})</Text>
        </View>
        <View style={styles.priceRow}>
          <Text fontFamily="medium" fontSize="md" style={styles.price}>₹{product.price !== undefined ? product.price : 0}.00</Text>
          <Text fontFamily="medium" fontSize="xs" style={styles.oldPrice}>₹{product.oldPrice !== undefined ? product.oldPrice : 0}.00</Text>
        </View>
      </TouchableOpacity>
    );
  };

  // Decide which data to show
  let dataToShow;
  if (searchMode) {
    // Filter products by search string in title or name (case-insensitive)
    const searchLower = search.trim().toLowerCase();
    dataToShow = products.filter(
      (item) =>
        (item.title && item.title.toLowerCase().includes(searchLower)) ||
        (item.name && item.name.toLowerCase().includes(searchLower))
    );
  } else {
    dataToShow = trending.map(item => item.product_id || item);
  }

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerLeft}>
            <BackIcon width={responsiveSize(22)} height={responsiveSize(22)} />
          </TouchableOpacity>
          <View style={styles.searchInputContainer}>
            <Ionicons
              name="search-outline"
              size={responsiveSize(20)}
              color="#999"
              style={styles.searchIcon}
              onPress={() => {
                if (search.length >= 3) {
                  navigation.navigate('product', { searchTerm: search });
                } else {
                  navigation.navigate('product');
                }
              }}
            />
            <TextInput
              placeholder="Search"
              placeholderTextColor="#939393"
              value={search}
              onChangeText={handleInputChange}
              onSubmitEditing={handleSearch}
              style={[
                styles.searchInput,
                {
                  fontFamily: 'Poppins-Regular',
                  fontSize: responsiveSize(12),
                  textAlignVertical: 'center',
                  paddingVertical: 0,
                }
              ]}
            />
          </View>
        </View>
        <View style={{ width: responsiveSize(24) }} />
      </View>

      <ScrollView style={{ marginBottom: responsiveSize(5) }}>
        <View style={{ width: '93%', alignSelf: 'center', marginTop: responsiveSize(10) }}>
          <Image source={require('../../assets/images/banner4.png')} style={{ width: '100%', height: responsiveSize(120), borderRadius: responsiveSize(8) }} />
        </View>

        <View style={{ width: '90%', alignSelf: 'center', marginTop: responsiveSize(10) }}>
          <Text fontFamily="semiBold" fontSize="md" style={{ color: '#000' }}>{searchMode ? 'Search Results' : 'Trending Products'}</Text>
        </View>

        {loading ? (
          <ActivityIndicator size="large" color="#0BBCB5" style={{ marginTop: responsiveSize(20) }} />
        ) : error ? (
          <Text style={{ color: 'red', alignSelf: 'center', marginTop: responsiveSize(20) }}>Failed to load products</Text>
        ) : (
          <FlatList
            data={dataToShow}
            renderItem={renderProduct}
            keyExtractor={item => (item._id || item.id || Math.random().toString())}
            numColumns={2}
            columnWrapperStyle={styles.columnWrapper}
            contentContainerStyle={styles.listContent}
            scrollEnabled={false}
          />
        )}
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
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    height: responsiveSize(53),
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: responsiveSize(12),
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    marginTop: Platform.OS === 'ios' ? 0 : 35,
    width: '100%',
    boxShadow: '0px 2px 2px 0px #00000040',
    paddingBottom: responsiveSize(5)
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: responsiveSize(10),
  },
  backIcon: {
    width: responsiveSize(22),
    height: responsiveSize(22),
    resizeMode: 'contain',
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: responsiveSize(6),
    height: responsiveSize(42),
    flex: 1,
    boxShadow: '0px 2px 9px 0px #0000000A',
    borderWidth: 1,
    borderColor: '#EEEEEE'
  },
  searchIcon: {
    marginLeft: responsiveSize(12),
  },
  searchInput: {
    flex: 1,
    paddingHorizontal: responsiveSize(8),

  },
  card: {
    backgroundColor: '#fff',
    borderRadius: responsiveSize(9),
    paddingHorizontal: responsiveSize(10),
    width: cardWidth,
    borderWidth: 1,
    borderColor: '#D8D8D8',
    marginBottom: responsiveSize(3),
    flex: 1,
    paddingTop: responsiveSize(10)
  },
  imageWrap: {
    position: 'relative',
    alignItems: 'center',
    marginBottom: responsiveSize(8),
  },
  image: {
    width: '100%',
    height: responsiveSize(150),
    borderRadius: responsiveSize(8),
    resizeMode: 'cover',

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
    lineHeight: responsiveSize(16)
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
    marginTop: responsiveSize(5)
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
    marginTop: responsiveSize(5)
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveSize(3),
    gap: responsiveSize(8),
    marginTop: responsiveSize(2)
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
    marginTop: responsiveSize(2)
  },
  cartBtnText: {
    color: '#0BBCB5',
    textAlign: 'center',
    lineHeight: responsiveSize(15)
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: responsiveSize(3),
    paddingHorizontal: responsiveSize(11),
    gap: responsiveSize(5)
  },
  listContent: {
    // paddingBottom: responsiveSize(40),
    paddingTop: responsiveSize(5)
  }
});

export default SearchContent
