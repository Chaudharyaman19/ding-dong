import React, { useEffect, useRef, useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Image, Dimensions, ScrollView, TouchableWithoutFeedback, Animated, ImageBackground, Platform, Easing } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import RatingModel from '../rating/RatingModel';
import ShareModal from '../share/ShareModal';
import { Text } from '../../components/Theme';
const { width } = Dimensions.get('window');
import TruckIcon from '../../assets/icons/truck.svg';
import OrderIcon from '../../assets/icons/order.svg';
import ReturnIcon from '../../assets/icons/return4.svg';
import AccountIcon2 from '../../assets/icons/account2.svg';
import UserIcon from '../../assets/icons/user.svg';
import HomeIcon from '../../assets/icons/home.svg';
import OutletsIcon from '../../assets/icons/outlets.svg';
import CategoryIcon from '../../assets/icons/category.svg';
import AboutIcon from '../../assets/icons/about.svg';
import PoliciesIcon from '../../assets/icons/policy.svg';
import ContactIcon from '../../assets/icons/contact.svg';
import HelpIcon from '../../assets/icons/help.svg';
import ShareIcon from '../../assets/icons/share.svg';
import RateIcon from '../../assets/icons/rating.svg';
import LogoutIcon from '../../assets/icons/logout.svg';
import PaymentIcon from '../../assets/icons/payment.svg';
import TermIcon from '../../assets/icons/file.svg';
import PrivacyIcon from '../../assets/icons/lock.svg';
import CancellationIcon from '../../assets/icons/cart-remove.svg';
import FAQIcon from '../../assets/icons/faq.svg';
import LocationIcon from '../../assets/icons/location.svg';
import FavouriteIcon from '../../assets/icons/heart.svg';
import BuyingIcon from '../../assets/icons/buy.svg';
import ProfileImage from '../../assets/images/profile.svg';
import ChildImage from '../../assets/images/child3.svg';
import ChildImage2 from '../../assets/images/child4.svg';
import WalletIcon from '../../assets/icons/wallet.svg';
import GalleryIcon from '../../assets/icons/gallery.svg';
import ReturnIcon2 from '../../assets/icons/return2.svg';
import { authApi } from '../../mocks/auth';

const responsiveSize = (size) => (width / 375) * size;

