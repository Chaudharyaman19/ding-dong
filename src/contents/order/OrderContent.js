import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  FlatList,
  Platform,
  Dimensions,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useNavigation} from '@react-navigation/native';
import {Text} from '../../components/Theme';
import Ionicons from 'react-native-vector-icons/Ionicons';
import HeaderSection from '../../components/header/HederSection';
import ArrowRightIcon from '../../assets/icons/arrowright.svg';
import KidIcon from '../../assets/images/kid.svg';
import CustomBottomTabBar from '../../components/customBottomTabBar/CustomBottomTabBar';
import {orderApi} from '../../mocks/order';
import {API_URL_CONFIG} from '../../config/env';

const {width, height} = Dimensions.get('window');
const scale = width / 375; // Using 375 as base width (iPhone standard)

const normalize = size => {
  return Math.round(scale * size);
};

// Updated status mapping for real order statuses
// const statusText = {
//   pending: { label: 'Order Placed on', color: '#FF9800', highlight: '#FF9800' },
//   confirmed: { label: 'Order Confirmed on', color: '#2196F3', highlight: '#2196F3' },
//   processing: { label: 'Processing on', color: '#9C27B0', highlight: '#9C27B0' },
//   shipped: { label: 'Shipped on', color: '#607D8B', highlight: '#607D8B' },
//   delivered: { label: 'Delivered on', color: '#4CAF50', highlight: '#4CAF50' },
//   cancelled: { label: 'Cancelled on', color: '#F44336', highlight: '#F44336' },
//   returned: { label: 'Returned on', color: '#FF5722', highlight: '#FF5722' },
//   rejected: { label: 'Rejected on', color: '#F44336', highlight: '#F44336' },
// };
const statusText = {
  pending: {label: 'Order Placed on', color: '#607D8B', highlight: '#607D8B'},
  confirmed: {
    label: 'Order Confirmed on',
    color: '#607D8B',
    highlight: '#607D8B',
  },
  processing: {label: 'Processing on', color: '#607D8B', highlight: '#607D8B'},
  shipped: {label: 'Shipped on', color: '#607D8B', highlight: '#607D8B'},
  delivered: {label: 'Delivered on', color: '#4CAF50', highlight: '#4CAF50'},
  cancelled: {label: 'Cancelled on', color: '#F44336', highlight: '#F44336'},
  returned: {label: 'Returned on', color: '#FF5722', highlight: '#FF5722'},
  rejected: {label: 'Rejected on', color: '#F44336', highlight: '#F44336'},
};

const item = {
  id: '123456',
  image: <KidIcon />,
  title: 'Sample Product',
  seller: 'Sample Seller',
  price: 999,
  statusTimeline: [
    {label: 'Order Confirmed', date: '12:45 September 9,2018'},
    {label: 'Delivered', date: '12:45 September 12,2018'},
  ],
  priceDetails: {
    price: 999,
    delivery: 40,
    security: 50,
    tax: 18,
    discount: '-100',
    total: 1007,
    payment: 'Credit Card',
  },
};

