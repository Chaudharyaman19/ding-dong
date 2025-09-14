import React from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView, Platform, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Text } from '../../components/Theme';
import HeaderSection from '../../components/header/HederSection';
import CustomBottomTabBar from '../../components/customBottomTabBar/CustomBottomTabBar';
import Logo from '../../assets/images/logo2.svg';

const { width } = Dimensions.get('window');
const responsiveSize = (size) => (width / 375) * size;

const aboutText = `D4 journey is very interesting, when we saw lots of parents are searching dresses for their kids and not getting as per their needs that time they are little bit annoyed as they have to cover a longer distance for this work. To overcome this we had brought D4 in focus.\nIn D4 we are providing on door delivery to our customer, to save their valuable time.\nD4 directly deals with customers, we are service based firm which provides dresses on rent based on the requirements with low charges for dress. We only focus customer satisfaction. We believe in spreading happiness to our customers - that's why our name is D4 because you need to do "ding dong ding" every time getting satisfied.\nBest quality in less rent.\nOnline booking.\nThe best material for your kid.\nThe perfect style for your kids.\nClothing made better.\nMake your babies comfortable\nClothes do define the class. Get classy with us.`;

const AboutContent = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <HeaderSection
        title="About Us"
        onBack={() => navigation.goBack()}
        showCart={false}
        onCartPress={() => navigation.navigate('Cart')}
      />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Logo width={responsiveSize(35)} height={responsiveSize(35)} />
          <View style={styles.aboutBox}>
            <Text fontFamily="semiBold" fontSize="md" style={styles.aboutTitle}>About Us</Text>
            <Text fontFamily="regular" fontSize="sm" style={styles.aboutText}>{aboutText}</Text>
          </View>
          <View style={styles.contactBox}>
            <Text fontFamily="regular"  style={styles.contactText}>If you need help or you have any questions, feel free to contact me by email.</Text>
            <TouchableOpacity style={styles.emailBtn}>
              <Text fontFamily="medium" fontSize="xs" style={styles.emailBtnText}>d4dramaddresses@gm</Text>
            </TouchableOpacity>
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafafa',
  },
  header: {
    height: responsiveSize(56),
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: responsiveSize(12),
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    marginTop: Platform.OS === 'ios' ? 0 : 35,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: responsiveSize(5),
  },
  headerTitle: {
    color: '#000000',
  },
  scrollContent: {
    paddingHorizontal: responsiveSize(11),
    paddingTop: responsiveSize(5)
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: responsiveSize(6),
    paddingHorizontal: responsiveSize(16),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: responsiveSize(6),
    elevation: 2,
    marginBottom: responsiveSize(10),
    paddingTop:5,
    paddingBottom:16,
  },
  logo: {
    width: responsiveSize(60),
    height: responsiveSize(60),
    resizeMode: 'contain',
    alignSelf: 'flex-start',
    marginBottom: responsiveSize(8),
  },
  aboutBox: {
    backgroundColor: '#F9F9F9',
    borderRadius: responsiveSize(10),
    padding: responsiveSize(8),
    marginBottom: responsiveSize(11),
    marginTop:5,
  },
  aboutTitle: {
    color: '#888',
    marginBottom: responsiveSize(6),
    lineHeight: responsiveSize(20),
  },
  aboutText: {
    color: '#222',
  },
  contactBox: {
    backgroundColor: '#F9F9F9',
    borderRadius: responsiveSize(10),
    padding: responsiveSize(12),
    alignItems: 'center',
  },
  contactText: {
    color: '#000000',
    marginBottom: responsiveSize(10),
    textAlign: 'center',
    lineHeight: responsiveSize(18),
    fontSize:10
  },
  emailBtn: {
    borderWidth: responsiveSize(1.5),
    borderColor: '#0BBCB5',
    borderRadius: responsiveSize(4),
    paddingVertical: responsiveSize(10),
    paddingHorizontal: responsiveSize(30),
    backgroundColor: '#fff',
  },
  emailBtnText: {
    color: '#0BBCB5',
    lineHeight: responsiveSize(15),
  },
});

export default AboutContent;
