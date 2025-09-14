import LinearGradient from 'react-native-linear-gradient';
import React, { useEffect, useRef, useState, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions
} from 'react-native';
import { Text as TextTheme } from '../../components/Theme';
import { responsiveSize } from '../../constants/responsive';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import BannerSlider from '../../contents/home/BannerSlider';
import MiddleBannerSlider from "../../contents/home/MiddleBannerSlider"
import BottomBannerSlider from "../../contents/home/BottomBannerSlider"
import ExploreCard from '../../contents/home/ExploreCard';
import { Modalize } from 'react-native-modalize';
import LoginBottomSheet from '../../components/auth/LoginBottomSheet';
import LoginModal from '../../components/auth/LoginModal';
import Sidebar from '../../components/sidebar/Sidebar';
import ProductsScreen from '../../contents/home/ProductScreen';
import KidsFashion from '../../contents/home/KidsFashion';
import TrendingCard from '../../contents/home/TrendingCard';
import Dhamaka from '../../contents/home/Dhamaka';
import OutletSlider from '../../contents/home/OutletSlider';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import HomeIcon from '../../assets/icons/menu2.svg';
import UserIcon from '../../assets/icons/user.svg';
import FavouriteIcon from '../../assets/icons/fav2.svg';
import BannerSection from '../../contents/home/BannerSection';
import BannerSection2 from '../../contents/home/BannerSection2';
import MarkerIcon from '../../assets/icons/marker.svg';
import BannerImgae from '../../assets/images/banner15.svg';
import RentImage from '../../assets/images/rentimage.svg';
import LogoIcon from '../../assets/icons/home4.svg';
import HeaderImage from '../../assets/images/header3.svg';
import HeaderImage2 from '../../assets/images/header2.svg';
import Video from 'react-native-video';
import { CustomTextInput } from '../../components/CustomTextInput';
import NotificationIcon from '../../assets/icons/notification.svg';
import VideoPlayer from 'react-native-media-console';
import VideoContent from '../../contents/home/VideoContent';
// import { API_URL } from '@env';
const API_URL = "https://d4dramadresses.com:8000"
import { API_URL_CONFIG } from "../../config/env"
import { useDispatch, useSelector } from 'react-redux';
import { getGeneralSettings, getTopCategories } from '../../redux/slices/home';
import { getAddressList, getDefaultAddress, setSelectedAddress } from '../../redux/slices/address';
import { authApi } from '../../mocks/auth';




const { width, height } = Dimensions.get('window');

const kidsData = [
  { id: 1, label: 'Fancy Dress', image: HeaderImage },
  { id: 2, label: 'Fancy Dress', image: HeaderImage2 },
  { id: 3, label: 'Fancy Dress', image: HeaderImage },
  { id: 4, label: 'Fancy Dress', image: HeaderImage2 },
  { id: 5, label: 'Fancy Dress', image: HeaderImage },
  { id: 6, label: 'Fancy Dress', image: HeaderImage2 },
  { id: 7, label: 'Fancy Dress', image: HeaderImage },
  { id: 8, label: 'Fancy Dress', image: HeaderImage2 },
];

const exploreItems = [
  { id: 1, title: 'Cultural Functions', image: require('../../assets/images/product1.png') },
  { id: 2, title: 'Annual Day', image: require('../../assets/images/product1.png') },
  { id: 3, title: 'Fancy Dress', image: require('../../assets/images/product1.png') },
];

