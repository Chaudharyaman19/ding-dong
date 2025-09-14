// screens/ProductsScreen.js
import React, { useEffect, useState } from 'react';
import { View, ScrollView, StyleSheet, Image, TouchableOpacity } from 'react-native';
import ProductCard from './ProductCard';
import { Text } from '../../components/Theme';
import { useDispatch, useSelector } from 'react-redux';
import { fetchHomeProducts } from "../../redux/slices/product"
import { useNavigation } from '@react-navigation/native';

const dummyImage =  require('../../assets/images/productcard.jpg'); // replace with your actual image

const ProductsScreen = () => {
  const homeProductData = useSelector((state) => state?.product?.homeProducts || [])
  const [productList, setProductList] = useState([])
  const navigation = useNavigation()
  const dispatch = useDispatch();

  useEffect(() => {
    // Fetch home page products (separate from main product listing)
    dispatch(fetchHomeProducts({
      page: 1,
      perPage: 10
    }))
  }, [dispatch])

  useEffect(() => {
    if (homeProductData && homeProductData.length > 0) {
      setProductList(homeProductData)
    }
  }, [homeProductData])
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text fontFamily="semiBold" fontSize="md"  style={styles.heading}>Products</Text>

        <TouchableOpacity onPress={()=>navigation.navigate('product')} >
        <Text fontFamily="medium" fontSize="sm" style={styles.viewAll}>View All</Text>
        </TouchableOpacity>
      </View>

      <View style={{marginTop:4,marginLeft:13}}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {productList &&  productList?.length>0 && productList?.slice(0, 5)?.map((item, index) => (
            <ProductCard key={index} item={item} />
          ))}
        </ScrollView>
      </View>

      <View style={{marginTop:7,marginLeft:13}}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {productList &&  productList.length>0 && productList?.slice(5, 10)?.map((item, index) => (
            <ProductCard key={index} item={item} />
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
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal:13
  },
  heading: {
    color: '#0BBCB5',
    lineHeight:18
  },
  viewAll: {
    color: '#999',
  },
});

export default ProductsScreen;
