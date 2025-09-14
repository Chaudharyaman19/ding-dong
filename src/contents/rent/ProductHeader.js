import React from 'react';
import { View, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Text } from '../../components/Theme';
import HeaderSection from '../../components/header/HederSection';
import ShareIcon from '../../assets/icons/share4.svg'
import HeartIcon from '../../assets/icons/heart4.svg'
import { API_URL_CONFIG } from '../../config/env';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const ProductHeader = ({ mainImage, thumbnails, onImageError }) => {
    const navigation = useNavigation();

    // console.log('mainImage:', mainImage);

    return (
        <>
            {/* Main Image Section */}
            <View style={styles.imageContainer}>
                <Image
                    source={mainImage}
                    style={styles.mainImage}
                    resizeMode="cover"
                    onError={onImageError}
                />
                {/* Wishlist and Share Icons on Main Image */}
                <View style={styles.imageTopRightIcons}>
                    <TouchableOpacity style={styles.share}>
                        <HeartIcon size={screenWidth * 0.065} color="#fff" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.heart}>
                        <ShareIcon size={screenWidth * 0.06} color="#E53935" />
                    </TouchableOpacity>
                </View>
                <TouchableOpacity style={styles.viewSimilarBtn}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: screenWidth * 0.01 }}>
                        <Ionicons name="eye-outline" size={screenWidth * 0.04} color="#222" />
                        <Text fontFamily='medium' fontSize='xxs' style={styles.viewSimilarText}>View Similar</Text>
                    </View>
                </TouchableOpacity>
            </View>

            {/* Thumbnails */}
            <View style={styles.thumbnails}>
                {thumbnails.map((thumb, idx) => (
                    <Image
                        key={idx}
                        source={thumb}
                        style={styles.thumbnail}
                        onError={onImageError}
                    />
                ))}
            </View>
        </>
    );
};

const styles = StyleSheet.create({
    header: {
        height: screenHeight * 0.07,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: screenWidth * 0.03,
        backgroundColor: '#fff',
        borderBottomWidth: 2,
        borderBottomColor: '#eee',
        marginTop: Platform.OS === 'ios' ? 0 : screenHeight * 0.04,
    },
    headerButtons: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: screenWidth * 0.005,
    },
    backIcon: {
        width: screenWidth * 0.06,
        height: screenWidth * 0.06,
        resizeMode: 'contain',
    },
    headerTitle: {
        color: '#000',
    },
    imageContainer: {
        marginVertical: screenHeight * 0.006,
        borderRadius: screenWidth * 0.05,
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        height: screenHeight * 0.4,
        paddingHorizontal: screenWidth * 0.03,
    },
    mainImage: {
        width: '100%',
        height: '100%',
        borderRadius: screenWidth * 0.05,
    },
    heartBtn: {
        backgroundColor: '#fff',
        borderRadius: screenWidth * 0.05,
        padding: screenWidth * 0.02,
    },
    shareBtn: {
        backgroundColor: '#fff',
        borderRadius: screenWidth * 0.05,
        padding: screenWidth * 0.02,
    },
    viewSimilarBtn: {
        position: 'absolute',
        left: screenWidth * 0.045,
        bottom: screenHeight * 0.017,
        backgroundColor: '#fff',
        borderRadius: screenWidth * 0.01,
        paddingVertical: screenHeight * 0.007,
        paddingHorizontal: screenWidth * 0.035,
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 6,
        elevation: 2,
    },
    viewSimilarText: {
        color: '#222',
    },
    thumbnails: {
        flexDirection: 'row',
        gap: screenWidth * 0.005,
        paddingHorizontal: screenWidth * 0.03,
        paddingBottom: screenHeight * 0.012,
    },
    thumbnail: {
        width: screenWidth * 0.13,
        height: screenHeight * 0.07,
        borderRadius: screenWidth * 0.025,
        marginRight: screenWidth * 0.025,
        borderWidth: 1,
        borderColor: '#939393',
        backgroundColor: '#f7f7f7',
    },
    imageTopRightIcons: {
        position: 'absolute',
        top: screenHeight * 0.01,
        right: screenWidth * 0.045,
        flexDirection: 'column',
        gap: screenHeight * 0.012,
        zIndex: 2,
    },
    heart: {
        padding: screenWidth * 0.02,
        marginLeft: screenWidth * 0.01,
    },
    share: {
        padding: screenWidth * 0.02,
        marginLeft: screenWidth * 0.01,
    },
});

export default ProductHeader; 