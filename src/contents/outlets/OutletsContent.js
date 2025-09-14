import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView, Image, Dimensions, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Text } from '../../components/Theme';
import LinearGradient from 'react-native-linear-gradient';
import { shopApi } from '../../mocks/shop';
import { useDispatch, useSelector } from 'react-redux';
import { getShopList } from '../../redux/slices/shop';

import HeaderSection from '../../components/header/HederSection';
import CustomBottomTabBar from '../../components/customBottomTabBar/CustomBottomTabBar';
import LoaderDesign from '../../components/loader/LoaderDesign';
import { API_URL_CONFIG } from '../../config/env';
const { width } = Dimensions.get('window');
const responsiveSize = (size) => (width / 375) * size;

const outlets = Array.from({ length: 10 }).map(() => ({
  name: 'Downtown Outlet',
  address: 'Shop No. 18, Ground Floor\nOrion Mall, 27 MG Road Sector\n45, Ben - 560045 Karnataka,\nIndia',
  image: require('../../assets/images/outlet.png'),
}));

const OutletsContent = () => {
  const navigation = useNavigation();
  const [shops, setShops] = useState([]);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const { shop } = useSelector((state) => state.shop);


  const fetchShops = async () => {
    try {
      setLoading(true);
      const response = await dispatch(getShopList(1,10));
      if (response) {
      }
    } catch (error) {
      //console.error('Error fetching shops:', error);
    } finally {
      setLoading(false);
    }
  };

  
  useEffect(() => {
    fetchShops();
  }, []);

  const handleNavigate = (shopId) => {
    navigation.navigate('outletDetail', { shopId });
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#F3F3F3' }}>
      {/* Header */}
      <HeaderSection
        title="Outlets"
        onBack={() => navigation.goBack()}
        showCart={false}
        onCartPress={() => navigation.navigate('Cart')}
      // cartCount={3}
      />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={{ borderRadius: responsiveSize(6), padding: responsiveSize(8), shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: responsiveSize(4), elevation: 1, backgroundColor: '#fff' }}>
          { shop && shop?.map((item, idx) => (
            <LinearGradient
              key={idx}
              colors={idx % 2 === 0
                ? ['#EDC13A', '#EDBE32', '#D6970A']  // Original gradient for odd cards
                : ['#D6970A', '#EDBE32', '#EDC13A']  // Reversed gradient for even cards
              }
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.card}
            >
              <TouchableOpacity onPress={() => handleNavigate(item?._id)} style={{ flexDirection: 'row', alignItems: 'center', gap: responsiveSize(12),  }}>
                <Image source={{ uri: `${API_URL_CONFIG}/uploads/shop-logo/${item?.shopLogo}` }}  style={styles.outletImage} />
                <View style={styles.infoBox}>
                  <Text fontFamily='semiBold' fontSize='xs' style={styles.outletName}>{item?.description}</Text>
                  <Text fontFamily='medium' fontSize='xs' style={styles.outletAddress}>
                    {item?.address?.street && `${item.address.street}, `}
                    {item?.address?.city && `${item.address.city}, `}
                    {item?.address?.state && `${item.address.state} `}
                    {item?.address?.zipCode && `${item.address.zipCode}, `}
                    {item?.address?.country}
                  </Text>
                </View>
              </TouchableOpacity>
            </LinearGradient>
          ))}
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
    height: responsiveSize(56),
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: responsiveSize(12),
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    marginTop: Platform.OS === 'ios' ? 0 : responsiveSize(35),
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    // gap: 10,
  },
  backIcon: {
    // width: 22,
    // height: 22,
    resizeMode: 'contain',
  },
  headerTitle: {
    color: '#000',
    textAlign: 'center',
    marginLeft: responsiveSize(5),
  },
  scrollContent: {
    paddingHorizontal: responsiveSize(11),
    paddingBottom: responsiveSize(40),
    paddingTop: responsiveSize(5),
  },
  card: {
    borderRadius: responsiveSize(8),
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: responsiveSize(12),
    marginBottom: responsiveSize(11),
    paddingHorizontal: responsiveSize(20),
    // gap is handled inline
  },
  outletImage: {
    width: responsiveSize(94),
    height: responsiveSize(105),
    borderRadius: responsiveSize(10),
    resizeMode: 'cover',
    objectFit:'cover',
    borderWidth:1,
    borderColor:'#fff',
    // backgroundColor: '#fff',
  },
  infoBox: {
    flex: 1,
    justifyContent: 'center',
  },
  outletName: {
    color: '#222',
    lineHeight: 16
  },
  outletAddress: {
    color: '#fff',
    lineHeight: responsiveSize(19),
  },
});

export default OutletsContent;
