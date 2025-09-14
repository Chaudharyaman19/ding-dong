import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  FlatList,
  Platform,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {
  useNavigation,
  useRoute,
  useFocusEffect,
} from '@react-navigation/native';
import {Text as CustomText} from '../../components/Theme';
import Ionicons from 'react-native-vector-icons/Ionicons';
import PaymentModal from '../../components/payment/PaymentModal';
import RemoveIcon from '../../assets/icons/dustbin.svg';
import SaveIcon from '../../assets/icons/save.svg';
import HeaderSection from '../../components/header/HederSection';
import CouponIcon from '../../assets/icons/coupon.svg';
import PriceIcon from '../../assets/icons/price.svg';
import LinearGradient from 'react-native-linear-gradient';
import axios from 'axios';
import {cartApi} from '../../mocks/cart';
import {API_URL_CONFIG} from '../../config/env';
import Toast from 'react-native-toast-message';
import {useSelector, useDispatch} from 'react-redux';
import RentalDatePicker from '../../components/RentalDatePicker';
import {
  fetchCartData,
  updateCartQuantity as updateCartQuantityAction,
  removeFromCart as removeFromCartAction,
} from '../../redux/slices/cart';

const {width} = Dimensions.get('window');
const responsiveSize = size => (width / 375) * size;

