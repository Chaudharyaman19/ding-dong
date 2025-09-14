import React, { useEffect, useState } from 'react';
import { View, TouchableOpacity, StyleSheet, Dimensions, Alert } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Text } from '../../components/Theme';
import { useNavigation } from '@react-navigation/native';
import CalenderIcon from '../../assets/icons/calenderrent.svg'
import { cartApi } from '../../mocks/cart';
import Toast from 'react-native-toast-message';


const { width } = Dimensions.get('window');

const ProductInfo = ({ product }) => {
    const navigation = useNavigation();
    console.log("product",product)
    // fallback values
    const title = product?.title || "Product Title";
    const subtitle = product?.description || "No description available";
    const rating = product?.rating || product?.reviewsData?.[0]?.rating || 0;
    const ratingsCount = product?.reviewsData?.length || 0;
    const price = product?.costPerItem || product?.price || 899;
    const oldPrice = product?.regularPrice || product?.oldPrice || 1199;
    const securityFee = product?.advance_booking_amount || 1;

    // State for cart check
    const [isInCart, setIsInCart] = useState(false);
    const productId = product?._id || product?.id || '';
    


    useEffect(() => {
        const checkCart = async () => {
            if (!productId) return;
            const cart = await cartApi.getCartByUserId();
            if (cart && cart.data) {
                // cart.data is an array of cart items, each with productId field (object or string)
                const found = cart.data.some(item => {
                    // item.productId can be object or string
                    if (typeof item.productId === 'object') {
                        return item.productId._id === productId || item.productId.id === productId;
                    }
                    return item.productId === productId;
                });
                setIsInCart(found);
            }
        };
        checkCart();
    }, [productId]);

    // Add to Cart handler
    const handleAddToCart = async () => {
        const shopkeeperId = product?.shopkeeperId || product?.shopKeeperId || '';
        const merchantShopId = product?.merchantShopId || product?.shopId || '';
        
        if (!shopkeeperId || !merchantShopId || !productId) {
            Toast.show({
                type: 'error',
                text1: 'Product information is incomplete'
            });
            return;
        }
        
        try {
            const res = await cartApi.addToCart({
                shopkeeperId,
                merchantShopId,
                productId,
                quantity: 1,
                productNotes: '',
                addons: []
            });
            if (res && res.success) {
                setIsInCart(true);
                
                // Show success toast
                Toast.show({
                    type: 'success',
                    text1: 'Product added to cart successfully!'
                });
            } else {
                // Show error toast
                Toast.show({
                    type: 'error',
                    text1: res?.error?.msg || 'Failed to add product to cart'
                });
            }
        } catch (e) {
            //console.error('Error adding to cart:', e);
            
            // Show error toast
            Toast.show({
                type: 'error',
                text1: 'Error adding product to cart. Please try again.'
            });
        }
    };



    // Determine rating label
    let ratingLabel = '';
    if (rating > 2.5 && rating < 3) {
        ratingLabel = 'Good';
    } else if (rating >= 3 && rating < 4) {
        ratingLabel = 'Very Good';
    } else if (rating >= 4) {
        ratingLabel = 'Excellent';
    }

    return (
        <View style={styles.content}>
            <Text fontFamily="semiBold" fontSize="md" style={styles.title}>
                {title} <Text fontFamily="regular" fontSize="md" fontWeight="regular" style={styles.subtitle}>{subtitle}</Text>
            </Text>
            {/* Ratings and Price */}
            <View style={styles.ratingContainer}>
                {/* Stars */}
                <View style={styles.starsContainer}>
                    {rating > 0 && [...Array(5)].map((_, i) => (
                        <Ionicons
                            key={i}
                            name={i < Math.round(rating) ? "star" : "star-outline"}
                            size={width * 0.045}
                            color="#FFA800"
                        />
                    ))}
                </View>
                <Text fontFamily="medium" fontSize="sm" style={styles.ratingText}>{rating || 0}</Text>
                <Text fontFamily="regular" fontSize="md" fontWeight="regular" style={styles.dot}>·</Text>
                <Text fontFamily="medium" fontSize="sm" fontWeight="medium" style={styles.ratingText}>{ratingLabel}</Text>
                <Text fontFamily="light" fontSize="sm" fontWeight="regular" style={styles.ratingsCount}>{`· ${ratingsCount || 0} ratings`}</Text>
            </View>
            <View style={styles.priceContainer}>
                <Text fontFamily="medium" fontSize="md" style={styles.price}>{`₹${price || 0}.00`}</Text>
                <Text fontFamily="medium" fontSize="xs" style={styles.oldPrice}>{`₹${oldPrice || 0}.00`}</Text>
            </View>
            <Text fontFamily="medium" fontSize="xs" style={styles.securityFee}>
                {`Security Fee: $${securityFee || 0}`}
            </Text>

            <View style={styles.divider}></View>

            {/* Size Selector */}
            <View style={styles.sizeHeader}>
                <Text fontFamily="medium" fontSize="xs" style={styles.sizeLabel}>Size</Text>
                <TouchableOpacity onPress={() => navigation.navigate('sizechart')}>
                    <Text fontFamily="medium" fontSize="xxs" style={styles.sizeChartLink}>Size Chart</Text>
                </TouchableOpacity>
            </View>
            <View style={styles.sizeButtonsContainer}>
                <TouchableOpacity style={[styles.sizeBtn, { borderColor: '#00B2B2' }]}>
                    <Text fontFamily="regular" fontSize="xs" style={[styles.sizeBtnText, { color: '#00B2B2' }]}>2 - 4 Y</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.sizeBtn}>
                    <Text fontFamily="regular" fontSize="xs" style={styles.sizeBtnText}>2 - 4 Y</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.sizeBtn}>
                    <Text fontFamily="regular" fontSize="xs" style={styles.sizeBtnText}>2 - 4 Y</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.sizeBtn}>
                    <Text fontFamily="regular" fontSize="xs" style={styles.sizeBtnText}>2 - 4 Y</Text>
                </TouchableOpacity>
            </View>

            {/* Colour Selector */}
            <View style={styles.colorHeader}>
                <Text fontFamily="medium" fontSize="xs" style={styles.colorLabel}>Colour:</Text>
                <Text fontFamily="medium" fontSize="xs" style={styles.colorValue}>Blue</Text>
            </View>
            {/* Color dots */}
            <View style={styles.colorDotsContainer}>
                <View style={[styles.colorDot, { backgroundColor: '#2B6AFF' }]} />
                <View style={[styles.colorDot, { backgroundColor: '#E1006E' }]} />
                <View style={[styles.colorDot, { backgroundColor: '#F7B801' }]} />
                <View style={[styles.colorDot, { backgroundColor: '#A65F03' }]} />
                <View style={[styles.colorDot, { backgroundColor: '#000' }]} />
            </View>

            {/* Booking Date */}
            {/* <View style={styles.bookingContainer}>
                <View style={styles.dateSelectorContainer}>
                    <View style={styles.dateSelector}>
                        <Text fontFamily='regular' fontSize='xs' style={styles.dateLabel}>Rental Begins</Text>
                        <View style={styles.dateInput}>
                            <Text fontFamily='regular' fontWeight='regular' fontSize='xs' style={styles.dateText}>01-02-26</Text>
                            <CalenderIcon size={width * 0.045} color="#6C7278" />
                        </View>
                    </View>

                    <View style={styles.dateSelector}>
                        <Text fontFamily='regular' fontSize='xs' style={styles.dateLabel}>Rental Ends</Text>
                        <View style={styles.dateInput}>
                            <Text fontFamily='regular' fontWeight='regular' fontSize='xs' style={styles.dateText}>03-02-26</Text>
                            <CalenderIcon size={width * 0.045} color="#6C7278" />
                        </View>
                    </View>
                </View>
            </View> */}

            {/* Buttons */}
            <View style={styles.buttonContainer}>
                <TouchableOpacity style={styles.cartBtn} onPress={handleAddToCart} disabled={isInCart}>
                    <Ionicons name="cart-outline" size={16} color="#00B2B2" style={styles.cartIcon} />
                    <Text fontFamily='regular' fontWeight='md' style={styles.cartBtnText}>
                        {isInCart ? 'Added to Cart' : 'Add to Cart'}
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.rentBtn}>
                    <Text fontFamily='semiBold' fontSize='md' style={styles.rentBtnText}>Rent Now</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.divider}></View>
            

        </View>
    );
};

