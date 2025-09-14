import React from 'react';
import { View,  StyleSheet, TouchableOpacity, Image, ScrollView, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import CallIcon from '../../assets/icons/contact.svg';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Text as TextTheme } from '../../components/Theme';
import HeaderSection from '../../components/header/HederSection';
import CustomBottomTabBar from '../../components/customBottomTabBar/CustomBottomTabBar';
import EmailIcon from '../../assets/icons/emailicon.svg'
import AddressIcon from '../../assets/icons/addressicon.svg'

const ContactContent = () => {
  const navigation = useNavigation();

  const width = Dimensions.get('window').width;
  const responsiveSize = (size) => {
    const scale = width / 395; // 375 is standard iPhone width
    return size * scale;
  };

  const styles = StyleSheet.create({
    header: {
      height: responsiveSize(56),
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: responsiveSize(12),
      backgroundColor: '#fff',
      borderBottomWidth: 1,
      borderBottomColor: '#eee',
      marginTop: Platform.OS === 'ios' ? 0 : responsiveSize(35),
    },
    headerLeft: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    backIcon: {
      width: responsiveSize(22),
      height: responsiveSize(22),
      resizeMode: 'contain',
    },
    headerTitle: {
      color: '#000000',
      textAlign: 'center',
      marginLeft: responsiveSize(5),
    },
    scrollContent: {
      paddingHorizontal: responsiveSize(11),
      // paddingBottom: responsiveSize(40),
      paddingTop: responsiveSize(5),
      flex:1
    },
    mapImage: {
      width: '100%',
      height: responsiveSize(250),
      borderRadius: responsiveSize(10),
      marginBottom: responsiveSize(18),
      resizeMode: 'cover',
    },
    card: {
      backgroundColor: '#fff',
      borderRadius: responsiveSize(8),
      flexDirection: 'row',
      alignItems: 'center',
      padding: responsiveSize(16),
      marginBottom: responsiveSize(18),
      marginHorizontal: responsiveSize(15),
      height: responsiveSize(94),
      boxShadow:'0px 1.39px 4.62px 0.92px #00000033'
    },
    iconBox: {
      width: responsiveSize(44),
      height: responsiveSize(44),
      borderRadius: responsiveSize(22),
      backgroundColor: '#0BBCB5',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: responsiveSize(16),
    },
    infoIcon: {
      width: responsiveSize(24),
      height: responsiveSize(24),
      tintColor: '#fff',
      resizeMode: 'contain',
    },
    infoBox: {
      flex: 1,
    },
    cardTitle: {
      color: '#000000',
      lineHeight: responsiveSize(18),
      marginBottom:2
    },
    cardText: {
      color: '#919191',
      lineHeight: responsiveSize(16),
    },
  });

  return (
    <View style={{ flex: 1, backgroundColor: '#F3F3F3' }}>
      {/* Header */}
      <HeaderSection
      title="Contact Us"
      onBack={() => navigation.goBack()}
      showCart={false}
      onCartPress={() => navigation.navigate('Cart')}
      />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Map Image */}
        <View style={{backgroundColor: '#fff', padding: responsiveSize(5), borderRadius: responsiveSize(6),flex:1}}>
        <Image source={require('../../assets/images/map.png')} style={styles.mapImage} />
        {/* Address Card */}
        <View style={styles.card}>
          <View style={styles.iconBox}>
            <AddressIcon height={responsiveSize(24)} width={responsiveSize(24)}/>
          </View>
          <View style={styles.infoBox}>
            <TextTheme fontFamily="semiBold" fontSize="sm" style={styles.cardTitle}>Our Address</TextTheme>
            <TextTheme fontFamily="regular" fontSize="sm" style={styles.cardText}>House No. 370-B, Amrit Place{"\n"}Behind D-Mart, Nipania{"\n"}Indore (M.P.)</TextTheme>
          </View>
        </View>
        {/* Call Card */}
        <View style={styles.card}>
          <View style={styles.iconBox}>
           <Icon name="call" size={responsiveSize(24)} color="white" />
          </View>
          <View style={styles.infoBox}>
            <TextTheme fontFamily="semiBold" fontSize="sm" style={styles.cardTitle}>Call Us</TextTheme>
            <TextTheme fontFamily="regular" fontSize="sm" style={styles.cardText}>+91 7400 60 6699</TextTheme>
          </View>
        </View>
        {/* Email Card */}
        <View style={styles.card}>
          <View style={styles.iconBox}>
           <EmailIcon height={responsiveSize(24)} width={responsiveSize(24)}/>
          </View>
          <View style={styles.infoBox}>
            <TextTheme fontFamily="semiBold" fontSize="sm" style={styles.cardTitle}>Email Us</TextTheme>
            <TextTheme fontFamily="regular" fontSize="sm" style={styles.cardText}>d4dramadresses@gmail.com</TextTheme>
          </View>
        </View>
        </View>
      </ScrollView>

      <View>
        <CustomBottomTabBar
          state={{
            index: 0,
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
  );
};

export default ContactContent;