const CartContent = () => {
  const {selectedAddress} = useSelector(state => state.address);
  const {
    items,
    totals: cartTotals,
    loading,
    error,
  } = useSelector(state => state.cart);
  const dispatch = useDispatch();
  // console.log('selectedAddress', selectedAddress);
  const navigation = useNavigation();
  const route = useRoute();
  // const [loading, setLoading] = useState(false)
  const [paymentVisible, setPaymentVisible] = useState(false);
  // const [showCoupon, setShowCoupon] = useState(false);
  const [showPriceDetails, setShowPriceDetails] = useState(true);
  const [updatingItemId, setUpdatingItemId] = useState(null); // Track which item is being updated
  const [showRentalPicker, setShowRentalPicker] = useState(false);

  console.log('cartTotals',cartTotals);
  // Fetch cart data on mount
  useEffect(() => {
    dispatch(fetchCartData());
  }, [dispatch]);

  // Refresh cart data when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      dispatch(fetchCartData());
    }, [dispatch]),
  );

  const handleQuantity = async (id, delta) => {
    const item = items.find(item => item._id === id);
    if (!item) return;
    const newQuantity = Math.max(1, item.quantity + delta);
    if (newQuantity === item.quantity) return;
    setUpdatingItemId(id); // Set loading for this item

    try {
      await dispatch(updateCartQuantityAction(id, newQuantity));

      // Show success Toast
      Toast.show({
        type: 'success',
        text1: 'Quantity updated successfully!',
      });
    } catch (error) {
      // Show error Toast for network/other errors
      Toast.show({
        type: 'error',
        text1: 'Error updating quantity. Please try again.',
      });
    }
    setUpdatingItemId(null); // Reset after done
  };

  const handleRemove = async id => {
    try {
      await dispatch(removeFromCartAction(id));
      Toast.show({
        type: 'success',
        text1: 'Item removed from cart successfully!',
      });
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Failed to remove item from cart.',
      });
    }
  };

  const handleRentalConfirm = async rentalDates => {
    // console.log("hello ", rentalDates)
    // Update all cart items with rental dates
    try {
      // setLoading(true);
      // console.log("items data", items)
      const updatePromises =
        items &&
        items.length > 0 &&
        items.map(item =>
          cartApi.updateCartRentalDates({
            cartId: item._id,
            rentalStartDateTime: rentalDates.rentalStartDateTime,
            rentalEndDateTime: rentalDates.rentalEndDateTime,
          }),
        );
      // console.log('updatePromises', updatePromises);

      const results = await Promise.all(updatePromises);

      // Check if all updates were successful
      const allSuccessful = results.every(result => result && result.success);

      if (allSuccessful) {
        // Show success message
        Toast.show({
          type: 'success',
          text1: 'Rental dates updated successfully!',
        });

        // Close the rental picker and navigate to payment
        setShowRentalPicker(false);
        navigation.navigate('payment', {
          amount: cartTotals.totalNeedToPay.toFixed(2),
        });
      } else {
        // Show error message
        Toast.show({
          type: 'error',
          text1: 'Failed to update rental dates. Please try again.',
        });
      }
    } catch (error) {
      console.log('Error updating rental dates:', error);
      Toast.show({
        type: 'error',
        text1: 'Error updating rental dates. Please try again.',
      });
    } finally {
      // setLoading(false);
    }
  };

  const renderStars = count => (
    <View style={{flexDirection: 'row', marginVertical: 2}}>
      {[1, 2, 3, 4, 5].map(i => (
        <Icon
          key={i}
          name="star"
          size={18}
          color={i <= count ? '#FFC107' : '#E0E0E0'}
          style={{marginRight: 2}}
        />
      ))}
    </View>
  );

  const renderCartItem = ({item}) => {
    // console.log("items", item)
    const imageSource = item.productId?.mainImage
      ? {
          uri: item.productId.mainImage.startsWith('http')
            ? item.productId.mainImage
            : `${API_URL_CONFIG}/uploads/products/${item.productId.mainImage}`,
        }
      : require('../../assets/images/rent.jpg');
    // console.log('Cart image source:', imageSource);
    return (
      <View style={styles.cartCard}>
        <View style={{flexDirection: 'row', width: '100%'}}>
          <Image source={imageSource} style={styles.cartImage} />
          <View style={{flex: 1, marginLeft: 12, justifyContent: 'center'}}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 4,
              }}>
              <CustomText
                fontFamily="semiBold"
                fontSize="xs"
                style={styles.cartTitle}
                numberOfLines={1}>
                {item.productId?.title || ''}
              </CustomText>
              <TouchableOpacity onPress={() => handleRemove(item._id)}>
                <RemoveIcon style={{width: 18, height: 18}} />
              </TouchableOpacity>
            </View>
            <CustomText
              fontFamily="medium"
              fontSize="xs"
              style={styles.cartSize}>
              Size {item.productId?.productAttributes?.Size || ''}
            </CustomText>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
              <View>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <CustomText
                    fontFamily="medium"
                    fontSize="md"
                    style={styles.cartPrice}>
                    {`₹${(
                      (item.productId?.regularPrice || 0) * (item.quantity || 1)
                    ).toFixed(2)}`}
                  </CustomText>
                  <CustomText
                    fontFamily="medium"
                    fontSize="xs"
                    style={styles.cartStrike}>
                    {`₹${(
                      (item.productId?.regularPrice || 0) * (item.quantity || 1)
                    ).toFixed(2)}`}
                  </CustomText>
                </View>
                <CustomText
                  fontFamily="regular"
                  fontSize="xs"
                  style={styles.bookingAmount}>
                  {`Security Amount: ₹${
                    item.productId?.advance_booking_amount || 0
                  }`}
                </CustomText>
              </View>
              <View style={styles.qtySelector}>
                {updatingItemId === item._id ? (
                  <ActivityIndicator
                    size="small"
                    color="#0BBCB5"
                    style={{marginHorizontal: 8}}
                  />
                ) : (
                  <>
                    <TouchableOpacity
                      style={styles.qtyBtn}
                      onPress={() => handleQuantity(item._id, -1)}>
                      <Icon name="remove" size={18} color="#0BBCB5" />
                    </TouchableOpacity>
                    <CustomText
                      fontFamily="medium"
                      fontSize="sm"
                      style={styles.qtyValue}>
                      {item.quantity}
                    </CustomText>
                    <TouchableOpacity
                      style={styles.qtyBtn}
                      onPress={() => handleQuantity(item._id, 1)}>
                      <Icon name="add" size={18} color="#0BBCB5" />
                    </TouchableOpacity>
                  </>
                )}
              </View>
            </View>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={{flex: 1, backgroundColor: '#fff'}}>
      <HeaderSection
        title="My Cart"
        onBack={() => navigation.goBack()}
        showCart={false}
        onCartPress={() => navigation.navigate('Cart')}
        // cartCount={3}
      />

      <View style={{flex: 1}}>
        {loading ? (
          <View style={styles.emptyCartContainer}>
            <ActivityIndicator size="large" color="#0BBCB5" />
            <CustomText
              fontFamily="medium"
              fontSize="md"
              style={styles.emptyCartText}>
              Loading cart...
            </CustomText>
          </View>
        ) : items.length === 0 ? (
          <View style={styles.emptyCartContainer}>
            <Icon name="shopping-cart" size={80} color="#ccc" />
            <CustomText
              fontFamily="semiBold"
              fontSize="lg"
              style={styles.emptyCartTitle}>
              No Products Found
            </CustomText>
            <CustomText
              fontFamily="regular"
              fontSize="sm"
              style={styles.emptyCartSubtitle}>
              Your cart is empty. Add some products to get started!
            </CustomText>
            <TouchableOpacity
              style={styles.shopNowButton}
              onPress={() => navigation.navigate('Home')}>
              <CustomText
                fontFamily="semiBold"
                fontSize="sm"
                style={styles.shopNowButtonText}>
                Shop Now
              </CustomText>
            </TouchableOpacity>
          </View>
        ) : (
          <ScrollView style={{flex: 1, marginBottom: 70}}>
            <>
              {/* Deliver to */}
              <View style={styles.deliverBox}>
                <View style={{flex: 1}}>
                  <CustomText
                    fontFamily="semiBold"
                    fontSize="xs"
                    style={styles.deliverLabel}>
                    Deliver to:
                  </CustomText>
                  <CustomText fontFamily="regular" style={styles.deliverValue}>
                    {selectedAddress
                      ? `${selectedAddress.street}, ${selectedAddress.city}, ${selectedAddress.state} - ${selectedAddress.zipcode}, ${selectedAddress.country}`
                      : 'Please select delivery address'}
                  </CustomText>
                </View>
                <TouchableOpacity
                  style={styles.changeBtn}
                  onPress={() => navigation.navigate('Dropdown')}>
                  <CustomText fontFamily="medium" style={styles.changeBtnText}>
                    Change
                  </CustomText>
                </TouchableOpacity>
              </View>

              <FlatList
                data={items}
                renderItem={renderCartItem}
                keyExtractor={item => item._id.toString()}
                scrollEnabled={false}
              />

              <View style={{height: 2, backgroundColor: '#eee'}}></View>

              {/* Coupon Section */}
              {/* <View
                style={{
                  backgroundColor: '#f9f9f9',
                  marginHorizontal: 11,
                  marginVertical: 5,
                  borderRadius: 8,
                }}>
                <View style={styles.couponBox}>
                  <TouchableOpacity
                    style={styles.priceHeader}
                    activeOpacity={1}
                    onPress={() => setShowCoupon(!showCoupon)}>
                    <CouponIcon
                      style={{
                        width: 20,
                        height: 20,
                        color: '#F89B29',
                        marginRight: 7,
                      }}
                    />
                    <CustomText
                      fontFamily="medium"
                      fontSize="sm"
                      style={styles.priceHeaderText}>
                      Apply Coupon
                    </CustomText>
                    <Icon
                      name={
                        showCoupon ? 'keyboard-arrow-up' : 'keyboard-arrow-down'
                      }
                      size={22}
                      color="#222"
                    />
                  </TouchableOpacity>
                  {showCoupon && (
                    <>
                      <View
                        style={{
                          borderTopWidth: 1,
                          borderColor: '#eee',
                          borderStyle: 'dotted',
                        }}></View>
                      <View style={styles.couponInputRow}>
                        <CustomText
                          fontFamily="semiBold"
                          fontSize="sm"
                          style={styles.couponInput}>
                          GET135CT
                        </CustomText>
                        <TouchableOpacity style={styles.couponApplyBtn}>
                          <CustomText
                            fontFamily="semiBold"
                            fontSize="sm"
                            style={styles.couponApplyText}>
                            APPLY
                          </CustomText>
                        </TouchableOpacity>
                      </View>
                      <LinearGradient
                        colors={[
                          '#FFAFDC80',
                          '#C8FFFD',
                          '#EBDCFF80',
                          '#FFFFFF',
                        ]}
                        start={{x: 0, y: 0}}
                        end={{x: 1, y: 0}}
                        style={styles.couponAppliedBox}>
                        <CustomText
                          fontFamily="regular"
                          fontSize="sm"
                          style={styles.couponAppliedText}>
                          GET135CT coupon applied{' '}
                          <CustomText
                            fontFamily="regular"
                            fontSize="xxs"
                            style={{color: '#6C7278'}}>
                            you save 200rs
                          </CustomText>
                        </CustomText>
                      </LinearGradient>
                    </>
                  )}
                </View>
              </View> */}

              {/* Price Details */}
              <View
                style={{
                  backgroundColor: '#f9f9f9',
                  marginHorizontal: 11,
                  borderRadius: 8,
                  marginBottom: 10,
                }}>
                <View style={styles.priceBox}>
                  <TouchableOpacity
                    style={styles.priceHeader}
                    activeOpacity={1}
                    onPress={() => setShowPriceDetails(!showPriceDetails)}>
                    <PriceIcon
                      style={{
                        width: 20,
                        height: 20,
                        color: '#F89B29',
                        marginRight: 7,
                      }}
                    />
                    <CustomText
                      fontFamily="medium"
                      fontSize="sm"
                      style={styles.priceHeaderText}>
                      Price Details
                    </CustomText>
                    <Icon
                      name={
                        showPriceDetails
                          ? 'keyboard-arrow-up'
                          : 'keyboard-arrow-down'
                      }
                      size={22}
                      color="#222"
                    />
                  </TouchableOpacity>
                  {showPriceDetails && (
                    <>
                      <View
                        style={{
                          borderTopWidth: 1,
                          borderColor: '#eee',
                          borderStyle: 'dotted',
                          marginBottom: 10,
                        }}></View>
                      <View style={styles.priceRowBox}>
                        <CustomText
                          fontFamily="medium"
                          fontSize="xsm"
                          style={
                            styles.priceLabel
                          }>{`Item Total (${items.length})`}</CustomText>
                        <CustomText
                          fontFamily="semiBold"
                          fontSize="xsm"
                          style={
                            styles.priceValue
                          }>{`₹${cartTotals.totalAmount.toFixed(
                          2,
                        )}`}</CustomText>
                      </View>
                      <View style={styles.priceRowBox}>
                        <CustomText
                          fontFamily="medium"
                          fontSize="xsm"
                          style={styles.priceLabel}>
                          Security Amount
                        </CustomText>
                        <CustomText
                          fontFamily="semiBold"
                          fontSize="xsm"
                          style={styles.priceValue}>
                          {cartTotals.net_advance_booking_amount > 0 ? cartTotals.net_advance_booking_amount : "00"}
                        </CustomText>
                      </View>
                      <View style={styles.priceRowBox}>
                        <View>
                          <CustomText
                            fontFamily="medium"
                            fontSize="xsm"
                            style={styles.priceLabel}>
                            Delivery Fee 15km
                          </CustomText>
                          <CustomText
                            fontFamily="medium"
                            fontSize="xxs"
                            style={styles.priceSubLabel}>
                            (Price of Pick and Drop)
                          </CustomText>
                        </View>
                        <CustomText
                          fontFamily="semiBold"
                          fontSize="xsm"
                          style={
                            styles.priceValue
                          }>{`₹${cartTotals.deliveryCharge.toFixed(
                          2,
                        )}`}</CustomText>
                      </View>

                      <View style={styles.priceRowBox}>
                        <CustomText
                          fontFamily="medium"
                          fontSize="xsm"
                          style={styles.priceLabel}>
                          Tax Charges
                        </CustomText>
                        <CustomText
                          fontFamily="semiBold"
                          fontSize="xsm"
                          style={styles.priceValue}>
                          00
                        </CustomText>
                      </View>
                      <View style={styles.priceRowBox}>
                        <CustomText
                          fontFamily="medium"
                          fontSize="xsm"
                          style={styles.priceLabel}>
                          Discount
                        </CustomText>
                        <CustomText
                          fontFamily="semiBold"
                          fontSize="xsm"
                          style={[styles.priceValue, {color: '#000'}]}>
                          00
                        </CustomText>
                      </View>
                      <View style={styles.priceDivider} />
                      <View style={styles.priceRowBox}>
                        <CustomText
                          fontFamily="semiBold"
                          fontSize="sm"
                          style={[styles.priceLabel, {color: '#0BBCB5'}]}>
                          Item Total
                        </CustomText>
                        <CustomText
                          fontFamily="semiBold"
                          fontSize="sm"
                          style={[
                            styles.priceValue,
                            {color: '#0BBCB5'},
                          ]}>{`₹${cartTotals.totalNeedToPay.toFixed(
                          2,
                        )}`}</CustomText>
                      </View>
                    </>
                  )}
                </View>
              </View>
            </>
          </ScrollView>
        )}

        {items.length > 0 && (
          <View
            style={[
              styles.bottomBar,
              {position: 'absolute', bottom: 0, left: 0, right: 0},
            ]}>
            {/* <TouchableOpacity onPress={() => navigation.navigate('payment', { amount: cartTotals.totalNeedToPay.toFixed(2) })}>
              <TouchableOpacity style={styles.paymentBtn} disabled={true}>
                <CustomText fontFamily="medium" fontSize="xs" style={styles.paymentBtnText}>Payment Method</CustomText>
                <Icon name="expand-more" size={22} color="#222" />
              </TouchableOpacity>
              <CustomText fontFamily="medium" fontSize="xxs" style={{ color: '#0BBCB5', lineHeight: 12 }}>PhonePe/Upi</CustomText>
            </TouchableOpacity> */}
            <TouchableOpacity
              onPress={() => setShowRentalPicker(true)}
              style={styles.placeOrderBtn2}>
              <CustomText
                fontFamily="semiBold"
                fontSize="sm"
                style={styles.placeOrderText2}>
                PLACE ORDER
              </CustomText>
            </TouchableOpacity>
          </View>
        )}
      </View>
      <PaymentModal
        visible={paymentVisible}
        onClose={() => setPaymentVisible(false)}
        amount={cartTotals.totalNeedToPay.toFixed(2)}
      />

      <RentalDatePicker
        visible={showRentalPicker}
        onClose={() => setShowRentalPicker(false)}
        onConfirm={handleRentalConfirm}
        productTitle="Cart Items"
      />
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
  backButton: {
    // padding: 8,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    // gap: 10,
  },
  headerTitle: {
    color: '#000',
    marginLeft: responsiveSize(2),
  },
  deliverBox: {
    backgroundColor: '#F5FFFA',
    borderRadius: responsiveSize(12),
    padding: responsiveSize(14),
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: responsiveSize(5),
    marginHorizontal: responsiveSize(12),
    marginBottom: responsiveSize(5),
  },
  deliverLabel: {
    color: '#000',
    marginBottom: responsiveSize(2),
  },
  deliverValue: {
    color: '#000',
    fontSize: responsiveSize(10),
  },
  changeBtn: {
    backgroundColor: '#0BBCB5',
    borderRadius: responsiveSize(8),
    marginLeft: responsiveSize(8),
    width: responsiveSize(80),
    height: responsiveSize(32),
    justifyContent: 'center',
    alignItems: 'center',
  },
  changeBtnText: {
    color: '#fff',
    fontSize: responsiveSize(11),
  },
  cartCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: responsiveSize(8),
    padding: responsiveSize(5),
    marginHorizontal: responsiveSize(12),
    marginBottom: responsiveSize(5),
  },
  cartImage: {
    width: responsiveSize(80),
    height: responsiveSize(80),
    borderRadius: responsiveSize(8),
    backgroundColor: '#eee',
  },
  cartTitle: {
    color: '#222',
    width: '90%',
    fontSize: responsiveSize(14),
  },
  cartSize: {
    color: '#888',
    fontSize: responsiveSize(12),
  },
  cartPrice: {
    color: '#222',
    marginRight: responsiveSize(8),
    lineHeight: responsiveSize(18),
    fontSize: responsiveSize(14),
  },
  cartStrike: {
    color: '#888',
    textDecorationLine: 'line-through',
    marginLeft: responsiveSize(4),
    lineHeight: responsiveSize(14),
    marginTop: responsiveSize(2),
    fontSize: responsiveSize(12),
  },
  bookingAmount: {
    color: '#888',
    fontSize: responsiveSize(12),
  },
  qtySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D8D8D8',
    borderRadius: responsiveSize(8),
    width: responsiveSize(64),
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    paddingVertical: responsiveSize(1),
    height: responsiveSize(28),
  },
  qtyBtn: {
    padding: responsiveSize(1),
  },
  qtyValue: {
    marginTop: 1,
    color: '#222',
    minWidth: responsiveSize(20),
    textAlign: 'center',
    fontSize: responsiveSize(14),
  },
  couponBox: {
    backgroundColor: '#fff',
    borderRadius: responsiveSize(12),
    margin: responsiveSize(12),
    borderWidth: 1,
    borderColor: '#eee',
  },
  couponHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveSize(8),
  },
  couponTitle: {
    color: '#222',
  },
  couponInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#0BBCB5',
    borderRadius: responsiveSize(8),
    height: responsiveSize(44),
    marginHorizontal: responsiveSize(10),
    justifyContent: 'space-between',
    paddingHorizontal: responsiveSize(10),
    marginBottom: responsiveSize(8),
    marginTop: responsiveSize(10),
  },
  couponInput: {
    flex: 1,
    color: '#222',
    lineHeight: responsiveSize(16),
    fontSize: responsiveSize(14),
  },
  couponApplyBtn: {
    backgroundColor: '#fff',
    borderRadius: responsiveSize(8),
    // borderWidth: 1,
    // borderColor: '#0BBCB5',
  },
  couponApplyText: {
    color: '#0BBCB5',
    lineHeight: responsiveSize(16),
    fontSize: responsiveSize(14),
  },
  couponAppliedBox: {
    backgroundColor: '#F3F8F7',
    borderRadius: responsiveSize(8),
    padding: responsiveSize(6),
    borderWidth: 1,
    borderColor: '#B6E2DD',
    marginHorizontal: responsiveSize(10),
    marginBottom: responsiveSize(10),
    height: responsiveSize(32),
  },
  couponAppliedText: {
    color: '#6C7278',
    lineHeight: responsiveSize(16),
    fontSize: responsiveSize(14),
  },
  priceBox: {
    backgroundColor: '#fff',
    borderRadius: responsiveSize(12),
    margin: responsiveSize(12),
    borderWidth: 1,
    borderColor: '#eee',
  },
  priceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveSize(8),
    marginHorizontal: responsiveSize(10),
    marginTop: responsiveSize(10),
  },
  priceHeaderText: {
    color: '#222',
    flex: 1,
    fontSize: responsiveSize(14),
  },
  priceRowBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: responsiveSize(6),
    marginHorizontal: responsiveSize(10),
  },
  priceLabel: {
    color: '#717171',
    fontSize: responsiveSize(13),
    lineHeight: responsiveSize(15),
  },
  priceValue: {
    color: '#222',
    fontSize: responsiveSize(13),
  },
  priceSubLabel: {
    color: '#0BBCB5',
    fontSize: responsiveSize(10),
    marginBottom: responsiveSize(2),
    lineHeight: responsiveSize(11),
  },
  priceDivider: {
    borderTopWidth: 1,
    borderColor: '#0BBCB5',
    borderStyle: 'dashed',
    marginVertical: responsiveSize(5),
    marginHorizontal: responsiveSize(10),
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: responsiveSize(18),
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    justifyContent: 'space-between',
    boxShadow: '0px 0px 4px 0px #00000040',
  },
  paymentBtn: {
    marginRight: responsiveSize(8),
    flexDirection: 'row',
    alignItems: 'center',
  },
  paymentBtnText: {
    color: '#000',
    lineHeight: responsiveSize(14),
    fontSize: responsiveSize(13),
  },
  placeOrderBtn2: {
    flex: 1.2,
    backgroundColor: '#0BBCB5',
    borderRadius: responsiveSize(8),
    paddingVertical: responsiveSize(10),
    alignItems: 'center',
  },
  placeOrderText2: {
    color: '#fff',
    fontSize: responsiveSize(14),
  },
  emptyCartContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: responsiveSize(20),
    minHeight: '100%',
  },
  emptyCartTitle: {
    color: '#333',
    marginTop: responsiveSize(20),
    marginBottom: responsiveSize(10),
    textAlign: 'center',
  },
  emptyCartSubtitle: {
    color: '#666',
    textAlign: 'center',
    marginBottom: responsiveSize(30),
    lineHeight: responsiveSize(20),
  },
  emptyCartText: {
    color: '#666',
    marginTop: responsiveSize(10),
  },
  shopNowButton: {
    backgroundColor: '#0BBCB5',
    paddingHorizontal: responsiveSize(30),
    paddingVertical: responsiveSize(12),
    borderRadius: responsiveSize(8),
  },
  shopNowButtonText: {
    color: '#fff',
  },
});

export default CartContent;
