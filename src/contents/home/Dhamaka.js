import React from 'react';
import { View, Image, StyleSheet, FlatList, Dimensions, Platform, TouchableOpacity } from 'react-native';
import { Text as TextTheme } from '../../components/Theme';
import { useNavigation } from '@react-navigation/native';
import { fetchProductsWithFilters } from '../../redux/slices/product';
import { useDispatch } from 'react-redux';

const { width } = Dimensions.get('window');
const responsiveSize = (size) => (width / 375) * size;

const data = [
  { id: '1', image: require('../../assets/images/rent.jpg'), label: 'Under 200' },
  { id: '2', image: require('../../assets/images/rent3.png'), label: 'Under 500' },
  { id: '3', image: require('../../assets/images/rent3.png'), label: 'Under 600' },
  { id: '4', image: require('../../assets/images/rent.jpg'), label: 'Under 800' },
];

const numColumns = 2;
const itemMargin = responsiveSize(12);

const Dhamaka = () => {
  const dispatch = useDispatch()
  const navigation = useNavigation()


  const handleclick = (text) => {
    let data = {
      page: 1,
      perPage: 10,
      minPrice: 0,
      maxPrice: parseInt(text.slice(-3)),
    }
    dispatch(fetchProductsWithFilters(data))
    console.log(data)
    navigation.navigate('product')
  }



  const renderItem = ({ item }) => (

    <TouchableOpacity onPress={()=>handleclick(item.label)} style={styles.card}>
      <View style={styles.card2}>
        <Image source={item.image} style={styles.image} />
        <View style={styles.labelRow}>
          <TextTheme fontFamily='semiBold' fontSize='md' style={styles.label}>
            {item.label}
            <TextTheme fontFamily="semiBold" fontSize="md" style={styles.heart}>💗</TextTheme>
          </TextTheme>
        </View>
      </View>
    </TouchableOpacity>

  );

  return (
    <View style={styles.container}>
      <TextTheme fontFamily="semiBold" fontSize="md" style={styles.title}>
        Prices ka dhamaka <TextTheme fontFamily="semiBold" fontSize="md" style={styles.emoji}>🤯</TextTheme>
      </TextTheme>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        numColumns={numColumns}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.grid}
        scrollEnabled={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 0,
    borderRadius: responsiveSize(10),
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: responsiveSize(13)
  },
  title: {
    color: '#0BBCB5',
    marginBottom: responsiveSize(9),
    marginLeft: responsiveSize(0),
    lineHeight: responsiveSize(18),
    marginTop: responsiveSize(8)
  },
  emoji: {
    fontSize: responsiveSize(16),
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: itemMargin,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: responsiveSize(16),
    width: '48%',
    alignItems: 'center',
    // padding: responsiveSize(5),
    borderWidth: 1,
    borderColor: '#EEEEEE',
    // boxShadow: '0px 5px 10px 0px #0000001A'
  },
  card2: {
    backgroundColor: '#fff',
    borderRadius: responsiveSize(16),
    width: '100%',
    alignItems: 'center',
    padding: responsiveSize(5),
    borderWidth: 1,
    borderColor: '#EEEEEE',
    boxShadow: '0px 5px 10px 0px #0000001A'
  },
  image: {
    width: '100%',
    height: responsiveSize(155),
    borderRadius: responsiveSize(12),
    resizeMode: 'cover',
    boxShadow: '0px 4px 4px 0px #0000001A',
    marginBottom: responsiveSize(5)
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    // borderWidth:1,
  },
  label: {
    color: '#000',
    textAlign: 'left',
    lineHeight: responsiveSize(18),
  },
  heart: {
    color: '#E85CB3',
    fontSize: responsiveSize(16),
    fontWeight: 'bold',
    marginLeft: responsiveSize(2),
  },
  heartIcon: {
    fontSize: responsiveSize(18),
    marginLeft: responsiveSize(8),
    color: '#E85CB3',
  },
});

export default Dhamaka;
