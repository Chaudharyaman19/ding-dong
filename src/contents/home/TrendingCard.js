// screens/ProductsScreen.js
import React, { useEffect } from 'react';
import { View, ScrollView, StyleSheet, Image, TouchableOpacity } from 'react-native';
import ProductCard from './ProductCard';
import { Text } from '../../components/Theme';
import { useDispatch, useSelector } from 'react-redux';
import { getTrendingList } from '../../redux/slices/home';
import { useNavigation } from '@react-navigation/native';

const dummyImage =  require('../../assets/images/productcard.jpg'); // replace with your actual image

const TrendingCard = () => {
  const navigation = useNavigation()
  const dispatch = useDispatch();
  const {trending} = useSelector((state) => state?.home);
  useEffect(() => {
    dispatch(getTrendingList());
  }, []);
  // console.log(trending,'trending data has');
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text fontFamily="semiBold" fontSize="md"  style={styles.heading}>Trending</Text>
        <TouchableOpacity onPress={()=>navigation.navigate('product')}>

        <Text fontFamily="medium" fontSize="sm" style={styles.viewAll}>View All</Text>
        </TouchableOpacity>
      </View>
      <View style={{marginTop:4,marginLeft:13}}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {trending && trending?.length > 0 && trending?.map((item, index) => (
            <ProductCard key={index}  item={item} />
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FEFEFE',
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width:'100%',
    alignSelf:'center',
    paddingHorizontal:13
  },
  heading: {
    color: '#0cb8b6',
    lineHeight:18
  },
  viewAll: {
    color: '#999',
  },
  tabRow: {
    flexDirection: 'row',
    backgroundColor: '#e7e7e7',
    padding: 4,
    borderRadius: 20,
    marginBottom: 16,
    width:'90%',
    alignSelf:'center'
  },
  activeTab: {
    backgroundColor: '#fff',
    color: '#0cb8b6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 6,
  },                    
  inactiveTab: {
    color: '#555',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
});

export default TrendingCard;
