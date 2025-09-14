import React, {useState} from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import HomeIcon from '../../assets/icons/home4.svg'; 
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {Text} from '../../components/Theme';
import {useNavigation, useRoute} from '@react-navigation/native';
import HeaderSection from '../../components/header/HederSection';
import UpiIcon from '../../assets/icons/upi.svg';
import PhonePeIcon from '../../assets/icons/phonepe.svg';
import CustomBottomTabBar from '../../components/customBottomTabBar/CustomBottomTabBar';
import WalletIcon from '../../assets/icons/walleticon3.svg';
import RazorpayCheckout from 'react-native-razorpay';
import {getPaymentOptions} from '../../config/razorpay';
import Toast from 'react-native-toast-message';
import {API_URL_CONFIG} from '../../config/env';
import {orderApi} from '../../mocks/order';
import {useSelector} from 'react-redux';
import { authApi } from '../../mocks/auth';

const {width} = Dimensions.get('window');
const responsiveSize = size => (width / 375) * size;

const PaymentContent = () => {
  const [upiExpanded, setUpiExpanded] = useState(true);
  const [selectedUpi, setSelectedUpi] = useState('PhonePe');
  const [isLoading, setIsLoading] = useState(false);
  const selectedAddress = useSelector(state => state.address.selectedAddress);
  // console.log("selectedAddress", selectedAddress)
  const navigation = useNavigation();
  const route = useRoute();
  const amount = parseFloat(route.params?.amount) || 812;
  

  const handleRazorpayPayment = async () => {
    if (isLoading) return;
    setIsLoading(true);
    try {
      const orderData = {
        paymentMode: 'card/wallet/cod',
        paymentMethodType: 'Razorpay',
        purchaseType: 'delivery/pickup',
        cod: 0, // 0 for online payment
        addressType: selectedAddress?.addressType,
        houseNo: selectedAddress?.street,
        address: selectedAddress?.street,
        city: selectedAddress?.city,
        state: selectedAddress?.state,
        country: selectedAddress?.country,
        zipcode: selectedAddress?.zipcode,
        lat: 56.6148679,
        long: -112.2966054,
        note: 'order booking....',
      };

      const placeOrderResponse = await orderApi.placeOrder(orderData);
      console.log('placeOrderResponse', placeOrderResponse);

      // Check for error response
      if (placeOrderResponse?.error || placeOrderResponse?.error?.msg) {
        console.log('placeOrderResponse error =------------');
        Toast.show({
          type: 'error',
          text1:
            placeOrderResponse?.error?.msg ||
            placeOrderResponse.error ||
            'Order placement failed',
        });
        return;
      }

      if (placeOrderResponse?.orderInfo?._id) {
        console.log(
          'placeOrderResponse orderInfo =------------',
          placeOrderResponse?.orderInfo?._id,
        );
        const data = {
          amount: amount, // In INR (will be converted to paise internally)
          currency: 'INR',
          orderId: placeOrderResponse?.orderInfo?._id, // Optional, default is INR
        };
        // STEP 1: Create Razorpay order from your backend
        const token = await authApi.getToken();
        const orderResponse = await fetch(
          `${API_URL_CONFIG}/payment/create_payment`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(data),
          },
        );
        const responseText = await orderResponse.text();
        console.log("Raw response from payment API:", responseText);
        let order;
        try {
          order = JSON.parse(responseText);
          console.log("Parsed order:", order);
        } catch (e) {
          console.error('JSON parsing failed:', e.message);
        }

        if (!order.paymentId) {
          Toast.show({type: 'error', text1: 'Order creation failed'});
          return;
        }

        // STEP 2: Prepare payment options
        const options = {
          description: 'Payment for your order',
          image: HomeIcon,
          currency: 'INR',
          key: 'rzp_test_KWgyndyE3zYUhN',
          amount: amount * 100,
          name: 'Ding Dong',
          order_id: order.paymentId, // ✅ REQUIRED for signature verification
          prefill: {
            email: 'test@test.com',
            contact: '9999999999',
            name: 'Test User',
          },
          theme: {color: '#0BBCB5'},
          notes: {
            address: 'Ding Dong Corporate Office',
          },
          modal: {
            ondismiss: () => {
              console.log('Payment modal dismissed');
            },
          },
          method: {
            upi: true,
            card: true,
            netbanking: true,
            emi: false,
            paylater: false,
            wallet: false,
          },
        };

        // console.log("options", options)

        RazorpayCheckout.open(options)
          .then(async data => {
            // console.log('Razorpay Payment Success:', data);

            // STEP 3: Verify signature on backend
            const verifyResponse = await fetch(
              `${API_URL_CONFIG}/payment/verify_payment`,
              {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                  razorpay_order_id: data.razorpay_order_id,
                  razorpay_payment_id: data.razorpay_payment_id,
                  razorpay_signature: data.razorpay_signature,
                }),
              },
            );

            const verifyResult = await verifyResponse.json();
            console.log("verifyResult", verifyResult)

            if (verifyResponse.ok) {
              const statusData = {
                orderId: placeOrderResponse?.orderInfo?._id,
                paymentStatus: 'completed',
              };
              const updateOrderStatusResponse =
                await orderApi.updateOrderStatus(statusData);
              console.log("updateOrderStatusResponse", updateOrderStatusResponse);
              Toast.show({type: 'success', text1: 'Payment Verified!'});
              setTimeout(() => navigation.navigate('PaymentSuccess'), 1200);
            } else {
              const statusData = {
                orderId: placeOrderResponse?.orderInfo?._id,
                status: 'failed',
              };
              const updateOrderStatusResponse =
                await orderApi.updateOrderStatus(statusData);
              console.log("updateOrderStatusResponse", updateOrderStatusResponse)
              Toast.show({
                type: 'error',
                text1: verifyResult.message || 'Verification failed',
              });
              setTimeout(() => navigation.navigate('PaymentFailure'), 1200);
            }
          })
          .catch(error => {
            console.log('Payment Error:', error);

            // Check if it's a stock error or payment error
            if (error.code === 'PAYMENT_CANCELLED') {
              Toast.show({type: 'info', text1: 'Payment cancelled'});
            } else {
              Toast.show({type: 'error', text1: 'Payment failed'});
              setTimeout(() => navigation.navigate('PaymentFailure'), 1200);
            }
          });
      } else {
        Toast.show({type: 'error', text1: 'Order creation failed'});
        return;
      }
    } catch (err) {
      console.log('Error:', err);
      // Toast.show({ type: 'error', text1: 'Something went wrong' });
      // setTimeout(() => navigation.navigate('PaymentFailure'), 1200);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCODPayment = async () => {
    if (isLoading) return;
    setIsLoading(true);
    try {
      const orderData = {
        paymentMode: 'cod',
        paymentMethodType: 'COD',
        purchaseType: 'delivery/pickup',
        cod: 1, // 1 for COD payment
        addressType: selectedAddress?.addressType,
        houseNo: selectedAddress?.street,
        address: selectedAddress?.street,
        city: selectedAddress?.city,
        state: selectedAddress?.state,
        country: selectedAddress?.country,
        zipcode: selectedAddress?.zipcode,
        lat: 56.6148679,
        long: -112.2966054,
        note: 'note add here',
      };

      const placeOrderResponse = await orderApi.placeOrder(orderData);
      console.log('COD placeOrderResponse', placeOrderResponse);

      // Check for error response
      if (placeOrderResponse?.error && !placeOrderResponse?.success) {
        Toast.show({
          type: 'error',
          text1:
            placeOrderResponse?.error?.msg ||
            placeOrderResponse.error ||
            'Order placement failed',
        });
        return;
      }

      if (placeOrderResponse?.orderInfo?._id) {
        Toast.show({type: 'success', text1: 'Order placed successfully!'});
        setTimeout(() => navigation.navigate('PaymentSuccess'), 1200);
      } else {
        Toast.show({type: 'error', text1: 'Order creation failed'});
      }
    } catch (err) {
      console.log('COD Error:', err);
      Toast.show({type: 'error', text1: 'Something went wrong'});
      setTimeout(() => navigation.navigate('PaymentFailure'), 1200);
    } finally {
      setIsLoading(false);
    }
  };
  const renderRadioCircle = selected => (
    <View style={styles.radioCircle(selected)}>
      {selected && <View style={styles.radioCircleInner} />}
    </View>
  );

  const paymentMethods = [
    {
      title: 'Credit / Debit',
      icon: (
        <MaterialCommunityIcons
          name="credit-card-outline"
          size={responsiveSize(20)}
          color="#0BBCB5"
        />
      ),
      onPress: () => handleRazorpayPayment('card'),
    },
    {
      title: 'Net Banking',
      icon: (
        <MaterialCommunityIcons
          name="bank-outline"
          size={responsiveSize(20)}
          color="#0BBCB5"
        />
      ),
      onPress: () => handleRazorpayPayment('netbanking'),
    },
    {
      title: 'Wallet',
      icon: <WalletIcon />,
      onPress: () => handleRazorpayPayment('wallet'),
    },
    // {
    //   title: 'Cash on Delivery',
    //   icon: (
    //     <MaterialCommunityIcons
    //       name="cash-multiple"
    //       size={responsiveSize(20)}
    //       color="#0BBCB5"
    //     />
    //   ),
    //   onPress: () => handleCODPayment(),
    // },
  ];

  return (
    <View style={styles.container}>
      <HeaderSection title="Payment" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.amountBox}>
          <TouchableOpacity style={styles.amountRow}>
            <View style={styles.amountLabelContainer}>
              <Text
                fontFamily="medium"
                fontSize="sm"
                style={styles.amountLabel}>
                Total Amount
              </Text>
              <Icon
                name="chevron-down-outline"
                size={responsiveSize(17)}
                color="#000"
              />
            </View>
            <View style={styles.amountValueContainer}>
              <Text
                fontFamily="medium"
                fontSize="sm"
                style={styles.amountValue}>{`₹${amount}.00`}</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.amountBox}>
          <View style={styles.sectionBox}>
            <View style={styles.section}>
              <TouchableOpacity
                style={styles.sectionHeader}
                onPress={() => setUpiExpanded(v => !v)}>
                <View style={styles.sectionHeaderLeft}>
                  <UpiIcon
                    width={responsiveSize(20)}
                    height={responsiveSize(20)}
                  />
                  <Text
                    fontFamily="medium"
                    fontSize="xs"
                    style={styles.sectionTitle}>
                    UPI
                  </Text>
                </View>
                <Icon
                  name={
                    upiExpanded ? 'chevron-up-outline' : 'chevron-down-outline'
                  }
                  size={responsiveSize(18)}
                  color="#222"
                  style={styles.sectionHeaderIcon}
                />
              </TouchableOpacity>
              <View style={styles.divider} />
              {upiExpanded && (
                <View style={styles.upiOptions}>
                  <TouchableOpacity
                    style={styles.upiOption}
                    onPress={() => setSelectedUpi('PhonePe')}>
                    {renderRadioCircle(selectedUpi === 'PhonePe')}
                    <Text
                      fontFamily="medium"
                      fontSize="xs"
                      style={styles.upiLabel}>
                      PhonePe
                    </Text>
                  </TouchableOpacity>
                  {selectedUpi === 'PhonePe' && (
                    <TouchableOpacity
                      style={[
                        styles.payBtn,
                        isLoading && styles.payBtnDisabled,
                      ]}
                      onPress={() => handleRazorpayPayment('upi')}
                      disabled={isLoading}>
                      {isLoading ? (
                        <ActivityIndicator size="small" color="#fff" />
                      ) : (
                        <Text
                          fontFamily="semiBold"
                          fontSize="sm"
                          style={styles.payBtnText}>{`Pay ₹${amount}.00`}</Text>
                      )}
                    </TouchableOpacity>
                  )}
                  <TouchableOpacity
                    style={styles.addUpiRow}
                    onPress={() => setSelectedUpi('AddNew')}>
                    <View style={styles.addUpiLeft}>
                      {renderRadioCircle(selectedUpi === 'AddNew')}
                      <Text
                        fontFamily="medium"
                        fontSize="xs"
                        style={styles.addUpiText}>
                        Add new UPI ID
                      </Text>
                    </View>
                    <PhonePeIcon />
                  </TouchableOpacity>
                  {selectedUpi === 'AddNew' && (
                    <TouchableOpacity
                      style={[
                        styles.payBtn,
                        isLoading && styles.payBtnDisabled,
                      ]}
                      onPress={() => handleRazorpayPayment('upi')}
                      disabled={isLoading}>
                      {isLoading ? (
                        <ActivityIndicator size="small" color="#fff" />
                      ) : (
                        <Text
                          fontFamily="semiBold"
                          fontSize="sm"
                          style={styles.payBtnText}>{`Pay ₹${amount}.00`}</Text>
                      )}
                    </TouchableOpacity>
                  )}
                </View>
              )}
            </View>
          </View>
        </View>

        {/* Other payment methods */}
        {paymentMethods.map((method, index) => (
          <TouchableOpacity
            key={index}
            style={styles.sectionBox}
            onPress={method.onPress}>
            <View style={styles.sectionCollapsed}>
              <View style={styles.sectionHeader}>
                <View style={styles.sectionHeaderLeft}>
                  {method.icon}
                  <Text
                    fontFamily="medium"
                    fontSize="xs"
                    style={styles.sectionTitle}>
                    {method.title}
                  </Text>
                </View>
                <Icon
                  name="chevron-down-outline"
                  size={responsiveSize(18)}
                  color="#222"
                  style={styles.sectionHeaderIcon}
                />
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View>
        <CustomBottomTabBar
          state={{
            index: 0, // highlight Home, change as needed
            routes: [
              {key: 'Home', name: 'Home'},
              {key: 'Idea', name: 'Idea'},
              {key: 'Category', name: 'Category'},
              {key: 'Order', name: 'Order'},
              {key: 'Cart', name: 'Cart'},
            ],
          }}
          descriptors={{
            Home: {options: {}},
            Idea: {options: {}},
            Category: {options: {}},
            Order: {options: {}},
            Cart: {options: {}},
          }}
          navigation={navigation}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    padding: responsiveSize(11),
    paddingBottom: responsiveSize(32),
  },
  amountBox: {
    paddingVertical: responsiveSize(8),
    paddingHorizontal: responsiveSize(10),
    backgroundColor: '#f9f9f9',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: responsiveSize(10),
    marginBottom: responsiveSize(5),
  },
  amountRow: {
    backgroundColor: '#0BBCB51A',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    height: responsiveSize(47),
    borderRadius: responsiveSize(10),
    paddingHorizontal: responsiveSize(10),
  },
  amountLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: responsiveSize(3),
  },
  amountValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: responsiveSize(4),
  },
  amountLabel: {
    color: '#222',
  },
  amountValue: {
    color: '#0BBCB5',
  },
  sectionBox: {
    backgroundColor: '#f9f9f9',
    borderRadius: responsiveSize(10),
    marginBottom: responsiveSize(5),
    width: '100%',
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: responsiveSize(12),
    width: '100%',
  },
  sectionCollapsed: {
    backgroundColor: '#fff',
    borderRadius: responsiveSize(4),
    width: '94%',
    alignSelf: 'center',
    marginVertical: responsiveSize(10),
    height: responsiveSize(48),
    justifyContent: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: responsiveSize(6),
    marginHorizontal: responsiveSize(10),
    height: responsiveSize(48),
    borderRadius: responsiveSize(4),
  },
  sectionHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: responsiveSize(4),
  },
  sectionHeaderIcon: {
    marginLeft: 'auto',
  },
  sectionTitle: {
    color: '#000',
    lineHeight: responsiveSize(15),
  },
  divider: {
    width: '100%',
    height: responsiveSize(1),
    backgroundColor: '#D4D4D4',
  },
  upiOptions: {
    paddingVertical: responsiveSize(0),
  },
  upiOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: responsiveSize(8),
    height: responsiveSize(45),
    marginLeft: responsiveSize(10),
  },
  upiLabel: {
    color: '#6C7278',
  },
  radioCircle: selected => ({
    width: responsiveSize(18),
    height: responsiveSize(18),
    borderRadius: responsiveSize(9),
    borderWidth: responsiveSize(2),
    borderColor: selected ? '#0BBCB5' : '#bbb',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    marginRight: responsiveSize(4),
  }),
  radioCircleInner: {
    width: responsiveSize(8),
    height: responsiveSize(8),
    borderRadius: responsiveSize(4),
    backgroundColor: '#0BBCB5',
  },
  addUpiRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: responsiveSize(10),
    marginVertical: responsiveSize(10),
  },
  addUpiLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: responsiveSize(4),
  },
  addUpiText: {
    color: '#888',
  },
  payBtn: {
    backgroundColor: '#0BBCB5',
    borderRadius: responsiveSize(8),
    marginVertical: responsiveSize(7),
    alignItems: 'center',
    height: responsiveSize(35),
    justifyContent: 'center',
    marginHorizontal: responsiveSize(20),
  },
  payBtnText: {
    color: '#fff',
  },
});

export default PaymentContent;