const HomeScreen = () => {
  const [isModalVisible, setModalVisible] = useState(false);
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const [token, setToken] = useState(null);
  const dispatch = useDispatch();
  const { generalSettings } = useSelector((state) => state.home);
  const topCategories = useSelector((state) => state?.home?.topCategories);
  const videoRef = useRef(null);
  const defaultAddress = useSelector((state) => state.address.defaultAddress);
  const selectedAddress = useSelector((state) => state.address.selectedAddress);
  const formatAddress = (address) => {
    if (!address) return 'Select delivery address';
    const parts = [];
    // Handle different possible field names
    const street = address.street || address.address || '';
    const city = address.city || '';
    const state = address.state || '';
    const zipcode = address.zipcode || address.pincode || '';
    if (street && street.trim()) {
      parts.push(street.trim());
    }
    if (city && city.trim()) {
      parts.push(city.trim());
    }
    const stateZip = [];
    if (state && state.trim()) {
      stateZip.push(state.trim());
    }
    if (zipcode && zipcode.trim()) {
      stateZip.push(zipcode.trim());
    }
    
    if (stateZip.length > 0) {
      parts.push(stateZip.join(' - '));
    }
    
    if (parts.length === 0) {
      return 'Select delivery address';
    }
    
    const result = parts.join(', ');
    // console.log('🔧 [formatAddress] Formatted result:', result);
    return result;
  };


  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const toggleSidebar = () => {
    setSidebarVisible(true);
  };

  const closeSidebar = () => {
    setSidebarVisible(false);
  };

  const navigation = useNavigation();

  console.log(API_URL_CONFIG, 'api url');

  useEffect(() => {
    dispatch(getTopCategories());
    dispatch(getGeneralSettings());
    dispatch(getAddressList())
    dispatch(getDefaultAddress())
  }, [dispatch]);

  useEffect(() => {
    // console.log('🔄 Selected address changed:', selectedAddress);
    // console.log('🔄 Selected address type:', typeof selectedAddress);
    // console.log('🔄 Selected address keys:', selectedAddress ? Object.keys(selectedAddress) : 'null');
  }, [selectedAddress]);

  // Refresh address data when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      console.log('🔄 Screen focused, refreshing address data...');
      // Force a re-render by updating the displayAddress
    }, [])
  );

  console.log(topCategories, 'topCategories');

  // Memoized address display value that updates when selectedAddress or defaultAddress changes
  const displayAddress = useMemo(() => {    
    try {
      // Prioritize selectedAddress if it exists and has any valid data
      if (selectedAddress && (
        (selectedAddress.street && selectedAddress.street.trim()) ||
        (selectedAddress.address && selectedAddress.address.trim()) ||
        (selectedAddress.city && selectedAddress.city.trim())
      )) {
        // console.log('🔍 Using selectedAddress:', selectedAddress);
        return formatAddress(selectedAddress);
      } 
      // Fallback to default address if available
      else if (defaultAddress && defaultAddress.length > 0 && defaultAddress[0] && (
        (defaultAddress[0].street && defaultAddress[0].street.trim()) ||
        (defaultAddress[0].address && defaultAddress[0].address.trim()) ||
        (defaultAddress[0].city && defaultAddress[0].city.trim())
      )) {
        // console.log('🔍 Using defaultAddress:', defaultAddress[0]);
        return formatAddress(defaultAddress[0]);
      } 
      // Show placeholder if no valid address
      else {
        // console.log('🔍 No valid address found, showing placeholder');
        return 'Select delivery address';
      }
    } catch (error) {
      console.error('Error rendering address:', error);
      return 'Select delivery address';
    }
  }, [selectedAddress, defaultAddress]);
  const handleGetToken = async () => {
    const token = await authApi.getToken();
    console.log("Token in home screen:", token);
    if(token) {
      setToken(token);
    } else {
      setToken(null);
    }
  }

  useEffect(() => {
    handleGetToken();
  }, [isModalVisible,token]);
  return (
    <View style={{ flex: 1, backgroundColor: 'white' }}>
      <View style={{ height: responsiveSize(125) }}>
        <LinearGradient
          colors={['#B6FFFC', '#D1FFFDB5', '#FFFFFF']}
          locations={[0.2, 0.6, 0.9]}
          style={styles.gradientContainer}
        >
          <View style={styles.topRow}>
            <TouchableOpacity onPress={() => navigation.navigate('Dropdown')} style={{ flexDirection: 'row', alignItems: 'center'}}>
              <MarkerIcon width={responsiveSize(22)} height={responsiveSize(22)} />
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: responsiveSize(2), flex: 1, marginLeft: responsiveSize(8), maxWidth:"70%" }}>
                <TextTheme 
                  fontFamily="medium" 
                  fontSize="sm" 
                  style={[styles.location, { flex: 1, marginRight: responsiveSize(8)}]}
                  numberOfLines={1}
                  // ellipsizeMode="tail"
                >
                  {displayAddress}
                </TextTheme>
                <Icon name='keyboard-arrow-down' size={responsiveSize(20)} color='#000' style={{ marginLeft: responsiveSize(4) }} />
              </View>
            </TouchableOpacity>
            <View style={styles.icons}>
              <TouchableOpacity onPress={() => navigation.navigate('notification')}>
                <NotificationIcon width={responsiveSize(21)} height={responsiveSize(21)} />
              </TouchableOpacity>

              <TouchableOpacity onPress={() => navigation.navigate('wishlist')}>
                <FavouriteIcon width={responsiveSize(21)} height={responsiveSize(21)} />
              </TouchableOpacity>

              {
                (token ? (
                  <TouchableOpacity onPress={() => navigation.navigate('account')}>
                    <UserIcon width={responsiveSize(21)} height={responsiveSize(21)} />
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity onPress={toggleModal}>
                <UserIcon width={responsiveSize(21)} height={responsiveSize(21)} />
              </TouchableOpacity>)
                )
              }
            </View>
          </View>

          <View style={styles.searchContainer}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TouchableOpacity onPress={toggleSidebar} style={{ marginTop: responsiveSize(5) }}>
                <HomeIcon width={responsiveSize(33)} height={responsiveSize(31)} />
              </TouchableOpacity>
              <LogoIcon width={responsiveSize(43)} height={responsiveSize(38)} />
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('search')} style={styles.searchInputContainer}>
              <Ionicons name="search-outline" size={responsiveSize(18)} color="#999" style={styles.searchIcon} />
              <CustomTextInput
                onPress={() => navigation.navigate('search')}
                fontFamily="regular"
                fontSize='xs'
                placeholder="Search any Product.."
                placeholderTextColor="#939393"
                style={[
                  styles.searchInput,
                  {
                    textAlignVertical: 'center',
                    paddingTop: responsiveSize(15),
                    paddingHorizontal: responsiveSize(8),
                    paddingBottom: responsiveSize(10),
                    height: responsiveSize(42),
                    color: '#000'
                  }
                ]}
              />
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </View>

      <ScrollView style={styles.container}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.kidsScroll}>
          {topCategories && topCategories?.length > 0 && topCategories?.map((item, index) => (
            <TouchableOpacity onPress={() => navigation.navigate('product', { subcategoryId: item?._id, subcategoryName: item?.categoryTitle })} key={index} style={styles.kidItem}>
              <View style={{
                borderWidth: 1,
                borderColor: 'white',
                borderRadius: responsiveSize(100),
                height: responsiveSize(73),
                width: responsiveSize(73),
                justifyContent: 'center',
                alignItems: 'center',
                overflow: 'hidden',
                backgroundColor: 'white',
                paddingTop: responsiveSize(6),
                boxShadow: '0px 4px 4px 0px #0000001A'
              }}>
                <Image
                  source={{ uri: `${API_URL_CONFIG}/uploads/category-logo/${item?.logo}` }}
                  height={responsiveSize(77)}
                  width={responsiveSize(77)}
                  preserveAspectRatio="xMidYMid slice"
                />
              </View>
              <TextTheme
                fontFamily="medium" fontSize='xxs'
                style={styles.kidLabel}
              >
                {item?.categoryTitle}
              </TextTheme>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={{ height: responsiveSize(4), width: '100%', backgroundColor: '#EBEBEB', marginBottom: responsiveSize(10) }}></View>
        {/* {
  generalSettings?.
  isSellingActive
   === 0 && (
<> */}
        {/* <BannerSlider /> */}
        <View style={{ height: responsiveSize(4), width: '100%', backgroundColor: '#EBEBEB', marginTop: responsiveSize(10), marginBottom: responsiveSize(5) }}></View>
        {/* </>
   )
} */}

        <ExploreCard />
        <View style={{ height: responsiveSize(4), width: '100%', backgroundColor: '#EBEBEB', marginTop: responsiveSize(10), marginBottom: responsiveSize(5) }}></View>
        <ProductsScreen />

        <View style={{ height: responsiveSize(4), width: '100%', backgroundColor: '#EBEBEB', marginTop: responsiveSize(10) }}></View>
        {
          generalSettings?.
            isSellingActive
          === 1 &&
          (<BannerSection />)
        }

        <View style={{ height: responsiveSize(4), width: '100%', backgroundColor: '#EBEBEB', marginBottom: responsiveSize(5) }}></View>

        <TrendingCard />
        <View style={{ height: responsiveSize(4), width: '100%', backgroundColor: '#EBEBEB', marginTop: responsiveSize(15) }}></View>

        {/* <VideoContent/> */}
        <MiddleBannerSlider />

        <View style={{ height: responsiveSize(4), width: '100%', backgroundColor: '#EBEBEB' }}></View>

        <KidsFashion />
        <View style={{ height: responsiveSize(4), width: '100%', backgroundColor: '#EBEBEB' }}></View>
        <BannerSection2 />
        <View style={{ height: responsiveSize(4), width: '100%', backgroundColor: '#EBEBEB' }}></View>

        <BottomBannerSlider />
        {/* <View style={{ height: responsiveSize(450), overflow: 'hidden' }}>
          <RentImage height="100%" width={'100%'} preserveAspectRatio="xMidYMid slice" />
        </View> */}
        <View style={{ height: responsiveSize(4), width: '100%', backgroundColor: '#EBEBEB' }}></View>

        <Dhamaka />
        <View style={{ height: responsiveSize(4), width: '100%', backgroundColor: '#EBEBEB', marginBottom: responsiveSize(10) }}></View>
        <OutletSlider />
      </ScrollView>

      <LoginModal
        visible={isModalVisible}
        onClose={toggleModal}
      />
      <Sidebar
        visible={sidebarVisible}
        onClose={closeSidebar}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  gradientContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: responsiveSize(9),
    marginTop: responsiveSize(35),
    width: '100%',
    alignSelf: 'center',
    zIndex: 100,
    paddingHorizontal: responsiveSize(13)
  },
  location: {
    color: '#000',
  },
  icons: {
    flexDirection: 'row',
    gap: responsiveSize(10),
    alignItems: 'center'
  },
  icon: {
    marginLeft: responsiveSize(12),
    color: '#000',
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: responsiveSize(6),
    height: responsiveSize(42),
    boxShadow: '0px 2px 9px 0px #0000000A',
    borderWidth: 1,
    borderColor: '#EBEBEB',
    flex: 1
  },
  searchIcon: {
    marginLeft: responsiveSize(12),
  },
  searchInput: {
    flex: 1
  },
  kidsScroll: {
    marginBottom: responsiveSize(10),
    marginLeft: responsiveSize(11),
    marginTop: responsiveSize(5)
  },
  kidItem: {
    alignItems: 'center',
    marginHorizontal: responsiveSize(4),
    textAlign: "center"
  },
  kidLabel: {
    marginTop: responsiveSize(1),
    lineHeight: responsiveSize(16),
    // fontSize: responsiveSize(12.38),
    textAlign: "center",
    width: 70
  },
  bannerPlaceholder: {
    height: responsiveSize(180),
    backgroundColor: '#000',
    borderRadius: responsiveSize(12),
    marginBottom: responsiveSize(20),
  },
  exploreHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: responsiveSize(12),
    width: responsiveSize(337.5),
    alignSelf: 'center',
  },
  exploreText: {
    fontWeight: 'bold',
    color: '#00CFFF',
    fontSize: responsiveSize(16),
  },
  viewAll: {
    color: '#999',
    fontSize: responsiveSize(14),
  },
  exploreList: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: responsiveSize(30),
  },
  exploreCard: {
    width: width / 3.2,
    alignItems: 'center',
  },
  exploreImage: {
    width: '100%',
    height: responsiveSize(90),
    borderRadius: responsiveSize(12),
  },
  exploreLabel: {
    fontSize: responsiveSize(12),
    textAlign: 'center',
    marginTop: responsiveSize(6),
  },
  searchContainer: {
    width: '100%',
    alignSelf: 'center',
    flexDirection: 'row',
    gap: responsiveSize(14),
    alignItems: 'center',
    flex: 1,
    marginBottom: responsiveSize(8),
    paddingHorizontal: responsiveSize(13),
    // marginTop:responsiveSize(5)
  },
  video: {
    width: '100%',
    height: responsiveSize(181),
    overflow: 'hidden'
  }
});

export default HomeScreen;