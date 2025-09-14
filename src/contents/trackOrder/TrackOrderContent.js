import React from 'react';
import {View, StyleSheet, ScrollView, Dimensions, Image} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import {Text} from '../../components/Theme';
// Import SVG icons
import BookingIcon from '../../assets/icons/track/booking.svg';
import DeliveryIcon from '../../assets/icons/track/delivery.svg';
import ProductIcon from '../../assets/icons/track/product.svg';
import RefundIcon from '../../assets/icons/track/refund.svg';
import ReturnIcon from '../../assets/icons/track/return.svg';
import SubmissionIcon from '../../assets/icons/track/submission.svg';
import HeaderSection from '../../components/header/HederSection';
import CustomBottomTabBar from '../../components/customBottomTabBar/CustomBottomTabBar';
import {API_URL_CONFIG} from '../../config/env';

const {width: screenWidth, height: screenHeight} = Dimensions.get('window');

const steps = [
  {
    key: 'booking',
    label: 'Booking Date',
    Icon: <BookingIcon height={26} width={26} />,
    color: '#000000',
    desc: 'We have received your order',
    date: '12:45 September 9,2018',
  },
  {
    key: 'delivery',
    label: 'Delivery Date',
    Icon: <DeliveryIcon height={26} width={26} />,
    color: '#000000',
    desc: 'We have received your order',
    date: '12:45 September 9,2018',
  },
  {
    key: 'return',
    label: 'Return Date',
    Icon: <ReturnIcon height={26} width={26} />,
    color: '#000000',
    desc: 'We have received your order',
    date: '12:45 September 9,2018',
  },
  {
    key: 'submission',
    label: 'Submission of Product',
    Icon: <SubmissionIcon height={26} width={26} />,
    color: '#000000',
    desc: 'We have received your order',
    date: '12:45 September 9,2018',
  },
  {
    key: 'verification',
    label: 'Product Verification',
    Icon: <ProductIcon height={26} width={26} />,
    color: '#000000',
    desc: 'We have received your order',
    date: '12:45 September 9,2018',
  },
  {
    key: 'refund',
    label: 'Refund',
    Icon: <RefundIcon height={26} width={26} />,
    color: '#000000',
    desc: 'We have received your order',
    date: '12:45 September 9,2018',
  },
];

const TrackOrderContent = () => {
  const route = useRoute();
  const order = route.params?.order || '';
  const navigation = useNavigation();
  console.log('order', order);
  const imageUrl =
    order && order.image
      ? {
          uri: order.image.startsWith('http')
            ? order.image.mainImage
            : `${API_URL_CONFIG}/uploads/products/${order.image}`,
        }
      : require('../../assets/images/kid1.png');
  return (
    <View style={styles.mainContainer}>
      {/* Header */}
      <HeaderSection
        title="Track Order"
        onBack={() => navigation.goBack()}
        showCart={false}
        onCartPress={() => navigation.navigate('Cart')}
      />

      <ScrollView
        style={styles.containerStyle}
        contentContainerStyle={styles.scrollContent}>
        {/* Product Card */}
        <View style={styles.productCard}>
          <View style={styles.productRow}>
            <View style={styles.productImage}>
              {/* <Kid width={screenWidth * 0.2} height={screenWidth * 0.2} preserveAspectRatio="xMidYMid slice" /> */}
              <Image
                source={imageUrl}
                style={{width: screenWidth * 0.2, height: screenWidth * 0.2}}
                resizeMode="contain"
              />
            </View>
            <View style={styles.productDetails}>
              <Text
                fontFamily="medium"
                fontSize="xs"
                numberOfLines={2}
                style={styles.productTitle}>
                {order?.title}
              </Text>
              <Text fontFamily="medium" fontSize="xs" style={styles.productSub}>
                D4, Palasiya
              </Text>
              <Text
                fontFamily="medium"
                fontSize="md"
                style={styles.productPrice}>
                ₹{`${order?.pricepaid}.00`}
              </Text>
            </View>
          </View>
        </View>

        {/* Track Order Title */}
        <View style={styles.trackHeaderRow}>
          <Text fontFamily="semiBold" fontSize="sm" style={styles.trackHeader}>
            Track order
          </Text>
          {/* <Text fontFamily="medium" fontSize="xxs" style={styles.trackOrderId}>
            #452655
          </Text> */}
        </View>
        <View style={styles.divider} />

        {/* Stepper */}
        <View style={styles.stepperWrap}>
          {steps.map((step, idx) => (
            <View key={step.key} style={styles.stepContainer}>
              <View style={styles.stepIconContainer}>
                <Text>{step.Icon}</Text>
                {idx !== steps.length - 1 && <View style={styles.stepLine} />}
              </View>
              <View style={styles.stepContent}>
                <Text
                  fontFamily="medium"
                  style={[styles.stepLabel, {color: step.color}]}>
                  {step.label}
                </Text>
                <Text
                  fontFamily="regular"
                  fontSize="sm"
                  style={styles.stepDesc}>
                  {step.desc}
                </Text>
                <Text fontFamily="light" fontSize="xs" style={styles.stepDate}>
                  {step.date}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.bottomTabContainer}>
        <CustomBottomTabBar
          state={{
            index: 0,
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
  mainContainer: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  containerStyle: {
    flex: 1,
    marginHorizontal: screenWidth * 0.03,
    backgroundColor: '#fff',
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginTop: 5,
  },
  scrollContent: {
    paddingHorizontal: screenWidth * 0.04,
    paddingVertical: screenHeight * 0.01,
  },
  productCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: screenWidth * 0.02,
    paddingVertical: screenHeight * 0.01,
    marginBottom: screenHeight * 0.02,
    borderWidth: 1,
    borderColor: '#eee',
    marginTop: 0,
    boxShadow: '2px 4px 8px 0px #0000000D',
  },
  productRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  productImage: {
    borderRadius: 4,
    height: screenWidth * 0.2,
    width: screenWidth * 0.2,
  },
  productDetails: {
    marginLeft: screenWidth * 0.02,
    flex: 1,
  },
  productTitle: {
    color: '#222',
    lineHeight: 16,
  },
  productSub: {
    color: '#888',
  },
  productPrice: {
    color: '#222',
  },
  trackHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: screenWidth * 0.04,
  },
  trackHeader: {
    color: '#222',
  },
  trackOrderId: {
    color: '#686868',
  },
  divider: {
    height: 1,
    backgroundColor: '#C5C5C5',
    marginHorizontal: screenWidth * 0.04,
    marginVertical: screenHeight * 0.005,
  },
  stepperWrap: {
    marginHorizontal: screenWidth * 0.02,
    marginTop: screenHeight * 0.01,
    marginBottom: screenHeight * 0.03,
  },
  stepContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  stepIconContainer: {
    alignItems: 'center',
    width: screenWidth * 0.1,
  },
  stepLine: {
    width: 1,
    flex: 1,
    borderLeftWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#686868',
    marginVertical: 2,
    borderDashPattern: [2, 4],
  },
  stepContent: {
    flex: 1,
    paddingBottom: screenHeight * 0.02,
  },
  stepLabel: {
    fontSize: screenWidth * 0.037,
  },
  stepDesc: {
    color: '#525252',
  },
  stepDate: {
    color: '#585858',
  },
  bottomTabContainer: {
    width: '100%',
  },
});

export default TrackOrderContent;
