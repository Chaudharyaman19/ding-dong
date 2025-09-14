import React from 'react';
import { View, Image, StyleSheet, FlatList, Dimensions, Platform, TouchableOpacity } from 'react-native';
import { Text as TextTheme } from '../../components/Theme';
import Icon from 'react-native-vector-icons/MaterialIcons';
import ArrowRight from '../../assets/icons/arrowright.svg';
import Kidimage from '../../assets/images/kid5.svg'
import Kidimage2 from '../../assets/images/kid6.svg'
import Kidimage3 from '../../assets/images/kid7.svg'
import Kidimage4 from '../../assets/images/kid8.svg'
import Kidimage5 from '../../assets/images/kid9.svg'
import Kidimage6 from '../../assets/images/kid10.svg'
import BirdsImage from '../../assets/images/birdsimage.svg'
import { useDispatch } from 'react-redux';
import { fetchProductsWithFilters } from '../../redux/slices/product';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');
const responsiveSize = (size) => (width / 375) * size;

const data = [
  { id: '1', image: Kidimage, label: '2-4 Years' },
  { id: '2', image: Kidimage2, label: '4-6 Years' },
  { id: '3', image: Kidimage3, label: '6-8 Years' },
  { id: '4', image: Kidimage4, label: '8-10 Years' },
  { id: '5', image: Kidimage5, label: '10-12 Years' },
  { id: '6', image: Kidimage6, label: '12+ Years' },
];

const numColumns = 3;
const itemMargin = responsiveSize(13);
const itemWidth = (width - itemMargin * (numColumns + 1)) / numColumns;

const KidsFashion = () => {
  const dispatch = useDispatch()
  const navigation = useNavigation()
  const handleclick = (text) => {

    let data = {
      page:1,
      perPage:10,
      tags: [`${text}`]
    }
    dispatch(fetchProductsWithFilters(data))
    // console.log(data)
    navigation.navigate('product')
  }

  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => handleclick(item.label)}>
      <View style={styles.card}>
        <View style={styles.image}>
          <item.image width={itemWidth} height={responsiveSize(97)} />
        </View>

        <View style={styles.labelContainer}>
          <TextTheme fontFamily="medium" fontSize="smm" style={styles.label}>
            {item.label}
          </TextTheme>
          <ArrowRight width={responsiveSize(8)} height={responsiveSize(8)} color="black" />
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <BirdsImage
        width="100%"
        height={responsiveSize(325)}
        style={styles.backgroundImage}
        preserveAspectRatio="xMidYMid slice"
      />
      <View style={styles.contentContainer}>
        <TextTheme fontFamily="semiBold" fontSize="md" style={styles.title}>Baby And Kids Fashion</TextTheme>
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
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    borderRadius: responsiveSize(10),
    overflow: 'hidden',
    height: responsiveSize(325),
  },
  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  contentContainer: {
    position: 'relative',
    zIndex: 1,
    backgroundColor: 'transparent',
  },
  title: {
    color: '#0BBCB5',
    marginLeft: responsiveSize(13),
    marginTop: responsiveSize(5)
  },
  grid: {
    paddingBottom: responsiveSize(10),
  },
  row: {
    justifyContent: 'space-between',
    width: '92%',
    alignSelf: 'center',
    marginTop: responsiveSize(10)
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: responsiveSize(1),
    width: itemWidth,
    alignItems: 'center',
    marginBottom: itemMargin,
    paddingBottom: responsiveSize(8),
    position: 'relative',
    height: responsiveSize(125),
    boxShadow: '0px 1.34px 5.35px 0px #6E6E6E40'
  },
  image: {
    width: '100%',
    height: responsiveSize(100),
    borderBottomLeftRadius: responsiveSize(10),
    borderBottomRightRadius: responsiveSize(10),
    marginBottom: responsiveSize(8),
    resizeMode: 'cover',
    position: 'absolute',
    top: responsiveSize(-10)
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    bottom: responsiveSize(5),
    left: responsiveSize(10),
    right: responsiveSize(10),
    gap: responsiveSize(3)
  },
  label: {
    color: '#222',
    textAlign: 'center',

  },
  arrow: {
    color: '#888',
  },
});

export default KidsFashion;
