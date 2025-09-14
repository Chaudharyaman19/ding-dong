import React, { useState } from 'react';
import { View, StyleSheet, Image, TouchableOpacity, ScrollView, Platform, Dimensions } from 'react-native';
import { API_URL_CONFIG } from '../../config/env';
import { useNavigation, useRoute } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Text } from '../../components/Theme';
import BackIcon from '../../assets/icons/back2.svg';
import PriceIcon from '../../assets/icons/price2.svg';
import InvoiceIcon from '../../assets/icons/invoice.svg';
import KidIcon from '../../assets/images/kid.svg';
import HeaderSection from '../../components/header/HederSection';
import CustomBottomTabBar from '../../components/customBottomTabBar/CustomBottomTabBar';
import StarIcon from '../../assets/icons/ratestar.svg';
import TickIcon from '../../assets/icons/ordertick.svg';

const { width, height } = Dimensions.get('window');
const scale = width / 375; // Using 375 as base width (iPhone standard)

const normalize = (size) => {
    return Math.round(scale * size);
};

const dummyOrder = {
    id: '123456',
    image: <KidIcon />,
    title: 'Sample Product',
    seller: 'Sample Seller',
    price: 999,
    statusTimeline: [
        { label: 'Order Confirmed', date: '12:45 September 9,2018', completed: true },
        { label: 'Processing', date: '13:30 September 9,2018', completed: true },
        { label: 'Shipped', date: '10:15 September 10,2018', completed: true },
        { label: 'Out for Delivery', date: '09:00 September 12,2018', completed: true },
        { label: 'Delivered', date: '12:45 September 12,2018', completed: true }
    ],
    priceDetails: {
        price: 999,
        delivery: 40,
        security: 50,
        tax: 18,
        discount: '-100',
        total: 1007,
        payment: 'Credit Card'
    }
};
const DetailOrder = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const order = route.params?.order || dummyOrder;
    // console.log('Order param:', order);

    // Extract real order data
    const originalOrder = order.originalOrder || order;
    const firstProduct = originalOrder.ordersData && originalOrder.ordersData.length > 0 ? originalOrder.ordersData[0] : null;
    const productData = firstProduct?.productData || {};
    
    // Generate timeline based on order status
    const generateTimeline = () => {
        const timeline = [];
        const statusOrder = ['pending', 'confirmed', 'processing', 'shipped', 'delivered'];
        const currentStatusIndex = statusOrder.indexOf(originalOrder.status);
        
        statusOrder.forEach((status, index) => {
            if (index <= currentStatusIndex) {
                const statusConfig = {
                    pending: { label: 'Order Placed', date: formatDate(originalOrder.createdAt) },
                    confirmed: { label: 'Order Confirmed', date: formatDate(originalOrder.updatedAt || originalOrder.createdAt) },
                    processing: { label: 'Processing', date: formatDate(originalOrder.updatedAt || originalOrder.createdAt) },
                    shipped: { label: 'Shipped', date: formatDate(originalOrder.updatedAt || originalOrder.createdAt) },
                    delivered: { label: 'Delivered', date: formatDate(originalOrder.updatedAt || originalOrder.createdAt) }
                };
                timeline.push(statusConfig[status]);
            }
        });
        
        return timeline;
    };

    // Format date function
    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    // State for expand/collapse
    const [showInvoice, setShowInvoice] = useState(false);
    const [showPriceDetails, setShowPriceDetails] = useState(false);
    const [showReturnOrder, setShowReturnOrder] = useState(false);
    const [showAllTimeline, setShowAllTimeline] = useState(false);

    // Get timeline data from order or use dummy data
    const timelineData = generateTimeline();
    const visibleTimelineItems = showAllTimeline ? timelineData : timelineData.slice(0, 2);

    const renderTimelineItem = (item, idx, isLast) => (
        <View key={idx} style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
            <View style={{ alignItems: 'center' }}>
                <View style={[styles.timelineCircle]}>
                    <TickIcon width={normalize(26)} height={normalize(26)} />
                </View>
                {!isLast && <View style={styles.timelineDottedLine} />}
            </View>
            <View style={{ marginLeft: normalize(12), flex: 1 }}>
                <Text fontFamily='regular' fontSize='sm' style={styles.timelineLabel}>{item.label}</Text>
                <Text fontFamily='light' fontSize='xs' style={styles.timelineDate}>{item.date}</Text>
            </View>
        </View>
    );

    return (
        <>
            <View style={{ flex: 1, backgroundColor: '#F3F3F3' }}>
                {/* Header */}
                <HeaderSection title='Order Details' onBack={() => navigation.goBack()} />

                <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                    {/* Order ID */}
                    <Text fontFamily='medium' fontSize='xs' style={styles.orderId}>Order ID- {originalOrder.orderNumber || originalOrder._id}</Text>

                    <View style={{ borderWidth: 1, borderColor: '#F4F4F5', borderRadius: normalize(10), marginVertical: normalize(8) }}></View>

                    {/* Product Card */}
                    <View style={styles.card}>
                        <View style={{ flexDirection: 'row' }}>
                            {productData.mainImage ? (
                                <Image 
                                    source={{ uri: `${API_URL_CONFIG}/uploads/products/${productData.mainImage}` }}
                                    style={styles.image}
                                    resizeMode="cover"
                                    defaultSource={require('../../assets/images/product1.png')}
                                />
                            ) : (
                                <KidIcon style={styles.image} />
                            )}
                            <View style={{ flex: 1, marginLeft: normalize(10) }}>
                                <Text fontFamily='medium' fontSize='xs' style={styles.title}>{productData.title || 'Product'}</Text>
                                <Text fontFamily='medium' fontSize='xxs' style={styles.seller}>Seller: {originalOrder.shopName || 'Shop'}</Text>
                                <Text fontFamily='medium' fontSize='md' style={styles.price}>₹{originalOrder.orderTotal || 0}</Text>
                                <Text fontFamily='medium' fontSize='xxs' style={styles.productType}>
                                    Type: <Text style={{ color: productData.advance_booking_amount ? '#0BBCB5' : '#056C47' }}>
                                        {productData.advance_booking_amount ? 'Rental' : 'Buying'}
                                    </Text>
                                </Text>
                            </View>
                        </View>
                    </View>

                    {/* Status Timeline */}
                    <View style={{ margin: normalize(10) }}>
                        {visibleTimelineItems.map((item, idx) =>
                            renderTimelineItem(item, idx, idx === visibleTimelineItems.length - 1)
                        )}
                    </View>

                    {timelineData.length > 2 && (
                        <TouchableOpacity onPress={() => setShowAllTimeline(!showAllTimeline)}>
                            <View style={styles.seeAllUpdates}>
                                <Text fontFamily='regular' fontSize='sm' style={styles.seeAllText}>
                                    {showAllTimeline ? 'Show Less' : 'See all updates'}
                                </Text>
                                <Icon
                                    name={showAllTimeline ? "expand-less" : "expand-more"}
                                    size={normalize(18)}
                                    color="#0BBCB5"
                                />
                            </View>
                        </TouchableOpacity>
                    )}

                    {/* Rate Your Experience */}
                    <Text fontFamily='semiBold' fontSize='sm' style={styles.rateTitle}>Rate Your Experience</Text>
                    <View style={styles.stars}>
                        {[...Array(5)]?.map((_, i) => (
                            <StarIcon key={i} size={normalize(29)} color="#939393" />
                        ))}
                    </View>

                    {/* Invoice Download (Collapsible) */}
                    <TouchableOpacity style={styles.invoiceBtn} onPress={() => setShowInvoice(!showInvoice)}>
                        <InvoiceIcon width={normalize(25)} height={normalize(25)} style={styles.backIcon} />
                        <Text fontSize='xs' fontFamily='semiBold' style={styles.invoiceText}>Invoice Download</Text>
                        <Icon
                            name={showInvoice ? 'expand-less' : 'expand-more'}
                            size={normalize(22)}
                            color="#000000"
                            style={{ marginLeft: 'auto' }}
                        />
                    </TouchableOpacity>
                    {showInvoice && (
                        <View style={{ marginHorizontal: normalize(20), marginBottom: normalize(10) }}>
                            <Text fontFamily='regular' fontSize='xs' fontWeight='medium' style={{ color: '#888' }}>Download your invoice here.</Text>
                            {/* Add actual download logic here if needed */}
                        </View>
                    )}

                    {/* Price Details (Collapsible) */}
                    <View style={styles.priceDetails}>
                        <TouchableOpacity style={[{ flexDirection: 'row', alignItems: 'center' }]} onPress={() => setShowPriceDetails(!showPriceDetails)}>
                            <PriceIcon width={normalize(25)} height={normalize(25)} style={styles.priceIcon} />
                            <Text fontSize='xs' fontFamily='semiBold' style={[styles.priceDetailsTitle, { flex: 1 }]}>Price Details</Text>
                            <Icon
                                name={showPriceDetails ? 'expand-less' : 'expand-more'}
                                size={normalize(22)}
                                color="#000000"
                                style={{ marginLeft: 'auto' }}
                            />
                        </TouchableOpacity>

                        {showPriceDetails && (
                            <View style={styles.priceDetails}>
                                <View style={styles.priceRow}>
                                    <View style={styles.priceRowLeft}>
                                        <Text fontFamily='medium' fontSize='xsm' style={{ color: '#717171' }} >Price ({originalOrder.ordersData?.length || 1} item)</Text>
                                    </View>
                                    <Text  fontFamily='semiBold' fontSize='xs' >₹{originalOrder.totalProductPrice || originalOrder.orderTotal || 0}</Text>
                                </View>
                                <View style={styles.priceRow}>
                                    <View style={styles.priceRowLeft}>
                                        <Text fontFamily='medium' fontSize='xsm' style={{ color: '#717171' }}>Delivery Charge</Text>
                                    </View>
                                    <Text  fontFamily='semiBold' fontSize='xs'>₹{originalOrder.deliveryCharge || 0}</Text>
                                </View>
                                {productData.advance_booking_amount && (
                                    <View style={styles.priceRow}>
                                        <View style={styles.priceRowLeft}>
                                            <Text fontFamily='medium' fontSize='xsm' style={{ color: '#717171' }}>Security Charge</Text>
                                        </View>
                                        <Text  fontFamily='semiBold' fontSize='xs'>₹{productData.advance_booking_amount || 0}</Text>
                                    </View>
                                )}
                                <View style={styles.priceRow}>
                                    <View style={styles.priceRowLeft}>
                                        <Text fontFamily='medium' fontSize='xsm' style={{ color: '#717171' }}>Tax</Text>
                                    </View>
                                    <Text  fontFamily='semiBold' fontSize='xs' >₹{originalOrder.totalTax || 0}</Text>
                                </View>
                                {originalOrder.discount && (
                                    <View style={styles.priceRow}>
                                        <View style={styles.priceRowLeft}>
                                            <Text fontFamily='medium' fontSize='xsm' style={{ color: '#717171' }}>Discount</Text>
                                        </View>
                                        <Text  fontFamily='semiBold' fontSize='xs'>-₹{originalOrder.discount || 0}</Text>
                                    </View>
                                )}
                                <View style={{ borderWidth: 0.5, borderColor: '#EEEEEE', borderRadius: normalize(10), }}></View>
                                <View style={[styles.priceRow, { borderBottomWidth: 1, borderColor: '#EEEEEE', marginHorizontal: normalize(-31), }]}>
                                    <View style={styles.priceRowLeft}>
                                        <Text fontFamily='medium' fontSize='xsm' style={{ color: '#717171', marginLeft: normalize(31),  }}>Item Total</Text>
                                    </View>
                                    <Text style={{ marginRight: normalize(31),  }} fontFamily='semiBold' fontSize='xs' >₹{originalOrder.orderTotalFinalAmount || originalOrder.orderTotal || 0}</Text>
                                </View>
                                <View style={styles.priceRow}>
                                    <View style={styles.priceRowLeft}>
                                        <Text fontFamily='medium' fontSize='xsm' style={{ color: '#717171' }}>Payment method</Text>
                                    </View>
                                    <Text style={{ marginTop: normalize(4), marginBottom: normalize(2) }} fontFamily='semiBold' fontSize='xs'>{originalOrder.paymentMethodType || 'Online Payment'}</Text>
                                </View>
                                <View style={styles.priceRow}>
                                    <View style={styles.priceRowLeft}>
                                        <Text fontFamily='medium' fontSize='xsm' style={{ color: '#717171' }}>Payment Status</Text>
                                    </View>
                                    <Text style={{ marginTop: normalize(4), marginBottom: normalize(2), color: originalOrder.paymentStatus === 'completed' ? '#4CAF50' : '#FF9800' }} fontFamily='semiBold' fontSize='xs'>
                                        {originalOrder.paymentStatus === 'completed' ? 'Paid' : 'Pending'}
                                    </Text>
                                </View>
                            </View>
                        )}
                    </View>


                    {/* Return Order (Collapsible) */}
                    <TouchableOpacity style={styles.returnBtn} onPress={() => setShowReturnOrder(!showReturnOrder)}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <InvoiceIcon width={normalize(25)} height={normalize(25)} style={styles.backIcon} />
                                <Text fontFamily='semiBold' fontSize='xs' style={styles.returnText}>Return Order</Text>
                            </View>
                            <Icon
                                name={showReturnOrder ? 'expand-less' : 'expand-more'}
                                size={normalize(22)}
                                color="#000000"
                                style={{ marginLeft: normalize(8) }}
                            />
                        </View>
                    </TouchableOpacity>
                    {showReturnOrder && (
                        <View style={{ marginHorizontal: normalize(20), marginBottom: normalize(10) }}>
                            <Text fontFamily='bold' fontSize='xs' fontWeight='semiBold' style={{ color: '#888' }}>Return your order here.</Text>
                            {/* Add actual return logic here if needed */}
                        </View>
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

        </>
    )
}


const styles = StyleSheet.create({
    header: {
        height: normalize(86),
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: normalize(12),
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        paddingTop: normalize(20),
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: normalize(2) },
                shadowOpacity: 0.25,
                shadowRadius: normalize(3.84),
            },
            android: {
                elevation: 5,
            },
        }),
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: normalize(10),
    },
    backIcon: {
        resizeMode: 'contain',
    },
    headerTitle: {
        color: '#222',
        marginLeft: normalize(4),

    },
    container: {
        flex: 1,
        shadowRadius: normalize(8),
        borderWidth: 1,
        borderColor: '#F4F4F5',
        marginHorizontal: normalize(10),
        marginVertical: normalize(5),
        borderRadius: normalize(10),
        backgroundColor: '#fff',
    },
    orderId: {
        color: '#888',
        marginTop: normalize(8),
        marginHorizontal: normalize(10),
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: normalize(10),
        marginHorizontal: normalize(10),
        padding: normalize(5),
        borderWidth: 1,
        borderColor: '#eee',
        boxShadow: "2px 4px 8px 0px #0000000D",
        marginTop: normalize(-2),
    },
    image: {
        width: normalize(80),
        height: normalize(98),
        borderRadius: normalize(8),
        backgroundColor: '#eee',
    },
    title: {
        color: '#222',
        marginBottom: normalize(2),
    },
    seller: {
        color: '#888',
        marginBottom: normalize(12),
    },
    price: {
        color: '#222',
        marginBottom: normalize(4),
    },
    productType: {
        color: '#888',
        marginBottom: normalize(4),
        fontSize: normalize(10),
    },
    timeline: {
        margin: normalize(10),
        marginTop: 0,
    },
    timelineItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: normalize(8),
    },
    timelineLabel: {
        color: '#000000',
    },
    timelineDate: {
        color: '#585858',
    },
    rateTitle: {
        color: '#0BBCB5',
        marginLeft: normalize(10),
        marginTop: normalize(10),
        marginBottom: normalize(4),
    },
    stars: {
        flexDirection: 'row',
        gap: normalize(14),
        marginBottom: normalize(10),
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F9F9F9',
        borderRadius: normalize(8),
        padding: normalize(12),
        marginHorizontal: normalize(10),
    },
    invoiceBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: normalize(12),
        marginHorizontal: normalize(10),
        backgroundColor: '#F9F9F9',
        borderRadius: normalize(8),
        marginBottom: normalize(10),
    },
    invoiceText: {
        marginLeft: normalize(8),
    },
    priceDetails: {
        backgroundColor: '#F9F9F9',
        paddingHorizontal: normalize(11),
        paddingBottom: normalize(2),
        paddingTop: normalize(14),
        marginHorizontal: normalize(10),
        borderRadius: normalize(10),
    },
    priceDetailsTitle: {
        marginTop: 0,
        marginLeft: 0,
        borderRadius: normalize(10),
        color: '#000000',
    },
    priceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        // marginBottom: normalize(4),
    },
    priceRowLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        // paddingTop: normalize(4),
    },
    priceIcon: {
        marginRight: normalize(8),
        color: '#0BBCB5',
    },
    returnBtn: {
        backgroundColor: '#F9F9F9',
        borderRadius: normalize(8),
        margin: normalize(10),
        padding: normalize(12),
        marginHorizontal: normalize(10),
    },
    returnText: {
        marginLeft: normalize(8),
    },
    timelineCircle: {
        justifyContent: 'center',
        alignItems: 'center',
        width: normalize(26),
        height: normalize(26),
    },
    timelineDottedLine: {
        width: 1,
        height: normalize(40),
        borderStyle: 'dashed',
        borderLeftWidth: 1,
        borderColor: '#686868',
        marginVertical: 2,
        borderDashPattern: [2, 2]
    },
    seeAllUpdates: {
        flexDirection: 'row',
        alignItems: 'center',
        // justifyContent: 'center',
        paddingTop: normalize(8),
        marginHorizontal: normalize(10),
    },
    seeAllText: {
        color: '#0BBCB5',
        marginRight: normalize(4),
    },
});


export default DetailOrder