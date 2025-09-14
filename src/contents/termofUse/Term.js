import React from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView, Image, Dimensions, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Text as TextTheme } from '../../components/Theme';
import HeaderSection from '../../components/header/HederSection';
import CustomBottomTabBar from '../../components/customBottomTabBar/CustomBottomTabBar';
import { TERMS_DATA, TERMS_STYLES } from '../../constants/terms';

const { width } = Dimensions.get('window');
const responsiveSize = (size) => (width / 375) * size;

const Term = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <HeaderSection
        title="Terms of Use"
        onBack={() => navigation.goBack()}
        showCart={false}
        onCartPress={() => navigation.navigate('Cart')}
      />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <View style={styles.greetingBox}>
            <TextTheme fontFamily="semiBold" fontSize="md" style={styles.greetingTitle}>HELLO !!</TextTheme>
            <TextTheme fontFamily='regular' fontSize='sm' style={styles.greetingText}>Before you create an account, please read and accept our Terms & Conditions</TextTheme>
          </View>


          <View style={styles.greetingBox}>
            <TextTheme fontFamily='semiBold' fontSize='md' style={styles.sectionTitle}>
              {TERMS_DATA.title}
            </TextTheme>
            <TextTheme fontFamily='regular' fontSize='xs' style={styles.sectionText}>
              Please read these terms and conditions (terms and conditions", "terms") carefully before using Daily UI mobile application ("app", "service") operated by Daily UI ("us","we","our").
            </TextTheme>
            <TextTheme fontFamily='semiBold' fontSize='md' style={styles.sectionSubtitle}>
              {TERMS_DATA.introduction.title}
            </TextTheme>
            <TextTheme fontFamily='regular' fontSize='xs' style={styles.sectionText}>
              {TERMS_DATA.introduction.content}
            </TextTheme>
            <TextTheme fontFamily='semiBold' fontSize='md' style={styles.sectionSubtitle}>
              {TERMS_DATA.privacyPolicy.title}
            </TextTheme>
            <TextTheme fontFamily='regular' fontSize='xs' style={styles.sectionText}>
              {TERMS_DATA.privacyPolicy.content}
            </TextTheme>
            <TextTheme fontFamily='semiBold' fontSize='md' style={styles.sectionSubtitle}>
              {TERMS_DATA.accountRegistration.title}
            </TextTheme>
            <TextTheme fontFamily='regular' fontSize='xs' style={styles.sectionText}>
              {TERMS_DATA.accountRegistration.content}
            </TextTheme>
            <TextTheme fontFamily='semiBold' fontSize='md' style={styles.sectionSubtitle}>
              {TERMS_DATA.rentalTerms.title}
            </TextTheme>
            <TextTheme fontFamily='regular' fontSize='xs' style={styles.sectionText}>
              {TERMS_DATA.rentalTerms.content}
            </TextTheme>
            <TextTheme fontFamily='semiBold' fontSize='md' style={styles.sectionSubtitle}>
              {TERMS_DATA.userObligations.title}
            </TextTheme>
            <TextTheme fontFamily='regular' fontSize='xs' style={styles.sectionText}>
              {TERMS_DATA.userObligations.content}
            </TextTheme>
            <TextTheme fontFamily='semiBold' fontSize='md' style={styles.sectionSubtitle}>
              {TERMS_DATA.paymentAndRefunds.title}
            </TextTheme>
            <TextTheme fontFamily='regular' fontSize='xs' style={styles.sectionText}>
              {TERMS_DATA.paymentAndRefunds.content}
            </TextTheme>
            <TextTheme fontFamily='semiBold' fontSize='md' style={styles.sectionSubtitle}>
              {TERMS_DATA.deliveryAndReturn.title}
            </TextTheme>
            <TextTheme fontFamily='regular' fontSize='xs' style={styles.sectionText}>
              {TERMS_DATA.deliveryAndReturn.content}
            </TextTheme>
            <TextTheme fontFamily='semiBold' fontSize='md' style={styles.sectionSubtitle}>
              {TERMS_DATA.limitationOfLiability.title}
            </TextTheme>
            <TextTheme fontFamily='regular' fontSize='xs' style={styles.sectionText}>
              {TERMS_DATA.limitationOfLiability.content}
            </TextTheme>
            <TextTheme fontFamily='semiBold' fontSize='md' style={styles.sectionSubtitle}>
              {TERMS_DATA.privacy.title}
            </TextTheme>
            <TextTheme fontFamily='regular' fontSize='xs' style={styles.sectionText}>
              {TERMS_DATA.privacy.content}
            </TextTheme>
            <TextTheme fontFamily='semiBold' fontSize='md' style={styles.sectionSubtitle}>
              {TERMS_DATA.changesToTerms.title}
            </TextTheme>
            <TextTheme fontFamily='regular' fontSize='xs' style={styles.sectionText}>
              {TERMS_DATA.changesToTerms.content}
            </TextTheme>
            <TextTheme fontFamily='semiBold' fontSize='md' style={styles.sectionSubtitle}>
              {TERMS_DATA.contactUs.title}
            </TextTheme>
            <TextTheme fontFamily='regular' fontSize='xs' style={styles.sectionText}>
              {TERMS_DATA.contactUs.content}
            </TextTheme>
          </View>
        </View>
      </ScrollView>

      <View>
        <CustomBottomTabBar
          state={{
            index: 0, // highlight Home, change as needed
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
    backgroundColor: '#F3F3F3',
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
    gap: responsiveSize(5)
  },
  headerLeft: {
    flexDirection: 'row',
    gap: responsiveSize(10)
  },
  backIcon: {
    width: responsiveSize(22),
    height: responsiveSize(22),
    resizeMode: 'contain',
  },
  headerTitle: {
    fontSize: responsiveSize(16),
    fontWeight: 'bold',
    color: '#000',
  },
  scrollContent: {
    paddingHorizontal: responsiveSize(11),
    paddingTop: responsiveSize(5)
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: responsiveSize(6),
    padding: responsiveSize(16),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: responsiveSize(6),
    elevation: 2,
    marginBottom: responsiveSize(5),
  },
  greetingBox: {
    backgroundColor: '#F9F9F9',
    borderRadius: responsiveSize(10),
    padding: responsiveSize(12),
    marginBottom: responsiveSize(10),
  },
  greetingTitle: {
    color: '#6C7278',
    marginBottom: responsiveSize(2),
    lineHeight: responsiveSize(20)
  },
  greetingText: {
    color: '#000000',
    lineHeight: responsiveSize(18)
  },
  sectionBox: {
    marginTop: responsiveSize(2),
  },
  sectionTitle: {
    color: '#6C7278',
    marginBottom: responsiveSize(8),
    lineHeight: responsiveSize(20)
  },
  sectionSubtitle: {
    color: '#6C7278',
    marginTop: responsiveSize(12),
    marginBottom: responsiveSize(2),
    lineHeight: responsiveSize(20)
  },
  sectionText: {
    color: '#6C7278',
    marginBottom: responsiveSize(2),
    lineHeight: responsiveSize(20)
  },
});

export default Term;
