import React from 'react';
import { View, StyleSheet, Image, Dimensions } from 'react-native';
import { Text } from '../Theme';

const { width } = Dimensions.get('window');

const ProductCard = () => {
    return (
        <View style={styles.card}>
            <Image
                source={require('../../assets/images/rent.jpg')}
                style={styles.productImage}
                resizeMode="cover"
            />
            <View style={styles.cardContent}>
                <Text fontFamily='medium' fontSize='xs' style={styles.productTitle} numberOfLines={2}>
                    Max Fashion Girls Smocked Ruffled Sleeve Dress
                </Text>
                <Text fontFamily='medium' fontSize='xxs' style={styles.seller}>
                    Seller: <Text fontFamily='medium' fontSize='xxs' style={styles.sellerName}>HonsasConsumerLTD</Text>
                </Text>
                <Text fontFamily='medium' fontSize='md' style={styles.price}>₹899.00</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: width * 0.025,
        marginBottom: width * 0.04,
        alignItems: 'center',
        padding: width * 0.012,
        marginTop: width * 0.012,
        boxShadow: "2px 4px 8px 0px #0000000D",
        width: '100%',
    },
    productImage: {
        width: width * 0.2,
        height: width * 0.25,
        borderRadius: width * 0.02,
        marginRight: width * 0.025,
    },
    cardContent: {
        flex: 1,
        paddingRight: width * 0.02,
    },
    productTitle: {
        marginBottom: width * 0.005,
        fontSize: width * 0.035,
    },
    seller: {
        color: '#888',
        fontSize: width * 0.03,
    },
    sellerName: {
        color: '#bdbdbd',
        fontSize: width * 0.03,
    },
    price: {
        marginTop: width * 0.025,
        fontSize: width * 0.04,
    }
});

export default ProductCard; 