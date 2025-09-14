import React from 'react'
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Text } from '../../components/Theme';
import { useNavigation } from '@react-navigation/native';
import ReturnItem from '../../components/ReturnItem';
import HeaderSection from '../../components/header/HederSection';
import CustomBottomTabBar from '../../components/customBottomTabBar/CustomBottomTabBar';

const data = [
  {
    id: '1',
    image: require('../../assets/images/rent.jpg'),
    deliveryDate: '06 May',
    returnTill: '09 May 2025',
    productName: 'Max Fashion Girls Smocked Ruffled..',
    productType: 'Rental',
    rating: 4,
  },
  {
    id: '2',
    image: require('../../assets/images/rent.jpg'),
    deliveryDate: '06 May',
    returnTill: '09 May 2025',
    productName: 'Max Fashion Girls Smocked Ruffled..',
    productType: 'Rental',
    rating: 4,
  },
  {
    id: '3',
    image: require('../../assets/images/rent.jpg'),
    deliveryDate: '06 May',
    returnTill: '09 May 2025',
    productName: 'Max Fashion Girls Smocked Ruffled..',
    productType: 'Rental',
    rating: 4,
  },
  {
    id: '4',
    image: require('../../assets/images/rent.jpg'),
    deliveryDate: '06 May',
    returnTill: '09 May 2025',
    productName: 'Max Fashion Girls Smocked Ruffled..',
    productType: 'Rental',
    rating: 4,
  },
];

const ReturnScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <HeaderSection title="Return" onBack={() => navigation.goBack()} />
      <Text fontFamily="medium" fontSize="xxs" style={styles.subtitle}>
        Horem ipsum dolor sit amet, consectetur adipiscing elit.
      </Text>
      <FlatList
        data={data}
        keyExtractor={item => item.id}
        contentContainerStyle={{ marginHorizontal: 5 ,marginTop:10}}
        renderItem={({ item }) => (
          <ReturnItem
            item={item}
            onPress={() => navigation.navigate('ReturnOrder')}
          />
        )}
      />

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
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingBottom: 8,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    height: 86,
    paddingTop: 26,
    elevation: 5,
  },
  headerTitle: { marginLeft: 8, },
  subtitle: {
    color: '#000000',
    textAlign: 'center',
    marginBottom: -12,
    marginTop: 5,

  },
});

export default ReturnScreen;