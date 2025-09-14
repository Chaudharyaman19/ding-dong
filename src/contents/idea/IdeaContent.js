import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Image, TouchableOpacity, Platform, ScrollView, FlatList, ImageBackground, Dimensions, ActivityIndicator } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { Text as TextTheme } from '../../components/Theme';
import HeaderSection from '../../components/header/HederSection';
import DollImage from '../../assets/images/doll.svg';
import { ideaApi } from '../../mocks/idea';

const { width } = Dimensions.get('window');
const responsiveSize = (size) => (width / 375) * size;

const IdeaContent = () => {
  const navigation = useNavigation();
  const [occasion, setOccasion] = useState('Occasions');
  const [dropdown, setDropdown] = useState(false);
  const [ideaProducts, setIdeaProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchIdeas();
  }, []);

  const fetchIdeas = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await ideaApi.getAllActiveIdeas();
      if (response && response.data && response.data.length > 0) {
        setIdeaProducts(response.data);
      } else {
        // Show no data state when API returns empty or no data
        setIdeaProducts([]);
        setError('No ideas available at the moment');
      }
    } catch (error) {
      setError('Failed to load ideas. Please try again later.');
      setIdeaProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const renderProduct = ({ item }) => (
    <View style={styles.productCard}>
      <Image source={item.image} style={styles.productImage} />
      <View style={{ flex: 1, marginLeft: 10 }}>
        <TextTheme fontFamily="medium" style={styles.productTitle}>{item.title}</TextTheme>
        <TextTheme fontFamily="medium" numberOfLines={3} style={styles.productDesc}>{item.desc}</TextTheme>
        <TextTheme fontFamily="semiBold" fontSize="sm" style={styles.productPrice}>Price: ${item.price}</TextTheme>
      </View>
    </View>
  );

  const renderNoData = () => (
    <View style={styles.noDataContainer}>
      <Icon name="inbox" size={60} color="#ccc" />
      <TextTheme fontFamily="medium" style={styles.noDataTitle}>No Ideas Available</TextTheme>
      <TextTheme fontFamily="regular" style={styles.noDataSubtitle}>
        {error || 'Check back later for new ideas and inspiration'}
      </TextTheme>
      <TouchableOpacity style={styles.retryButton} onPress={fetchIdeas}>
        <TextTheme fontFamily="medium" style={styles.retryButtonText}>Try Again</TextTheme>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      {/* Header */}
      <HeaderSection
        title="Idea"
        onBack={() => navigation.goBack()}
        showCart={false}
        onCartPress={() => navigation.navigate('Cart')}
      />
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        {/* Banner */}
        <View style={styles.bannerWrap}>
          <Image source={require('../../assets/images/ideabanner.png')} style={styles.banner} resizeMode="cover" />
        </View>
        {/* Speech Bubble */}
        <View style={styles.speechWrap}>
          <View style={styles.speechChar}>
            <DollImage width="100%" height="100%" />
            <View style={styles.textContainer}>
              <TextTheme
                fontFamily="medium"
                fontSize="xxxs"
                style={styles.speechText}
              >
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nunc
              </TextTheme>
            </View>
          </View>
        </View>
        {/* Idea Products & Dropdown */}
        <View style={styles.ideaRow}>
          <TextTheme fontFamily="semiBold" fontSize="md" style={styles.ideaLabel}>Idea Products</TextTheme>
          <TouchableOpacity style={styles.dropdownBtn} onPress={() => setDropdown(!dropdown)}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <View style={styles.dot} />
              <TextTheme fontFamily="medium" fontSize="xs" style={styles.dropdownText}>{occasion}</TextTheme>
            </View>
            <Icon name={dropdown ? 'keyboard-arrow-up' : 'keyboard-arrow-down'} size={15} color="#667085" />
          </TouchableOpacity>
        </View>

        {/* Content based on state */}
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#0BBCB5" />
            <TextTheme fontFamily="medium" style={styles.loadingText}>Loading ideas...</TextTheme>
          </View>
        ) : ideaProducts.length > 0 ? (
          <FlatList
            data={ideaProducts}
            renderItem={renderProduct}
            keyExtractor={item => item.id.toString()}
            scrollEnabled={false}
            contentContainerStyle={{ paddingBottom: 8 }}
          />
        ) : (
          renderNoData()
        )}
      </ScrollView>
    </View>
  );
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
    resizeMode: 'contain',
  },
  headerTitle: {
    color: '#222',
    marginLeft: responsiveSize(3),
  },
  bannerWrap: {
    marginBottom: responsiveSize(8),
    borderRadius: responsiveSize(4),
    overflow: 'hidden',
    marginTop: responsiveSize(10),
    marginHorizontal: responsiveSize(11)
  },
  banner: {
    width: '100%',
    height: responsiveSize(175),
    borderRadius: responsiveSize(4),
  },
  speechWrap: {
    marginHorizontal: responsiveSize(16),
    marginBottom: responsiveSize(12),
  },
  speechBubble: {
    backgroundColor: '#fffbe6',
    borderRadius: responsiveSize(12),
    borderWidth: 2,
    borderColor: '#FFD600',
    padding: responsiveSize(12),
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#FFD600',
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  speechText: {
    color: '#222',
  },
  speechChar: {
    width: responsiveSize(254),
    height: responsiveSize(90),
    position: 'relative',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: responsiveSize(20),
  },
  ideaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: responsiveSize(11),
    marginTop: responsiveSize(8),
    marginBottom: responsiveSize(8),
  },
  ideaLabel: {
    color: '#222',
  },
  dropdownBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: responsiveSize(5),
    borderWidth: 1,
    borderColor: '#eee',
    paddingHorizontal: responsiveSize(10),
    paddingVertical: responsiveSize(5),
    width: responsiveSize(135),
    justifyContent: 'space-between'
  },
  dot: {
    width: responsiveSize(6),
    height: responsiveSize(6),
    borderRadius: responsiveSize(4),
    backgroundColor: '#0BBCB5',
    marginRight: responsiveSize(4),
  },
  dropdownText: {
    color: '#222',
    marginRight: responsiveSize(2),
  },
  productCard: {
    backgroundColor: '#fff',
    borderRadius: responsiveSize(10),
    flexDirection: 'row',
    padding: responsiveSize(8),
    marginHorizontal: responsiveSize(11),
    marginBottom: responsiveSize(12),
    boxShadow: '2.15px 4.31px 8.62px 0px #0000000D',
    borderWidth: 1,
    borderColor: '#F4F4F5'
  },
  productImage: {
    width: responsiveSize(85),
    height: responsiveSize(105.5),
    borderRadius: responsiveSize(8),
    backgroundColor: '#eee',
  },
  productTitle: {
    color: '#000000',
    marginBottom: responsiveSize(2),
    fontSize: responsiveSize(12.92),
    lineHeight: responsiveSize(16)
  },
  productDesc: {
    color: '#888',
    marginBottom: responsiveSize(2),
    fontSize: responsiveSize(12.92),
  },
  productPrice: {
    color: '#009947',
    marginTop: responsiveSize(2),
    fontWeight: 'bold'
  },
  loadingContainer: {
    paddingVertical: responsiveSize(50),
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#0BBCB5',
    marginTop: responsiveSize(10),
  },
  noDataContainer: {
    paddingVertical: responsiveSize(60),
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: responsiveSize(20),
  },
  noDataTitle: {
    color: '#222',
    fontSize: responsiveSize(18),
    marginTop: responsiveSize(16),
    marginBottom: responsiveSize(8),
  },
  noDataSubtitle: {
    color: '#888',
    fontSize: responsiveSize(14),
    textAlign: 'center',
    lineHeight: responsiveSize(20),
    marginBottom: responsiveSize(24),
  },
  retryButton: {
    backgroundColor: '#0BBCB5',
    paddingHorizontal: responsiveSize(24),
    paddingVertical: responsiveSize(12),
    borderRadius: responsiveSize(8),
  },
  retryButtonText: {
    color: '#fff',
    fontSize: responsiveSize(14),
  },
});

export default IdeaContent;
