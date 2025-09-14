import React, { useEffect } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  ScrollView,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Text as TextTheme } from '../../components/Theme';
import { useDispatch, useSelector } from 'react-redux';
import { getExploreMoreList } from '../../redux/slices/home';
import {API_URL_CONFIG} from "../../config/env"
import { fetchProductsWithFilters } from '../../redux/slices/product';

const { width } = Dimensions.get('window');
const responsiveSize = (size) => (width / 375) * size;

const exploreItems = [
  { id: 1, title: 'Cultural Function', image: require('../../assets/images/rent.jpg') },
  { id: 2, title: 'Annual Day', image: require('../../assets/images/rent.jpg') },
  { id: 3, title: 'Fancy Dress', image: require('../../assets/images/rent.jpg') },
  { id: 4, title: 'Fancy Dress', image: require('../../assets/images/rent.jpg') },
  { id: 5, title: 'Fancy Dress', image: require('../../assets/images/rent.jpg') },
];

const ExploreCard = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {exploreMore} = useSelector((state) => state?.home);
  // console.log("exploreMore",exploreMore)
  
  useEffect(() => {
    dispatch(getExploreMoreList());
  }, []);
  // console.log(exploreMore,'exploreMore');
  const handleCardPress = (text) => {
    let data = {
      page:1,
      perPage:10,
      product_categories: [`${text}`]
    }
    // console.log(data)
    dispatch(fetchProductsWithFilters(data))
    navigation.navigate('product')
  };

  return (
    <View style={styles.container}>
      <View style={styles.exploreHeader}>
        <TextTheme fontFamily="semiBold" fontSize="md" style={styles.exploreText}>Explore More</TextTheme>
        
        <TouchableOpacity onPress={()=>navigation.navigate('Category')}>
          
        <TextTheme fontFamily="medium" fontSize="sm" style={styles.viewAll}>View All</TextTheme>
        </TouchableOpacity>
      </View>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false} 
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.exploreList}>
          { exploreMore && exploreMore?.length > 0 && exploreMore?.map((item,index) => (
            <TouchableOpacity
              key={index}
              style={styles.card}
              onPress={()=>handleCardPress(item?._id)}
              activeOpacity={1}
            >
              <Image 
                source={{ uri: `${API_URL_CONFIG}/uploads/category-logo/${item?.logo}` }} 
                style={styles.image}
                resizeMode="cover"
              />
              <TextTheme 
                fontFamily="medium" 
                fontSize="xs" 
                style={styles.label}
                numberOfLines={1}
              >
                {item?.categoryTitle}
              </TextTheme>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    
  },
  exploreHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: responsiveSize(5),
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal:responsiveSize(13)
  },
  exploreText: {
    color: '#0BBCB5',
  },
  viewAll: {
    color: '#939393',
  },
  scrollContent: {
    paddingHorizontal: responsiveSize(13),
  },
  exploreList: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: responsiveSize(8),
  },
  card: {
    alignItems: 'center',
    borderWidth: 1,
    paddingVertical: responsiveSize(8),
    borderRadius: responsiveSize(10),
    borderColor: '#D8D8D8',
    backgroundColor: '#fff',
    width: responsiveSize(114),
  },
  image: {
    width: responsiveSize(96),
    height: responsiveSize(98),
    borderRadius: responsiveSize(10),
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: {
          width: responsiveSize(3),
          height: responsiveSize(3),
        },
        shadowOpacity: 0.25,
        shadowRadius: responsiveSize(4),
      },
      android: {
        elevation: 4,
      },
    }),
  },
  label: {
    textAlign: 'center',
    color: '#222',
    width: '100%',
    flex: 1,
    marginTop: responsiveSize(8),
    lineHeight: responsiveSize(13),
  },
});

export default ExploreCard;
