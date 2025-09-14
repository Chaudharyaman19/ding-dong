import React from 'react'
import { View, TouchableOpacity, StyleSheet, Image } from 'react-native'
import { Text as TextTheme } from '../../components/Theme';
import Icon from 'react-native-vector-icons/Ionicons';
import BannerImage from '../../assets/images/bannersection.svg'
import Childimage from '../../assets/images/childballon.svg'
import RedHeartImage from '../../assets/images/redheart.svg'
import { responsiveSize } from '../../constants/responsive';

const BannerSection = () => {
  return (
    <View style={styles.container}>
      <BannerImage 
        width="100%" 
        height="100%" 
        style={styles.backgroundImage}
        preserveAspectRatio="xMidYMid slice"
      />
      <View style={{position:'absolute', bottom:responsiveSize(0), right:responsiveSize(2)}}>
        <Childimage/>
      </View>
      <View style={{position:'absolute', top:responsiveSize(10), right:responsiveSize(15)}}>
        <RedHeartImage/>
      </View>

      <View style={{position:'absolute', top:responsiveSize(2), right:responsiveSize(40)}}> 
        <Image 
          source={require('../../assets/images/smilegif.gif')}
          style={{width:responsiveSize(16), height:responsiveSize(16)}}
          resizeMode="contain"
        />
      </View>

      <View style={styles.contentContainer}>
        <View>
          <TextTheme fontFamily="semiBold" fontSize="xs" style={styles.subtitle}>Our Rental Experience,</TextTheme>
          <TextTheme fontFamily="semiBold" fontSize="xs" style={styles.subtitle}>Now Your Buying Confidence</TextTheme>
        </View>
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button}>
            <TextTheme fontFamily="semiBold" style={styles.buttonText}>Buy Now</TextTheme>
            <Icon name="arrow-forward-outline" size={responsiveSize(18)} color="#FF0013" style={{marginTop:responsiveSize(1)}}/>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    height: responsiveSize(71),
    width: '100%',
    position: 'relative',
  },
  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: responsiveSize(15),
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    zIndex: 1,
  },
  subtitle: {
    fontSize: responsiveSize(12),
    color: '#fff',
    marginBottom: 0
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: responsiveSize(15),
    marginRight: responsiveSize(30),
    marginTop: responsiveSize(7),
  },
  button: {
    backgroundColor: '#FFFFFF',
    borderRadius: responsiveSize(8),
    height: responsiveSize(28),
    width: responsiveSize(100),
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: responsiveSize(2),
    marginBottom: responsiveSize(8),
    boxShadow: '0px 4px 4px 0px rgba(0, 0, 0, 0.25)',
  },
  buttonText: {
    color: '#FF0013',
    fontSize: responsiveSize(15),
    marginTop: responsiveSize(2)
  }
})

export default BannerSection
