import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView, Image, Platform, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Text as TextTheme } from '../../components/Theme';
import HeaderSection from '../../components/header/HederSection';
import CustomBottomTabBar from '../../components/customBottomTabBar/CustomBottomTabBar';
import { PRIVACY_SECTIONS } from '../../constants/privacyConstants';

const { width } = Dimensions.get('window');
const responsiveSize = (size) => (width / 375) * size;

const PrivacyContent = () => {
  const navigation = useNavigation();
  const [openSection, setOpenSection] = useState(null);

  const handleToggle = (idx) => {
    setOpenSection(openSection === idx ? null : idx);
  };

  return (
    <View style={styles.container}>
      <HeaderSection
        title="Policies"
        onBack={() => navigation.goBack()}
        showCart={false}
        onCartPress={() => navigation.navigate('Cart')}
      />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <TextTheme fontFamily="semiBold" fontSize="sm" style={styles.cardTitle}>Privacy Policy</TextTheme>
          {PRIVACY_SECTIONS.map((section, idx) => (
            <View key={idx}>
              <TouchableOpacity
                style={styles.accordionHeader}
                onPress={() => handleToggle(idx)}
                activeOpacity={0.7}
              >
                <TextTheme fontFamily="semiBold" fontSize="xs" style={styles.accordionTitle}>
                  {section.title}
                </TextTheme>
                <Icon
                  name={openSection === idx ? 'keyboard-arrow-up' : 'keyboard-arrow-down'}
                  size={responsiveSize(24)}
                  color="#222"
                />
              </TouchableOpacity>
              {openSection === idx && (
                <View style={styles.accordionContent}>
                  {Array.isArray(section.content) ? (
                    section.content.map((item, contentIdx) => (
                      <TextTheme
                        key={contentIdx}
                        fontFamily="regular"
                        fontSize="sm"
                        style={[styles.accordionText, contentIdx > 0 && styles.contentSpacing]}
                      >
                        {item}
                      </TextTheme>
                    ))
                  ) : (
                    <TextTheme fontFamily="regular" fontSize="sm" style={styles.accordionText}>
                      {section.content}
                    </TextTheme>
                  )}
                </View>
              )}
              {idx !== PRIVACY_SECTIONS.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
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
    color: '#000000',
    textAlign: 'center',
  },
  scrollContent: {
    paddingHorizontal: responsiveSize(11),
    // paddingBottom: responsiveSize(40),
    paddingTop: responsiveSize(5),
    flex:1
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
    // marginBottom: responsiveSize(20),
    flex:1
  },
  cardTitle: {
    color: '#6C7278',
    marginBottom: responsiveSize(12),
    lineHeight: responsiveSize(20)
  },
  accordionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: responsiveSize(14),
    paddingHorizontal: 0,
    backgroundColor: 'transparent',
  },
  accordionTitle: {
    color: '#000',
    flex: 1,
    lineHeight: responsiveSize(18)
  },
  accordionArrow: {
    fontSize: responsiveSize(18),
    color: '#888',
    marginLeft: responsiveSize(8),
  },
  accordionContent: {
    paddingVertical: responsiveSize(8),
    paddingHorizontal: responsiveSize(2),
  },
  accordionText: {
    color: '#888',
    fontSize: responsiveSize(13),
    lineHeight: responsiveSize(25)
  },
  divider: {
    height: responsiveSize(1),
    backgroundColor: '#eee',
    marginLeft: 0,
    marginRight: 0,
  },
  contentSpacing: {
    marginTop: responsiveSize(8)
  },
});

export default PrivacyContent;
