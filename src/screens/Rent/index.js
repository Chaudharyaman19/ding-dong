import React, { useCallback, useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View, Text } from 'react-native';
import { useNavigation, useRoute, useFocusEffect } from '@react-navigation/native';
import ProductHeader from '../../contents/rent/ProductHeader';
import ProductInfo from '../../contents/rent/ProductInfo';
import ProductScreen from '../../contents/rent/ProductScreen';
import ProductView from '../../contents/rent/ProductView';
import HeaderSection from '../../components/header/HederSection';
import CustomBottomTabBar from '../../components/customBottomTabBar/CustomBottomTabBar';
import { mockProducts, productApi } from '../../mocks/product';
import LoaderDesign from '../../components/loader/LoaderDesign';
import { API_URL_CONFIG } from '../../config/env';
import { cartApi } from '../../mocks/cart';

const RentScreen = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const { product } = route.params;
    const [productDetail, setProductDetail] = useState(null);
    const [loading, setLoading] = useState(true);
    const [cartCount, setCartCount] = useState(0);
    const [similiarProductsArr,setSimiliarProductsArr] = useState(mockProducts || []);

    const handleGetSimiliarProductList = async (data) => {
        try {
            const result = await productApi.getSimiliarProductList({
                'search': data
            });
            if(result && result?.success){
                setSimiliarProductsArr(result?.list);
            }
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        const fetchProduct = async () => {
            setLoading(true);
            // console.log(product?.product_id?._id,"product?._id i am senfing")
            const res = await productApi.getProductById(product?.product_id?._id || product?._id || product?.id);
            if (res && res?.data) {
                setProductDetail(res?.data);
            }
            setLoading(false);
        };
        fetchProduct();
    }, [product]);

    // Fetch cart items on mount
    useEffect(() => {
        async function fetchCartItems() {
            try {
                const res = await cartApi.getCartByUserId();
                if (res && res.data && Array.isArray(res.data)) {
                    setCartCount(res.data.length);
                }
            } catch (e) {
                console.log('Error fetching cart items:', e);
            }
        }
        fetchCartItems();
    }, []);

    useEffect(() => {
        if(productDetail){
            handleGetSimiliarProductList(productDetail?.title)
        }
    },[productDetail])

    // Refresh cart count when screen comes into focus
    useFocusEffect(
        React.useCallback(() => {
            async function refreshCartCount() {
                try {
                    const res = await cartApi.getCartByUserId();
                    if (res && res.data && Array.isArray(res.data)) {
                        setCartCount(res.data.length);
                    }
                } catch (e) {
                    console.log('Error refreshing cart count:', e);
                }
            }
            refreshCartCount();
        }, [])
    );

    const handleImageError = useCallback((error) => {
        console.log('Image loading error:', error);
    }, []);

    if (loading) {
        return (
            <View style={{ flex: 1, backgroundColor: '#fff' }}>
                <HeaderSection title="Product Detail" onBack={() => navigation.goBack()} />
                <LoaderDesign />
            </View>
        );
    }

    if (!productDetail) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <HeaderSection title="Product Detail" onBack={() => navigation.goBack()} />
                <Text>Product not found.</Text>
            </View>
        );
    }

    // console.log(productDetail,"productDetail")

    // Prepare images for ProductHeader
    const mainImage = productDetail.mainImage
        ? {
            uri: productDetail.mainImage.startsWith('http')
                ? productDetail.mainImage
                : `${API_URL_CONFIG}/uploads/products/${productDetail.mainImage}`
        }
        : require('../../assets/images/rent.jpg');
    const thumbnails = (productDetail.imageGallery && productDetail.imageGallery.length > 0)
        ? productDetail.imageGallery.map(img => ({
            uri: img.startsWith('http')
                ? img
                : `${API_URL_CONFIG}/uploads/products/${img}`
        }))
        : [mainImage];

    return (
        <View style={styles.container}>
            <HeaderSection
                title={productDetail?.title || 'Product Detail'}
                onBack={() => navigation.goBack()}
                showCart={true}
                showHeart={true}
                onCartPress={() => navigation.navigate('Cart')}
                cartCount={cartCount}
            />
            <ScrollView style={styles.scrollContent} contentContainerStyle={styles.scrollContentContainer}>
                <ProductHeader
                    mainImage={mainImage}
                    thumbnails={thumbnails}
                    onImageError={handleImageError}
                    product={productDetail}
                />
                <ProductInfo product={productDetail} />
                <ProductScreen product={productDetail} />
                <View style={styles.productViewContainer}>
                    <ProductView similiarProductsArr={similiarProductsArr}/>
                </View>
            </ScrollView>
            <View>
                <CustomBottomTabBar state={{
                    index: 0, // highlight Home, change as needed
                    routes: [{ key: 'Home', name: 'Home' }, { key: 'Idea', name: 'Idea' }, { key: 'Category', name: 'Category' }, { key: 'Order', name: 'Order' }, { key: 'Cart', name: 'Cart' },],
                }} descriptors={{ Home: { options: {} }, Idea: { options: {} }, Category: { options: {} }, Order: { options: {} }, Cart: { options: {} }, }} navigation={navigation} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        flex: 1,
    },
    scrollContent: {
        flex: 1,
    },
    scrollContentContainer: {
        flexGrow: 1,
    },
    // productViewContainer: {
    //     minHeight: 500,

    // },
});

export default RentScreen;