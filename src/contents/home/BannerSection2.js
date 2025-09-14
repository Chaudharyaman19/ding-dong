import React, { useEffect, useRef } from 'react'
import { View, Image, TouchableOpacity, StyleSheet, Animated, Easing, Linking, Alert } from 'react-native'
import { Text as TextTheme } from '../../components/Theme';
import Icon from 'react-native-vector-icons/Ionicons';
import WhatsAppIcon from '../../assets/icons/whatsapp.svg';
import BannerImage from '../../assets/images/banner11.svg'
import StarIcon from '../../assets/icons/staricon.svg'
import { responsiveSize } from '../../constants/responsive';
import Toast from 'react-native-toast-message';

const BannerSection2 = () => {
  const bounceAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const startBounceAnimation = () => {
      Animated.sequence([
        Animated.timing(bounceAnim, {
          toValue: 1,
          duration: 1000,
          easing: Easing.linear,
          useNativeDriver: false, // Changed from true to false for transform animations
        }),
        Animated.timing(bounceAnim, {
          toValue: 0,
          duration: 1000,
          easing: Easing.linear,
          useNativeDriver: false, // Changed from true to false for transform animations
        })
      ]).start(() => startBounceAnimation());
    };

    startBounceAnimation();
  }, []);

  const translateY = bounceAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -responsiveSize(5)]
  });

  const handleWhatsAppPress = () => {
    const phoneNumber = '8873405508' // Add phone number with country code if needed, e.g. '919999999999'
    const message = encodeURIComponent('Hello! I am interested in group bookings.');
    let url = `whatsapp://send?text=${message}`;
    if (phoneNumber) {
      url += `&phone=${phoneNumber}`;
    }
    Linking.canOpenURL(url)
      .then((supported) => {
        if (!supported) {
          Toast.show({ type: 'error', text1: 'WhatsApp not installed', text2: 'Please install WhatsApp to send a message.' });
        } else {
          return Linking.openURL(url);
        }
      })
      .catch((err) => Toast.show({ type: 'error', text1: 'An error occurred', text2: String(err) }));
  };

  return (
    <View style={styles.container}>
      <View style={styles.contentContainer}>
        <View style={{justifyContent:'center', height: responsiveSize(80)}}>
          <TextTheme fontFamily="semiBold" style={styles.subtitle}>Group Bookings Now Available</TextTheme>
          <TextTheme fontFamily="semiBold" style={styles.subtitle}>Planing a school functions, theme party etc ?</TextTheme>
        </View>
        <TouchableOpacity style={styles.buttonContainer} onPress={handleWhatsAppPress}>
          <Animated.View style={{ transform: [{ translateY }] }}>
            <WhatsAppIcon width={responsiveSize(35)} height={responsiveSize(35)} color="#1FAF38" />
          </Animated.View>
        </TouchableOpacity>
      </View>
      <BannerImage width="100%" height="100%" preserveAspectRatio="xMidYMid slice" />
      {/* <View style={{position:'absolute',bottom:0,right:0}}>  
        <StarIcon width={responsiveSize(35)} height={responsiveSize(35)} />
      </View> */}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    height: responsiveSize(72),
    objectFit:'cover',
  },
  contentContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1,
    paddingHorizontal: responsiveSize(20),
    flexDirection:'row',
    alignItems: 'center',
    justifyContent:'space-between'
  },
  subtitle: {
    fontSize: responsiveSize(12),
    color: '#fff',
  },
  buttonContainer: {
    paddingBottom: responsiveSize(10)
  },
  button: {
    backgroundColor: '#FFFFFF',
    borderRadius: responsiveSize(8),
    height: responsiveSize(28),
    width: responsiveSize(104),
    justifyContent:'center',
    alignItems:'center',
    flexDirection:'row',
    gap: responsiveSize(4)
  },
  buttonText: {
    color: '#FF0013',
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
})

export default BannerSection2