const styles = StyleSheet.create({
    content: {
        width: '100%',
    },
    title: {
        color: '#222',
        paddingHorizontal: width * 0.03,
        marginBottom: width * 0.02,
    },
    subtitle: {
        color: '#888',
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: width * 0.03,
        marginBottom: width * 0.02,
    },
    starsContainer: {
        flexDirection: 'row',
        gap: width * 0.01,
        marginRight: width * 0.02,
    },
    ratingText: {
        color: '#222',
        marginRight: width * 0.01,
    },
    dot: {
        color: '#222',
        marginRight: width * 0.01,
    },
    ratingsCount: {
        color: '#888',
    },
    priceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: width * 0.03,
        marginTop: width * 0.01,
    },
    price: {
        marginRight: width * 0.03,
        color: '#000000',
    },
    oldPrice: {
        color: '#6C7278',
        textDecorationLine: 'line-through',
    },
    securityFee: {
        marginBottom: width * 0.02,
        color: '#6C7278',
        paddingHorizontal: width * 0.03,
    },
    divider: {
        width: '100%',
        height: 1,
        backgroundColor: '#EEEEEE',
    },
    sizeHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: width * 0.02,
        paddingHorizontal: width * 0.03,
        paddingTop: width * 0.025,
    },
    sizeLabel: {
        color: '#0BBCB5',
        marginRight: width * 0.01,
    },
    sizeChartLink: {
        color: '#000000',
        textDecorationLine: 'underline',
    },
    sizeButtonsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: width * 0.025,
        paddingHorizontal: width * 0.03,
        gap: width * 0.015,
    },
    sizeBtn: {
        borderWidth: 1.3,
        borderColor: '#000000',
        borderRadius: 4,
        paddingHorizontal: width * 0.02,
        marginRight: width * 0.015,
        backgroundColor: '#fff',
        height: width * 0.065,
        justifyContent: 'center',
        alignItems: 'center',
        minWidth: width * 0.15,
    },
    sizeBtnText: {
        color: '#222',
        lineHeight: 15,
    },
    colorHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: width * 0.03,
    },
    colorLabel: {
        color: '#0BBCB5',
        marginRight: width * 0.025,
    },
    colorValue: {
        color: '#222',
        marginRight: width * 0.025,
    },
    colorDotsContainer: {
        flexDirection: 'row',
        gap: width * 0.015,
        paddingHorizontal: width * 0.03,
        marginTop: width * 0.015,
    },
    colorDot: {
        width: width * 0.06,
        height: width * 0.06,
        borderRadius: 3,
        borderWidth: 1,
        borderColor: '#EEEEEE',
        marginRight: width * 0.02,
    },
    bookingContainer: {
        marginTop: width * 0.035,
        marginBottom: width * 0.025,
    },
    dateSelectorContainer: {
        flexDirection: 'row',
        justifyContent: "center",
        gap: width * 0.025,
        backgroundColor: '#F5FFFA',
        padding: width * 0.04,
        paddingHorizontal: width * 0.16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 8.2,
        elevation: 2,
    },
    dateSelector: {
        flex: 1,
    },
    dateLabel: {
        color: '#00B2B2',
        marginBottom: width * 0.015,
    },
    dateInput: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: width * 0.025,
        borderWidth: 1,
        borderColor: '#6C7278',
        borderRadius: 6,
        paddingHorizontal: width * 0.03,
        paddingVertical: width * 0.005,
        justifyContent: 'center',
    },
    dateText: {
        color: '#222',
        marginRight: width * 0.02,
        marginTop: 2,
    },
    buttonContainer: {
        flexDirection: 'row',
        marginTop: width * 0.015,
        marginBottom: width * 0.045,
        justifyContent: 'space-between',
        paddingHorizontal: width * 0.07,
        gap: width * 0.0001,
    },
    cartBtn: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#00B2B2',
        borderRadius: 8,
        height: width * 0.1,
        backgroundColor: '#fff',
        flex: 1,
        
    },
    cartIcon: {
        marginRight: width * 0.02,
        marginBottom: 4,
    },
    cartBtnText: {
        color: '#00B2B2',
    },
    rentBtn: {
        flex: 1,
        backgroundColor: '#00B2B2',
        borderRadius: 8,
        height: width * 0.1,
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: width * 0.02,
        
    },
    rentBtnText: {
        color: '#fff',
    },
});

export default ProductInfo; 