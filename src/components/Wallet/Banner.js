import React from 'react';
import { View, StyleSheet, Image, Dimensions } from 'react-native';
import { Text } from '../../components/Theme';
import BgImage from '../../assets/images/walletbanner.svg';
import Profile from '../../assets/images/walletprofile.svg';
import CoinImage from '../../assets/images/coin.svg';
import FlowerImage from '../../assets/images/walletflower2.svg';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const Banner = () => {
    return (
        <View style={styles.bannerContainer}>
            <View style={styles.bannerContent}>
                <View style={styles.mainContainer}>
                    <View style={styles.avatarContainer}>
                        <BgImage
                            width="100%"
                            height={screenHeight * 0.25}
                            preserveAspectRatio="xMidYMid slice"
                        />
                        <View style={styles.topFlowerContainer}>
                            <Image 
                                source={require('../../assets/images/walletflower3.png')}
                                style={styles.flowerImage}
                                resizeMode="contain"
                            />
                        </View>
                        <View style={styles.bottomFlowerContainer}>
                            <Image 
                                source={require('../../assets/images/walletflower3.png')}
                                style={styles.flowerImage}
                                resizeMode="contain"
                            />
                        </View>
                    </View>
                    <View style={styles.profileContainer}>
                        <Profile />
                        <Text fontFamily='protest' fontSize={screenWidth * 0.05} style={styles.hiText}>Hii Priya !!</Text>
                    </View>

                    <View style={styles.balanceContainer}>
                        <View>
                            <Text fontFamily='semiBold' fontSize={screenWidth * 0.035} style={styles.balanceLabel}>Total Balance</Text>
                            <Text fontFamily='bold' style={styles.balanceValue}>$12.89</Text>
                        </View>
                        <CoinImage style={styles.coinImage} />
                    </View>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    bannerContainer: {
        width: '100%',
        marginBottom: screenHeight * 0.01
    },
    bannerContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    mainContainer: {
        width: '100%',
        position: 'relative'
    },
    avatarContainer: {
        width: '100%',
        height: screenHeight * 0.25,
        flex: 1,
        position: 'relative',
        paddingTop: screenHeight * 0.01
    },
    topFlowerContainer: {
        position: 'absolute',
        top: 0,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%'
    },
    bottomFlowerContainer: {
        position: 'absolute',
        bottom: -screenHeight * 0.02,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%'
    },
    flowerImage: {
        width: screenWidth * 0.3,
        height: screenWidth * 0.3
    },
    profileContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: screenHeight * 0.1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    balanceContainer: {
        position: 'absolute',
        top: screenHeight * 0.07,
        left: 0,
        right: 0,
        bottom: 0,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: screenWidth * 0.03
    },
    hiText: {
        color: '#fff',
        marginTop: screenHeight * 0.01
    },
    balanceLabel: {
        color: '#fff',
        marginLeft: screenWidth * 0.04,
        marginTop: screenHeight * 0.01
    },
    balanceValue: {
        color: '#fff',
        marginLeft: screenWidth * 0.04,
        marginBottom: screenHeight * 0.01,
        fontSize: screenWidth * 0.075
    },
    coinImage: {
        marginRight: screenWidth * 0.05
    }
});

export default Banner; 