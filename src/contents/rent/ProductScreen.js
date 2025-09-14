import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Image, TouchableOpacity, Dimensions } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { Text } from '../../components/Theme';
import { apiCall } from '../../config/env';

const { width: screenWidth } = Dimensions.get('window');

const userImage = { uri: 'https://randomuser.me/api/portraits/women/44.jpg' }; // Replace with your image

const RatingBar = ({ value, count }) => (
    <View style={styles.ratingBarRow}>
        <Icon name="star" size={screenWidth * 0.04} color="#FFD700" style={{ marginHorizontal: 2 }} />
        <Text fontFamily='semiBold' fontSize='sm' style={styles.ratingStarText}>{value}</Text>
        <View style={styles.ratingBarBackground}>
            <View style={[styles.ratingBarFill, { width: `${count * 2.3}%` }]} />
        </View>
        <Text fontFamily='regular' fontSize='sm' style={styles.ratingCountText}>{count}</Text>
    </View>
);

const ProductScreen = ({ product }) => {
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchReviews = async () => {
            if (!product?._id) return;
            setLoading(true);
            setError(null);
            try {
                const res = await apiCall('/review-rating/get-all-reviews-by-product-id', 'POST', { productId: product._id });
                setReviews(res?.data || []);
            } catch (err) {
                setError('Failed to load reviews');
                setReviews([]);
            } finally {
                setLoading(false);
            }
        };
        fetchReviews();
    }, [product?._id]);

    // Fallback for rating and count
    const rating = product?.rating || (reviews.length > 0 ? reviews[0].rating : 0);
    const ratingsCount = reviews.length;

    // Calculate rating distribution
    const ratingDistribution = [5, 4, 3, 2, 1].map(star =>
        reviews.filter(r => Math.round(r.rating) === star).length
    );

    return (
        <View style={styles.container}>
            <View style={styles.aboutSection}>
                <Text fontFamily='regular' fontSize='md' style={styles.sectionTitle}>About the product</Text>
                <Text fontFamily='regular' fontSize='sm' style={styles.sectionText}>
                    {product?.detail_description || 'No description available.'}
                </Text>
            </View>

            <View style={styles.ratingSection}>
                <Text fontFamily='regular' fontSize='md' style={styles.sectionTitle}>Rating and Reviews</Text>
                <View style={styles.ratingBox}>
                    <View style={styles.ratingLeft}>
                        <Text fontFamily='semiBold' fontSize='xxl' style={styles.ratingValue}>{rating}</Text>
                        <View style={styles.starsContainer}>
                            {[...Array(4)].map((_, i) => (
                                <Icon key={i} name="star" size={screenWidth * 0.04} color="#FFD700" />
                            ))}
                            <Icon name="star-o" size={screenWidth * 0.04} color="#C4C5C4" />
                        </View>
                        <Text fontFamily='medium' fontSize='xs' style={styles.ratingStats}>
                            {ratingsCount} ratings & {ratingsCount} reviews <Text style={{ fontSize: screenWidth * 0.03 }}>😄</Text>
                        </Text>
                    </View>
                    <View style={styles.ratingRight}>
                        <RatingBar value={5} count={ratingDistribution[0]} />
                        <RatingBar value={4} count={ratingDistribution[1]} />
                        <RatingBar value={3} count={ratingDistribution[2]} />
                        <RatingBar value={2} count={ratingDistribution[3]} />
                        <RatingBar value={1} count={ratingDistribution[4]} />
                    </View>
                </View>
            </View>

            <View style={styles.section}>
                <Text fontFamily='regular' fontSize='md' style={styles.sectionTitle}>Customer Review</Text>
                {loading ? (
                    <Text>Loading reviews...</Text>
                ) : error ? (
                    <Text>{error}</Text>
                ) : reviews.length === 0 ? (
                    <Text>No reviews available.</Text>
                ) : (
                    <View style={styles.reviewBox}>
                        <Image source={userImage} style={styles.avatar} />
                        <View style={styles.reviewContent}>
                            <View style={styles.reviewHeader}>
                                <Text fontFamily='medium' fontSize='sm' style={styles.reviewerName}>{reviews[0]?.user || 'Yelena Belova'}</Text>
                                <Text fontFamily='regular' fontSize='xs' style={styles.reviewTime}>{reviews[0]?.date || '2 month ago'}</Text>
                            </View>
                            <View style={styles.starsContainer}>
                                {[...Array(4)].map((_, i) => (
                                    <Icon key={i} name="star" size={screenWidth * 0.04} color="#FFD700" />
                                ))}
                                <Icon name="star-o" size={screenWidth * 0.04} color="#C4C5C4" />
                            </View>
                            <Text fontFamily='regular' fontSize='xs' style={styles.reviewText}>
                                {reviews[0]?.comment || 'No review available.'}
                            </Text>
                            <TouchableOpacity style={styles.loadMoreButton}>
                                <Text fontFamily='bold' fontSize='xs' style={styles.seeMore}>Load more</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            </View>

            <View style={styles.similarSection}>
                <Text fontFamily='semiBold' fontSize='xl' style={styles.similarTitle}>Similar To</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        flex: 1,
        width: '100%'
    },
    aboutSection: {
        padding: screenWidth * 0.03,
        paddingTop: screenWidth * 0.025,
        borderBottomWidth: 2,
        borderBottomColor: '#eee'
    },
    section: {
        paddingHorizontal: screenWidth * 0.03,
        paddingBottom: 0,
        borderBottomWidth: 1,
        borderBottomColor: '#eee'
    },
    sectionTitle: {
        color: '#000000',
        marginBottom: screenWidth * 0.02
    },
    sectionText: {
        color: '#595959',
        lineHeight: screenWidth * 0.05,
    },
    ratingSection: {
        paddingHorizontal: screenWidth * 0.03,
        paddingVertical: screenWidth * 0.015,
    },
    ratingBox: {
        flexDirection: 'row',
        borderRadius: 12,
        marginTop: screenWidth * 0.025,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        overflow: 'hidden'
    },
    ratingLeft: {
        backgroundColor: '#fafbfc',
        padding: screenWidth * 0.04,
        width: '40%',
    },
    ratingRight: {
        flex: 1,
        justifyContent: 'center',
        padding: screenWidth * 0.03,
    },
    ratingValue: {
        color: '#222',
        fontSize: screenWidth * 0.06
    },
    ratingStats: {
        color: '#000000',
        marginTop: screenWidth * 0.01,
    },
    ratingBarRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: screenWidth * 0.01,
        marginVertical: screenWidth * 0.005
    },
    ratingStarText: {
        width: screenWidth * 0.04,
        color: '#000000',
    },
    ratingBarBackground: {
        height: screenWidth * 0.015,
        flex: 1,
        backgroundColor: '#eee',
        borderRadius: 3,
        marginHorizontal: screenWidth * 0.01
    },
    ratingBarFill: {
        height: '100%',
        backgroundColor: '#FFD700',
        borderRadius: 3
    },
    ratingCountText: {
        width: screenWidth * 0.05,
        textAlign: 'right',
        color: '#000000',
    },
    reviewBox: {
        flexDirection: 'row',
        marginTop: screenWidth * 0.01,
        alignItems: 'flex-start'
    },
    avatar: {
        width: screenWidth * 0.1,
        height: screenWidth * 0.1,
        borderRadius: screenWidth * 0.05,
        marginRight: screenWidth * 0.025
    },
    reviewContent: {
        flex: 1,
    },
    reviewHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    reviewerName: {
        marginRight: screenWidth * 0.02,
    },
    reviewTime: {
        color: '#888',
    },
    starsContainer: {
        flexDirection: 'row',
        gap: screenWidth * 0.015,
        marginVertical: screenWidth * 0.01,
    },
    reviewText: {
        color: '#444',
        marginTop: screenWidth * 0.01,
        marginBottom: 0,
    },
    loadMoreButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: screenWidth * 0.015,
    },
    seeMore: {
        color: '#0BBCB5',
        textDecorationLine: 'underline',
    },
    similarSection: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingLeft: screenWidth * 0.04,
        paddingTop: screenWidth * 0.015,
    },
    similarTitle: {
        lineHeight: screenWidth * 0.045,
    },
});

export default ProductScreen;