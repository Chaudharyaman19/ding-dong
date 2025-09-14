import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView, Image, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Text as TextTheme } from '../../components/Theme';
import HeaderSection from '../../components/header/HederSection';
import CustomBottomTabBar from '../../components/customBottomTabBar/CustomBottomTabBar';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const questions = Array.from({ length: 6 }).map(() => ({
  question: 'What is D4 Customer care Number?',
  answer: 'You can contact D4 Customer Care at 1800-123-4567 or email support@d4.com.'
}));

const HelpCenterContent = () => {
  const navigation = useNavigation();
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = idx => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#F3F3F3' }}>
      {/* Header */}
     <HeaderSection
     title="Help Center"
     onBack={() => navigation.goBack()}
     showCart={false}
     onCartPress={() => navigation.navigate('Cart')}
     // cartCount={3}
     />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Image source={require('../../assets/images/helpcenter.png')} style={styles.helpImage} />
          <View style={styles.helpBox}>
            <TextTheme fontFamily="semiBold" fontSize="sm" style={styles.helpTitle}>Help Center</TextTheme>
            <TextTheme fontFamily="regular" style={styles.helpDesc}>Please get in touch and we will be happy to help you.\nGet quick customer support by selecting your item</TextTheme>
            <TextTheme fontFamily="medium" fontSize="sm" style={styles.helpEmail}>d4dramresses@gmail.com</TextTheme>
            <TextTheme fontFamily="medium" fontSize="sm" style={styles.helpPhone}>+91 7400 60 6699</TextTheme>
          </View>

          <View style={styles.issuesBox}>
            <TextTheme fontFamily="semiBold" fontSize="sm" style={styles.issuesTitle}>What issues are you facing?</TextTheme>
            {questions.map((item, idx) => (
              <View key={idx}>
                <TouchableOpacity
                  style={styles.accordionHeader}
                  onPress={() => handleToggle(idx)}
                  activeOpacity={0.7}
                >
                  <TextTheme fontFamily="medium" fontSize="xs" style={styles.accordionTitle}>
                    {item.question}
                  </TextTheme>
                  <Icon 
                    name={openIndex === idx ? 'keyboard-arrow-up' : 'keyboard-arrow-down'} 
                    size={20} 
                    color="#222" 
                  />
                </TouchableOpacity>
                {openIndex === idx && (
                  <View style={styles.accordionContent}>
                    <TextTheme fontFamily="regular" fontSize="sm" style={styles.accordionText}>{item.answer}</TextTheme>
                  </View>
                )}
                {idx !== questions.length - 1 && <View style={styles.divider} />}
              </View>
            ))}
          </View>
        </View>
        {/* <View style={styles.card}>
          
        </View> */}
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
  header: {
    height: screenHeight * 0.07,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: screenWidth * 0.03,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    marginTop: Platform.OS === 'ios' ? 0 : screenHeight * 0.04,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: screenWidth * 0.02,
  },
  backIcon: {
    width: screenWidth * 0.06,
    height: screenWidth * 0.06,
    resizeMode: 'contain',
  },
  headerTitle: {
    color: '#000',
    textAlign: 'center',
    marginLeft: screenWidth * 0.01,
  },
  scrollContent: {
    paddingHorizontal: screenWidth * 0.03,
    paddingTop: screenHeight * 0.01,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: screenWidth * 0.015,
    paddingVertical: screenHeight * 0.015,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
    marginBottom: screenHeight * 0.01,
    paddingHorizontal: screenWidth * 0.04,
  },
  helpImage: {
    width: '100%',
    height: screenHeight * 0.25,
    borderRadius: screenWidth * 0.03,
    marginBottom: screenHeight * 0.01,
    resizeMode: 'cover',
  },
  helpBox: {
    backgroundColor: '#F7F7F7',
    borderRadius: screenWidth * 0.025,
    padding: screenWidth * 0.03,
    marginBottom: 0,
  },
  helpTitle: {
    color: '#000',
    marginBottom: screenHeight * 0.005,
    fontSize: screenWidth * 0.04,
  },
  helpDesc: {
    color: '#000000',
    fontSize: screenWidth * 0.025,
    marginBottom: screenHeight * 0.008,
    lineHeight: screenHeight * 0.02,
  },
  helpEmail: {
    color: '#656565',
    fontSize: screenWidth * 0.025,
  },
  helpPhone: {
    color: '#656565',
    fontSize: screenWidth * 0.025,
    marginBottom: screenHeight * 0.003,
  },
  issuesBox: {
    backgroundColor: '#F7F7F7',
    borderRadius: screenWidth * 0.02,
    padding: screenWidth * 0.03,
    marginBottom: 0,
    marginTop: screenHeight * 0.01,
    gap: screenHeight * 0.01,
  },
  issuesTitle: {
    color: '#000000',
    marginBottom: screenHeight * 0.015,
    fontSize: screenWidth * 0.04,
  },
  accordionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: screenHeight * 0.02,
    paddingHorizontal: screenWidth * 0.025,
    backgroundColor: '#fff',
    borderRadius: screenWidth * 0.012,
  },
  accordionTitle: {
    color: '#000',
    flex: 1,
    fontSize: screenWidth * 0.035,
  },
  accordionArrow: {
    fontSize: screenWidth * 0.045,
    color: '#000000',
    marginLeft: screenWidth * 0.02,
  },
  accordionContent: {
    paddingVertical: screenHeight * 0.01,
    paddingHorizontal: screenWidth * 0.005,
  },
  accordionText: {
    color: '#444',
    fontSize: screenWidth * 0.032,
    lineHeight: screenHeight * 0.025,
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginLeft: 0,
    marginRight: 0,
  },
});

export default HelpCenterContent;