const Sidebar = ({ visible, onClose }) => {
  const navigation = useNavigation();
  const [showSidebar, setShowSidebar] = useState(false);
  const slideAnim = useRef(new Animated.Value(-width * 0.85)).current;
  const [isAccountExpanded, setIsAccountExpanded] = useState(false);
  const [isPoliciesExpanded, setIsPoliciesExpanded] = useState(false);
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [accountAnim] = useState(new Animated.Value(0));
  const [policiesAnim] = useState(new Animated.Value(0));
  const [mobile,setMobile] = useState('');
  // const auth = useSelector((state) => state.auth);
  
  async function handleGetUserMobileNumber() {
    const val = await authApi.getUserMobileNumber();
    console.log(val);
    setMobile(val);
  }

  useEffect(() => {
    if (visible) {
      setShowSidebar(true);
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 100,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: -width * 0.9,
        duration: 100,
        useNativeDriver: true,
      }).start(() => {
        setShowSidebar(false);
      });
    }
    handleGetUserMobileNumber();
  }, [visible,mobile]);

  const handleClose = () => {
    onClose();
    setShowSidebar(false);
  };

  const handleLogout = async () => {
    try {
      await authApi.logout();
    } catch (error) {
      console.error('Error logging out:', error);
    }
  }
  const handleMenuItemPress = (item) => {
    if (item.label === 'Rate App') {
      handleClose();
      setTimeout(() => {
        setShowRatingModal(true);
      }, 100);
      return;
    }
    if (item.label === 'Share App') {
      handleClose();
      setTimeout(() => {
        setShowShareModal(true);
      }, 100);
      return;
    }
    if (item.label === 'Logout') {
      handleClose();
      handleLogout();
    }
    if (item.route) {
      handleClose();
      navigation.navigate(item.route);
    }
  };

  const toggleAccountDropdown = () => {
    if (isAccountExpanded) {
      Animated.timing(accountAnim, {
        toValue: 0,
        duration: 350,
        useNativeDriver: false,
        easing: Easing.out(Easing.ease),
      }).start(() => setIsAccountExpanded(false));
    } else {
      setIsAccountExpanded(true);
      Animated.timing(accountAnim, {
        toValue: 1,
        duration: 650,
        useNativeDriver: false,
        easing: Easing.out(Easing.ease),
      }).start();
    }
  };

  const togglePoliciesDropdown = () => {
    if (isPoliciesExpanded) {
      Animated.timing(policiesAnim, {
        toValue: 0,
        duration: 350,
        useNativeDriver: false,
        easing: Easing.out(Easing.ease),
      }).start(() => setIsPoliciesExpanded(false));
    } else {
      setIsPoliciesExpanded(true);
      Animated.timing(policiesAnim, {
        toValue: 1,
        duration: 650,
        useNativeDriver: false,
        easing: Easing.out(Easing.ease),
      }).start();
    }
  };

  if (showRatingModal) {
    return (
      <RatingModel
        visible={showRatingModal}
        onClose={() => setShowRatingModal(false)}
        onSubmit={() => setShowRatingModal(false)}
      />
    );
  }

  if (showShareModal) {
    return (
      <ShareModal
        visible={showShareModal}
        onClose={() => setShowShareModal(false)}
      />
    );
  }

  const policyItems = [
    { icon: <PaymentIcon width={responsiveSize(22)} height={responsiveSize(22)} style={{ marginRight: responsiveSize(6) }} />, label: 'Payment' },
    { icon: <TermIcon width={responsiveSize(22)} height={responsiveSize(22)} style={{ marginRight: responsiveSize(6) }} />, label: 'Term of Use', route: 'term' },
    { icon: <PrivacyIcon width={responsiveSize(22)} height={responsiveSize(22)} style={{ marginRight: responsiveSize(6) }} />, label: 'Privacy Policy', route: 'privacy' },
    { icon: <CancellationIcon width={responsiveSize(22)} height={responsiveSize(22)} style={{ marginRight: responsiveSize(6) }} />, label: 'Shipping & Delivery Policy', route: 'deliveryPolicy' },
    { icon: <ReturnIcon2 width={responsiveSize(22)} height={responsiveSize(22)} style={{ marginRight: responsiveSize(6) }} />, label: ' Cancellation & Refund Policy', route: 'returnPolicy' },
    { icon: <TermIcon width={responsiveSize(22)} height={responsiveSize(22)} style={{ marginRight: responsiveSize(6) }} />, label: ' Damage & Loss Policy', route: 'damagePolicy' },
    { icon: <FAQIcon width={responsiveSize(22)} height={responsiveSize(22)} style={{ marginRight: responsiveSize(6) }} />, label: 'FAQ', route: 'faq' },
  ];

  const menuItems = [
    { icon: <HomeIcon width={responsiveSize(22)} height={responsiveSize(22)} style={{ marginRight: responsiveSize(6) }} />, label: 'Home', route: 'Home' },
    {
      icon: <UserIcon width={responsiveSize(22)} height={responsiveSize(22)} style={{ marginRight: responsiveSize(6) }} />,
      label: 'My Account',
      hasSubmenu: true,
      submenuItems: [
        { label: 'My Address', icon: <LocationIcon width={responsiveSize(22)} height={responsiveSize(22)} style={{ marginRight: responsiveSize(6) }} />, route: 'address' },
        { label: 'Favourites', icon: <FavouriteIcon width={responsiveSize(22)} height={responsiveSize(22)} style={{ marginRight: responsiveSize(6) }} />, route: 'wishlist' },
        { label: 'Wallet', icon: <WalletIcon width={responsiveSize(22)} height={responsiveSize(22)} style={{ marginRight: responsiveSize(6) }} />, route: 'walletscreen' }
      ]
    },
    { icon: <AboutIcon width={responsiveSize(22)} height={responsiveSize(22)} style={{ marginRight: responsiveSize(6) }} />, label: 'About Us', route: 'about' },
    { icon: <CategoryIcon width={responsiveSize(22)} height={responsiveSize(22)} style={{ marginRight: responsiveSize(6) }} />, label: 'Category', route: 'Category' },
    { icon: <BuyingIcon width={responsiveSize(22)} height={responsiveSize(22)} style={{ marginRight: responsiveSize(6) }} />, label: 'Buy Products', route: 'product' },
    { icon: <GalleryIcon width={responsiveSize(22)} height={responsiveSize(22)} style={{ marginRight: responsiveSize(6) }} />, label: 'Gallery', route: 'gallery' },
    { icon: <OutletsIcon width={responsiveSize(22)} height={responsiveSize(22)} style={{ marginRight: responsiveSize(6) }} />, label: 'Outlets', route: 'outlets' },
    { icon: <PoliciesIcon width={responsiveSize(22)} height={responsiveSize(22)} style={{ marginRight: responsiveSize(6) }} />, label: 'Policies', hasPolicies: true },
    { icon: <ContactIcon width={responsiveSize(22)} height={responsiveSize(22)} style={{ marginRight: responsiveSize(6) }} />, label: 'Contact Us', route: 'contact' },
    { icon: <HelpIcon width={responsiveSize(22)} height={responsiveSize(22)} style={{ marginRight: responsiveSize(6) }} />, label: 'Help Center', route: 'helpcenter' },
    { icon: <ShareIcon width={responsiveSize(22)} height={responsiveSize(22)} style={{ marginRight: responsiveSize(6) }} />, label: 'Share App' },
    { icon: <RateIcon width={responsiveSize(22)} height={responsiveSize(22)} style={{ marginRight: responsiveSize(6) }} />, label: 'Rate App' },
    { icon: <LogoutIcon width={responsiveSize(22)} height={responsiveSize(22)} style={{ marginRight: responsiveSize(6) }} />, label: 'Logout' }
  ];

  const renderMenuItem = (item, idx) => {
    if (item.hasSubmenu) {
      const accountDropdownHeight = accountAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0, item.submenuItems.length * 45],
      });
      return (
        <View key={idx}>
          <TouchableOpacity
            style={[styles.menuItem, isAccountExpanded && { backgroundColor: '#f5f5f5' }]}
            onPress={toggleAccountDropdown}
          >
            <View style={{ marginBottom: 2 }}>
              {item.icon}
            </View>
            <Text fontFamily="medium" fontSize="md" style={styles.menuText}>{item.label}</Text>
            <MaterialIcons
              name={isAccountExpanded ? 'expand-less' : 'expand-more'}
              size={responsiveSize(24)}
              color="#000000"
              style={styles.menuArrow}
            />
          </TouchableOpacity>

          <Animated.View
            style={{ height: accountDropdownHeight, overflow: 'hidden' }}
            pointerEvents={isAccountExpanded ? 'auto' : 'none'}
          >
            <View style={styles.submenuContainer}>
              {item.submenuItems.map((subItem, subIdx) => (
                <TouchableOpacity
                  key={subIdx}
                  style={styles.submenuItem}
                  onPress={() => {
                    if (subItem.route) {
                      navigation.navigate(subItem.route);
                    }
                  }}
                >
                  {subItem.icon}
                  <Text fontFamily="medium" fontSize="sm" style={styles.submenuText}>{subItem.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </Animated.View>
        </View>
      );
    }
    if (item.hasPolicies) {
      const policiesDropdownHeight = policiesAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0, policyItems.length * 54],
      });
      return (
        <View key={idx}>
          <TouchableOpacity
            style={[styles.menuItem, isPoliciesExpanded && { backgroundColor: '#f5f5f5' }]}
            onPress={togglePoliciesDropdown}
          >
            <View style={{ marginBottom: 2 }}>
              {item.icon}
            </View>
            <Text fontFamily="medium" fontSize="md" style={styles.menuText}>{item.label}</Text>
            <MaterialIcons
              name={isPoliciesExpanded ? 'expand-less' : 'expand-more'}
              size={responsiveSize(24)}
              color="#000000"
              style={styles.menuArrow}
            />
          </TouchableOpacity>
          <Animated.View style={{ height: policiesDropdownHeight, overflow: 'hidden' }}>
            {isPoliciesExpanded && (
              <View style={styles.policiesDropdown}>
                {policyItems.map((policy, pIdx) => (
                  <TouchableOpacity
                    key={pIdx}
                    style={[styles.policyItem, pIdx !== policyItems.length - 1 && styles.policyItemBorder]}
                    onPress={() => policy.route && navigation.navigate(policy.route)}
                  >
                    {policy.icon}
                    <Text fontFamily="medium" fontSize="sm" style={styles.policyText}>{policy.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </Animated.View>
        </View>
      );
    }
    return (
      <TouchableOpacity onPress={() => handleMenuItemPress(item)} key={idx} style={styles.menuItem}>
        <View style={{ marginBottom: 2 }}>
          {item.icon}
        </View>
        <Text fontFamily="medium" fontSize="md" style={styles.menuText}>{item.label}</Text>
        <MaterialIcons name="keyboard-arrow-right" size={responsiveSize(24)} color="#000000" style={styles.menuArrow} />
      </TouchableOpacity>
    );
  };

  return (
    <>
      {showRatingModal && (
        <RatingModel
          visible={showRatingModal}
          onClose={() => setShowRatingModal(false)}
          onSubmit={() => setShowRatingModal(false)}
        />
      )}
      {showShareModal && (
        <ShareModal
          visible={showShareModal}
          onClose={() => setShowShareModal(false)}
        />
      )}
      {showSidebar && (
        <View style={styles.overlay}>
          {/* Sidebar */}
          <Animated.View style={[styles.sidebar, { width: width * 0.85, transform: [{ translateX: slideAnim }] }]}>
            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Top user info */}
              <ImageBackground source={require('../../assets/images/banner.png')} style={styles.backgroundImage} imageStyle={{}}>
                <View style={styles.topSection}>
                  <View style={styles.profileRow}>
                    {/* <ProfileImage width={responsiveSize(36)} height={responsiveSize(36)} style={styles.profileImg} /> */}
                    <ProfileImage width={responsiveSize(36)} height={responsiveSize(36)} style={styles.profileImg} />
                    <Text fontFamily="medium" fontSize="xs" style={styles.phoneText}>{mobile ? `+91 ${mobile}` : '+91 1234567890'}</Text>
                  </View>
                  <ChildImage width={responsiveSize(130)} height={responsiveSize(110)} style={styles.topBanner} />
                </View>

                <View>
                  <ChildImage2 width={responsiveSize(115)} height={responsiveSize(70)} style={styles.bottomBanner} />
                </View>
              </ImageBackground>
              {/* Quick actions */}
              <View style={styles.quickRow}>
                <TouchableOpacity onPress={() => navigation.navigate('account')} style={styles.quickBtn}>
                  <View style={styles.quickBtnContent}>
                    <AccountIcon2 width={responsiveSize(25)} height={responsiveSize(20)} style={styles.quickIcon} />
                    <Text fontFamily="medium" fontSize="xsm" style={styles.quickText}>Account</Text>
                  </View>
                  <MaterialIcons name="chevron-right" size={responsiveSize(22)} color="#5B5B5B" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('Order')} style={styles.quickBtn}>
                  <View style={styles.quickBtnContent}>
                    <View style={styles.orderIconContainer}>
                      <OrderIcon width={responsiveSize(25)} height={responsiveSize(20)} style={styles.quickIcon} />
                    </View>
                    <Text fontFamily="medium" fontSize="xsm" style={styles.quickText}>Order History</Text>
                    {/* <Text fontFamily="medium" fontSize="xsm" style={styles.quickText}>Order History</Text> */}
                  </View>
                  <MaterialIcons name="chevron-right" size={responsiveSize(22)} color="#5B5B5B" />
                </TouchableOpacity>
              </View>
              <View style={styles.quickRow}>
                <TouchableOpacity onPress={() => navigation.navigate('trackOrder')} style={styles.quickBtn}>
                  <View style={styles.quickBtnContent}>
                    <TruckIcon width={responsiveSize(25)} height={responsiveSize(25)} style={styles.quickIcon} />
                    <Text fontFamily="medium" fontSize="xsm" style={styles.quickText}>Track Order</Text>
                  </View>
                  <MaterialIcons name="chevron-right" size={responsiveSize(24)} color="#5B5B5B" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('Return')} style={styles.quickBtn}>
                  <View style={styles.quickBtnContent}>
                    <ReturnIcon width={responsiveSize(25)} height={responsiveSize(25)} style={styles.quickIcon} />
                    <Text fontFamily="medium" fontSize="xsm" style={styles.quickText}>Returns</Text>
                  </View>
                  <MaterialIcons name="chevron-right" size={responsiveSize(24)} color="#5B5B5B" />
                </TouchableOpacity>
              </View>
              {/* Menu list */}
              <View style={styles.menuList}>
                {menuItems.map(renderMenuItem)}
              </View>
            </ScrollView>
          </Animated.View>
          {/* Overlay to close */}
          <TouchableWithoutFeedback onPress={handleClose}>
            <View style={styles.overlayRight} />
          </TouchableWithoutFeedback>
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0, left: 0, bottom: 0, right: 0,
    flexDirection: 'row',
    zIndex: 9999,
    backgroundColor: 'transparent',
  },
  sidebar: {
    backgroundColor: '#fff',
    height: '100%',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: responsiveSize(8),
        shadowOffset: { width: responsiveSize(2), height: 0 },
      },
      android: {
        elevation: 8,
      },
    }),
  },
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: responsiveSize(140),
    marginBottom: responsiveSize(10)
  },
  overlayRight: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.15)',
  },
  topSection: {
    marginTop: responsiveSize(20),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e6fff7',
    borderRadius: responsiveSize(8),
    paddingVertical: responsiveSize(4),
    marginBottom: responsiveSize(8),
    marginLeft: responsiveSize(20),
    height: responsiveSize(48),
    marginTop: responsiveSize(8),
    paddingHorizontal: responsiveSize(10),
    marginRight: responsiveSize(10),
    borderWidth: 1,
    borderColor: '#BABABA',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: responsiveSize(4) },
        shadowOpacity: 0.15,
        shadowRadius: responsiveSize(4),
      },
      android: {
        elevation: 4,
      },
    }),
  },
  profileImg: {
    width: responsiveSize(36),
    height: responsiveSize(36),
    borderRadius: responsiveSize(18),
    marginRight: responsiveSize(8),
  },
  phoneText: {
    color: '#222',
  },
  topBanner: {
    width: responsiveSize(130),
    height: responsiveSize(110),
    marginTop: responsiveSize(8),
    marginRight: responsiveSize(20)
  },
  bottomBanner: {
    position: 'absolute',
    left: responsiveSize(40),
    bottom: responsiveSize(-2),
  },
  quickRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: responsiveSize(5),
    marginBottom: responsiveSize(8),
  },
  quickBtn: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: responsiveSize(8),
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: responsiveSize(8),
    paddingHorizontal: responsiveSize(5),
    marginHorizontal: responsiveSize(4),
    borderWidth: 1,
    borderColor: '#BABABA',
    justifyContent: 'space-between',
  },
  quickBtnContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  orderIconContainer: {
    marginBottom: responsiveSize(4),
  },
  quickIcon: {
    marginRight: responsiveSize(6),
    height: responsiveSize(20),
    width: responsiveSize(20)
  },
  quickText: {
    color: '#5B5B5B',
    lineHeight: 16
  },
  menuList: {
    marginTop: responsiveSize(0),
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: responsiveSize(14),
    paddingHorizontal: responsiveSize(18),
    borderBottomWidth: 1,
    borderBottomColor: '#D9D9D9',
  },
  menuText: {
    flex: 1,
    color: '#000000',
    marginLeft: responsiveSize(4),
    lineHeight: 18,
    fontSize: 15
  },
  menuArrow: {
    fontSize: responsiveSize(22),
    color: '#000000',
    fontWeight: 'bold',
  },
  submenuContainer: {
    backgroundColor: '#fff',
  },
  submenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: responsiveSize(12),
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingLeft: responsiveSize(40)
  },
  submenuText: {
    color: '#666',
    marginLeft: responsiveSize(10),
    lineHeight:responsiveSize(16)
  },
  policiesDropdown: {
    backgroundColor: '#fff',
    backgroundColor: '#fff',
    paddingVertical: 0,
    paddingHorizontal: 0,
    marginLeft: 0,
    marginRight: 0,
    marginBottom: responsiveSize(8),
    borderRadius: 0,
    overflow: 'hidden',
    borderBottomWidth: 1,
    borderBottomColor: '#D9D9D9'
  },
  policyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: responsiveSize(16),
    backgroundColor: '#fff',
    paddingLeft: responsiveSize(40)
  },
  policyItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  policyText: {
    color: '#666',
    lineHeight:responsiveSize(16)
  },
});

export default Sidebar;