const OrderContent = () => {
  const navigation = useNavigation();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 10; // Number of orders per page

  // Function to format date
  const formatDate = dateString => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  // Function to transform API data to component format
  const transformOrderData = apiOrders => {
    return apiOrders.map(order => {
      // Get the first product from ordersData for display
      const firstProduct =
        order.ordersData && order.ordersData.length > 0
          ? order.ordersData[0]
          : null;

      const transformedOrder = {
        id: order._id,
        orderNumber: order.orderNumber,
        status: order.status,
        date: formatDate(order.createdAt),
        title: firstProduct?.productData?.title || 'Product',
        productType: firstProduct?.productData?.advance_booking_amount
          ? 'Rental'
          : 'Buying',
        image: firstProduct?.productData?.mainImage || '',
        orderTotal: order.orderTotal,
        pricepaid: order.pricepaid,
        paymentStatus: order.paymentStatus,
        // Add more fields as needed
        originalOrder: order, // Keep original data for detail view
      };

      console.log('Transformed order:', {
        id: transformedOrder.id,
        title: transformedOrder.title,
        image: transformedOrder.image,
        productData: firstProduct?.productData,
      });

      return transformedOrder;
    });
  };

  // Function to fetch orders
  const fetchOrders = async (isRefresh = false, loadMore = false) => {
    try {
      if (isRefresh) {
        setPage(1);
        setHasMore(true);
      }

      if (!isRefresh && !loadMore) {
        setLoading(true);
      }

      if (loadMore) {
        setLoadingMore(true);
      }

      setError(null);

      const currentPage = loadMore ? page + 1 : 1;
      const response = await orderApi.getUserOrders(currentPage, limit, 'complete');

      if (response && response.success && response.allData) {
        const transformedOrders = transformOrderData(response.allData);

        if (isRefresh || !loadMore) {
          setOrders(transformedOrders);
        } else {
          setOrders(prevOrders => [...prevOrders, ...transformedOrders]);
        }

        // Update pagination info
        if (response.totalPages) {
          setTotalPages(response.totalPages);
        }

        // Check if there are more pages
        if (loadMore) {
          setPage(currentPage);
          setHasMore(currentPage < (response.totalPages || 1));
        }
        // If no orders returned and it's not the first page, we've reached the end
        if (transformedOrders.length === 0 && loadMore) {
          setHasMore(false);
        }
      } else {
        if (!loadMore) {
          setError('Failed to fetch orders');
        }
      }
    } catch (err) {
      //console.error('Error fetching orders:', err);
      if (!loadMore) {
        setError('Error loading orders');
      }
    } finally {
      setLoading(false);
      if (isRefresh) {
        setRefreshing(false);
      }
      if (loadMore) {
        setLoadingMore(false);
      }
    }
  };

  // Function to handle pull-to-refresh
  const onRefresh = async () => {
    setRefreshing(true);
    await fetchOrders(true);
  };

  // Function to handle load more
  const handleLoadMore = useCallback(async () => {
    if (!loadingMore && hasMore) {
      await fetchOrders(false, true);
    }
  }, [loadingMore, hasMore, page]);

  // Function to render footer for loading more
  const renderFooter = useCallback(() => {
    if (loadingMore) {
      return (
        <View style={styles.footerLoader}>
          <ActivityIndicator size="small" color="#0BBCB5" />
          <Text
            fontFamily="medium"
            fontSize="sm"
            style={styles.loadingMoreText}>
            Loading more orders...
          </Text>
        </View>
      );
    }

    if (!hasMore && orders.length > 0) {
      return (
        <View style={styles.footerLoader}>
          <Text fontFamily="medium" fontSize="sm" style={styles.noMoreText}>
            No more orders to load
          </Text>
        </View>
      );
    }

    return null;
  }, [loadingMore, hasMore, orders.length]);

  // Load orders on component mount
  useEffect(() => {
    fetchOrders();
  }, []);

  const renderStars = count => (
    <View style={{flexDirection: 'row', marginVertical: normalize(2)}}>
      {[1, 2, 3, 4, 5].map(i => (
        <Icon
          key={i}
          name="star"
          size={normalize(20)}
          color={i <= count ? '#FFC107' : '#E0E0E0'}
          style={{marginRight: normalize(2)}}
        />
      ))}
    </View>
  );

  const renderOrder = useCallback(
    ({item}) => {
      const status = statusText[item.status] || statusText.pending;
      return (
        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate('OrderDetail', {order: item})}
          activeOpacity={0.8}>
          <View style={{flexDirection: 'row'}}>
            {item.image ? (
              <Image
                source={{
                  uri: `${API_URL_CONFIG}/uploads/products/${item.image}`,
                }}
                style={styles.image}
                resizeMode="cover"
                defaultSource={require('../../assets/images/product1.png')}
                onError={() =>
                  console.log('Image failed to load for:', item.image)
                }
              />
            ) : (
              <KidIcon style={styles.image} />
            )}
            <View style={{flex: 1, marginLeft: normalize(10)}}>
              <Text
                fontFamily="medium"
                fontSize="xs"
                style={[styles.statusText, {color: status.color}]}>
                <Text
                  fontFamily="medium"
                  fontSize="xs"
                  style={{color: status.highlight}}>
                  {status.label} {item.date}
                </Text>
              </Text>
              <Text
                fontFamily="medium"
                fontSize="xs"
                style={styles.title}
                numberOfLines={item.rating ? 1 : 2}>
                {item.title}
              </Text>
              <Text fontFamily="medium" style={styles.productType}>
                Product:{' '}
                <Text
                  fontFamily="medium"
                  style={{
                    color:
                      item.productType === 'Rental' ? '#0BBCB5' : '#056C47',
                    fontSize: normalize(11),
                  }}>
                  {item.productType}
                </Text>
              </Text>
              <Text
                fontFamily="medium"
                fontSize="xxs"
                style={styles.orderNumber}>
                {`Order: ${item.orderNumber || ''}`}
              </Text>
              <Text fontFamily="medium" fontSize="xxs" style={styles.price}>
                {`Total: ₹${item.orderTotal || 0}`}
              </Text>
              <Text
                fontFamily="medium"
                fontSize="xxs"
                style={styles.paymentStatus}>
                Payment:{' '}
                <Text
                  fontFamily="medium"
                  style={{
                    color:
                      item.paymentStatus === 'completed'
                        ? '#4CAF50'
                        : '#FF9800',
                  }}>
                  {item.paymentStatus === 'completed' ? 'Paid' : 'Pending'}
                </Text>
              </Text>
              {item.status === 'delivered' && (
                <>
                  {renderStars(item.rating || 0)}
                  <Text
                    fontFamily="medium"
                    fontSize="xxs"
                    style={styles.rateNow}>
                    Rate this product now
                  </Text>
                </>
              )}
              <ArrowRightIcon
                width={normalize(14)}
                height={normalize(12)}
                style={{position: 'absolute', right: 0, bottom: normalize(5)}}
              />
            </View>
          </View>
        </TouchableOpacity>
      );
    },
    [navigation],
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text fontFamily="medium" fontSize="md" style={styles.emptyText}>
        {error || 'No orders found'}
      </Text>
      {error && (
        <TouchableOpacity
          style={styles.retryButton}
          onPress={() => fetchOrders(true)}>
          <Text fontFamily="medium" fontSize="sm" style={styles.retryText}>
            Retry
          </Text>
        </TouchableOpacity>
      )}
      {!error && orders.length === 0 && (
        <Text fontFamily="medium" fontSize="sm" style={styles.emptySubText}>
          You haven't placed any orders yet
        </Text>
      )}
    </View>
  );

  return (
    <View style={{flex: 1, backgroundColor: '#fff'}}>
      {/* Header */}
      <HeaderSection
        title="Order History"
        onBack={() => navigation.goBack()}
        showCart={false}
        onCartPress={() => navigation.navigate('Cart')}
      />

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#0BBCB5" />
          <Text fontFamily="medium" fontSize="sm" style={styles.loadingText}>
            Loading orders...
          </Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          renderItem={renderOrder}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={{paddingVertical: normalize(5)}}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={renderEmptyState}
          ListFooterComponent={renderFooter}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.1}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={['#0BBCB5']}
              tintColor="#0BBCB5"
            />
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    height: normalize(56),
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: normalize(12),
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    marginTop: Platform.OS === 'ios' ? 0 : normalize(35),
  },
  backButton: {},
  headerTitle: {
    color: '#222',
    // marginLeft: 2,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: normalize(10),
    marginHorizontal: normalize(10),
    marginBottom: normalize(3),
    padding: normalize(10),
    boxShadow: '2.15px 4.31px 8.62px 0px #0000000D',
    marginTop: normalize(5),

    // elevation: 5,
    borderWidth: 1,
    borderColor: '#F4F4F5',
  },
  image: {
    width: normalize(85),
    height: normalize(105),
    borderRadius: normalize(4),
    backgroundColor: '#eee',
  },
  statusText: {
    marginBottom: 0,
  },
  title: {
    color: '#6C7278',
    marginBottom: normalize(2),
  },
  productType: {
    color: '#888',
    marginBottom: normalize(2),
    fontSize: normalize(11),
  },
  orderNumber: {
    color: '#666',
    marginBottom: normalize(2),
  },
  price: {
    color: '#000',
    fontWeight: 'bold',
    marginBottom: normalize(2),
  },
  paymentStatus: {
    color: '#666',
    marginBottom: normalize(2),
  },
  rateNow: {
    color: '#000',
    marginTop: normalize(2),
    position: 'absolute',
    // right:0,
    bottom: 0,
    lineHeight: normalize(14),
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: normalize(10),
    color: '#666',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: normalize(20),
  },
  emptyText: {
    color: '#666',
    textAlign: 'center',
    marginBottom: normalize(20),
  },
  emptySubText: {
    color: '#999',
    textAlign: 'center',
    marginTop: normalize(10),
  },
  retryButton: {
    backgroundColor: '#0BBCB5',
    paddingHorizontal: normalize(20),
    paddingVertical: normalize(10),
    borderRadius: normalize(5),
  },
  retryText: {
    color: '#fff',
  },
  footerLoader: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: normalize(15),
  },
  loadingMoreText: {
    marginLeft: normalize(10),
    color: '#666',
  },
  noMoreText: {
    color: '#999',
    fontStyle: 'italic',
  },
});

export default OrderContent;
