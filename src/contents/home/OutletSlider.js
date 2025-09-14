import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Image, Dimensions, Platform } from 'react-native';
import Swiper from 'react-native-swiper';
import { Text } from '../../components/Theme';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { getShopList } from '../../redux/slices/shop';
import {API_URL_CONFIG} from "../../config/env"
import { SvgUri } from 'react-native-svg';

const { width } = Dimensions.get('window');
const responsiveSize = (size) => (width / 375) * size;

const OutletSlider = () => {

  const navigation = useNavigation();
  const [shops, setShops] = useState([]);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const { shop } = useSelector((state) => state?.shop);


  // console.log("shops jhbadhjsz",shops);

  const fetchShops = async () => {
    try {
      setLoading(true);
      const response = await dispatch(getShopList(1,10));
      if (response) {
        // console.log("response",response);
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

  useEffect(()=>{
    setShops(shop)
  },[shop])
  // Sample data for the swiper
  const swiperItems = [
    {
      id: 1,
      color: '#EDC13A',
      image: require('../../assets/images/outlet.png'),
      name: 'Downtown Outlet',
      address: 'Shop No. 18, Ground Floor\nOrion Mall, 27 MG Road\nSector 45, Ben – 560045\nKarnataka, India',
    },
    { id: 2,  color: '#EDC13A',
      image: require('../../assets/images/outlet.png'),
      name: 'Downtown Outlet',
      address: 'Shop No. 18, Ground Floor\nOrion Mall, 27 MG Road\nSector 45, Ben – 560045\nKarnataka, India', },
    { id: 3,  color: '#EDC13A',
      image: require('../../assets/images/outlet.png'),
      name: 'Downtown Outlet',
      address: 'Shop No. 18, Ground Floor\nOrion Mall, 27 MG Road\nSector 45, Ben – 560045\nKarnataka, India',},
    // Add more items as needed
  ];

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text fontFamily='semiBold' fontSize='md' style={styles.heading}>Outlets</Text>
        <Text 
          fontFamily="medium" 
          fontSize="sm" 
          style={styles.viewAll}
          onPress={() => navigation.navigate('outlets')}
        >
          View All
        </Text>
      </View>
      <View style={styles.swiperContainer}>
        <Swiper
          style={styles.wrapper}
          showsPagination={true}
          autoplay={true}
          autoplayTimeout={3}
          loop={true}
          paginationStyle={styles.pagination}
          dotStyle={styles.dot}
          activeDotStyle={styles.activeDot}
        >
          {shops && shops?.length > 0 && shops?.map((item,index) => {
            const logoUrl = `${API_URL_CONFIG}/uploads/shop-logo/${item?.shopLogo}`;
            // console.log('Rendering shop item:', { index, shopLogo: item?.shopLogo, logoUrl, isSvg: item?.shopLogo && item?.shopLogo.endsWith('.svg') });
            return (
              <View key={index} style={styles.slide}>
                <LinearGradient
                  colors={['#EDC13A', '#EDBE32', '#D6970A']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={StyleSheet.absoluteFill}
                />
                <View style={styles.cardRow}>
                  {item?.shopLogo && item?.shopLogo.endsWith('.svg') ? (
                    (() => {  return null; })() ||
                    <SvgUri
                      uri={logoUrl}
                      width={responsiveSize(100)}
                      height={responsiveSize(110)}
                      style={[styles.cardImage, { borderWidth: 2, borderColor: 'red' }]}
                    />
                  ) : (
                    (() => { console.log('Rendering Image:', logoUrl); return null; })() ||
                    <Image
                      source={{ uri: logoUrl }}
                      style={[styles.cardImage, { borderWidth: 2, borderColor: 'green' }]}
                      resizeMode="cover"
                      onError={e => console.log('Image load error:', e.nativeEvent)}
                    />
                  )}
                  <View style={styles.cardTextContainer}>
                    <Text fontFamily="semiBold" fontSize="sm" style={styles.cardTitle}>{item?.title}</Text>
                    <Text fontFamily="medium" fontSize="xs" style={styles.cardAddress}>{item?.address?.fullAddress}, {item?.address?.street}, {item?.address?.city}, {item?.address?.state}, {item?.address?.country}</Text>
                  </View>
                </View>
              </View>
            );
          })}
        </Swiper>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: responsiveSize(30),
  },
  swiperContainer: {
    height: responsiveSize(135),
  },
  wrapper: {
    height: responsiveSize(190),
  },
  slide: {
    flex: 1,
    borderRadius: responsiveSize(8),
    marginHorizontal: responsiveSize(10),
    overflow: 'hidden',
    padding: responsiveSize(12),
    justifyContent: 'center',
    width: '92%',
    alignSelf: 'center',
    // borderWidth:2,
    // borderColor:"red"
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardImage: {
    width: responsiveSize(100),
    height: responsiveSize(110),
    borderRadius: responsiveSize(12),
    marginRight: responsiveSize(16),
    backgroundColor: '#fff',
    marginLeft: responsiveSize(18)
  },
  cardTextContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  cardTitle: {
    color: '#222',
    marginBottom: responsiveSize(4),
    lineHeight: responsiveSize(18)
  },
  cardAddress: {
    color: '#fff',
    opacity: 0.9,
    lineHeight: responsiveSize(18),
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: responsiveSize(5),
    width: '90%',
    alignSelf: 'center'
  },
  heading: {
    color: '#0BBCB5',
    lineHeight: responsiveSize(18)
  },
  viewAll: {
    color: '#939393',
  },
  pagination: {
    bottom: responsiveSize(-20),
  },
  dot: {
    backgroundColor: 'rgba(0,0,0,.2)',
    width: responsiveSize(6),
    height: responsiveSize(6),
    borderRadius: responsiveSize(4),
    marginLeft: responsiveSize(3),
    marginRight: responsiveSize(3),
    marginTop: responsiveSize(3),
    marginBottom: responsiveSize(3),
  },
  activeDot: {
    backgroundColor: '#6C7278',
    width: responsiveSize(12),
    height: responsiveSize(12),
    borderRadius: responsiveSize(8),
    marginLeft: responsiveSize(3),
    marginRight: responsiveSize(3),
    marginTop: responsiveSize(3),
    marginBottom: responsiveSize(3),
    borderWidth: responsiveSize(2),
    borderColor: '#fff',
  },
});

export default OutletSlider;