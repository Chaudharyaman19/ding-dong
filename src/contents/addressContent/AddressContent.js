import React, { useEffect, useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView, Image, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Text } from '../../components/Theme';
import HeaderSection from '../../components/header/HederSection';
import { useDispatch, useSelector } from 'react-redux';
import { getDefaultAddress, getAddressList } from '../../redux/slices/address';
import LoaderDesign from '../../components/loader/LoaderDesign';
import { addressApi } from '../../mocks/address';
import Toast from 'react-native-toast-message';

const { width } = Dimensions.get('window');
const responsiveSize = (size) => (width / 375) * size;

const defaultAddress2 = {
  name: 'Priya Bora',
  address: 'prince hostel, veltech university\navadi, chennai, prince hostel\ntiruvallur ,chennai - 600062\ntamil nadu',
  mobile: '+91 4524545524852',
  tag: 'Office',
};

const otherAddresses = [
  {
    name: 'Priya Bora',
    address: 'prince hostel, veltech university\navadi, chennai, prince hostel\ntiruvallur ,chennai - 600062\ntamil nadu',
    tag: 'Home',
  },
  {
    name: 'Priya Bora',
    address: 'prince hostel, veltech university\navadi, chennai, prince hostel\ntiruvallur ,chennai - 600062\ntamil nadu',
    tag: 'Home',
  },
  {
    name: 'Priya Bora',
    address: 'prince hostel, veltech university\navadi, chennai, prince hostel\ntiruvallur ,chennai - 600062\ntamil nadu',
    tag: 'Home',
  },
];

const AddressContent = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { address, defaultAddress } = useSelector((state) => state.address);
  const [expandedCard, setExpandedCard] = useState(null);
  const [loading, setLoading] = useState(false);
  console.log(address,'address');
  console.log(defaultAddress,'defaultAddress');
  useEffect(() => {
    try {
      setLoading(true);
      dispatch(getAddressList(1,10));
      dispatch(getDefaultAddress());
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }finally{
      setLoading(false);
    }
  }, [dispatch]);
  const handleRemoveAddress = async (index) => {
    // console.log('clicked')
    try {
      setLoading(true);
      const data = {
        index:index
      }
      const result = await addressApi.deleteAddress(data);
      // console.log(result,'result');
      if(result){
        Toast.show({ 
          type: 'success', 
          text1: 'Success', 
          text2: result.msg || 'Address removed successfully',
          text2NumberOfLines: 5,
          text2Style: { 
            fontSize: 12,
            lineHeight: 16,
            flexShrink: 1
          }
        });
        dispatch(getAddressList());
        dispatch(getDefaultAddress());
      } else {
        Toast.show({ 
          type: 'error', 
          text1: 'Error', 
          text2: 'Failed to remove address',
          text2NumberOfLines: 5,
          text2Style: { 
            fontSize: 12,
            lineHeight: 16,
            flexShrink: 1
          }
        });
      }
      
    } catch (error) {
      console.log(error,'error');
      Toast.show({ 
        type: 'error', 
        text1: 'Error', 
        text2: error.message || 'Something went wrong while removing address',
        text2NumberOfLines: 5,
        text2Style: { 
          fontSize: 12,
          lineHeight: 16,
          flexShrink: 1
        }
      });
    }finally{
      setLoading(false);
    }
  }


  const handleEditAddress=(data,idx)=>{
    // console.log(data)
    let obj ={
      data:data,
      index:idx
    }
    navigation.navigate('UpdateAddress', { defaultAddress: obj });
  }

  // console.log(address,'address');
  // console.log(defaultAddress,'defaultAddress');

  const handleCardPress = (index) => {
    if (expandedCard === index) {
      setExpandedCard(null); // Close if already expanded
    } else {
      setExpandedCard(index); // Expand the clicked card
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#F3F3F3' }}>
      <HeaderSection
        title="My Address"
        onBack={() => navigation.goBack()}
        showCart={false}
        onCartPress={() => navigation.navigate('Cart')}
      />
      <ScrollView style={styles.container} contentContainerStyle={{ flex:1 }}>

        <View style={styles.cardContainer}>
        <TouchableOpacity style={styles.saveBtn} onPress={() => navigation.navigate('newAddress')}>
            <Icon name="add" size={responsiveSize(22)} color="#fff"  />
          <Text fontFamily='medium' fontSize='sm' style={styles.addBtnText}> Add New Address</Text>
          </TouchableOpacity>

          <Text fontFamily='semiBold' fontSize='md' style={styles.sectionTitle}>DEFAULT ADDRESS</Text>
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text fontFamily='semiBold' fontSize='lg' style={styles.namePrimary}>{defaultAddress[0]?.contactPerson}</Text>
              <View style={styles.tag}><Text fontFamily='medium' fontSize='xs' style={styles.tagText}>{defaultAddress[0]?.addressType}</Text></View>
            </View>
            <Text fontFamily='regular' fontSize='sm' style={styles.address}>{defaultAddress[0]?.street}, {defaultAddress[0]?.city}, {defaultAddress[0]?.state} - {defaultAddress[0]?.zipcode}, {defaultAddress[0]?.country}</Text>
            <Text fontFamily='regular' fontSize='sm' style={styles.mobile}>Mobile: {defaultAddress2.mobile}</Text>
            <View style={styles.actionRow}>
              <TouchableOpacity onPress={()=>handleEditAddress(defaultAddress[0],0)} style={styles.editBtn}><Text fontFamily='medium' fontSize='xs' style={styles.editBtnText}>Edit</Text></TouchableOpacity>
              <TouchableOpacity onPress={()=>handleRemoveAddress(0)} style={styles.removeBtn}><Text fontFamily='medium' fontSize='xs' style={styles.removeBtnText}>Remove</Text></TouchableOpacity>
            </View>
          </View>

          <Text fontFamily='semiBold' fontSize='md' style={styles.sectionTitle}>OTHER ADDRESS</Text>
          {address[0]?.locations?.map((item, idx) => (
            <TouchableOpacity 
              style={styles.card} 
              key={idx}
              onPress={() => handleCardPress(idx)}
              activeOpacity={0.7}
            >
              <View style={styles.cardHeader}>
                <Text fontFamily='semiBold' fontSize='lg' style={styles.name}>{item.contactPerson}</Text>
                <View style={styles.tag}><Text fontFamily='medium' fontSize='xs' style={styles.tagText}>{item.addressType}</Text></View>
              </View>
              <Text fontFamily='regular' fontSize='xs' style={styles.address}>
                {item.street}, {item.city}, {item.state} - {item.zipcode}, {item.country}
              </Text>
              {expandedCard === idx && (
                <View style={styles.actionRow}>
                  <TouchableOpacity onPress={()=>handleEditAddress(item,idx)} style={styles.editBtn}><Text fontFamily='medium' fontSize='xs' style={styles.editBtnText}>Edit</Text></TouchableOpacity>
                  <TouchableOpacity onPress={() => handleRemoveAddress(idx)} style={styles.removeBtn}><Text fontFamily='medium' fontSize='xs' style={styles.removeBtnText}>Remove</Text></TouchableOpacity>
                </View>
              )}
            </TouchableOpacity>
          ))}

        </View>
      </ScrollView>

      {loading && <LoaderDesign/>}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    height: responsiveSize(56),
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: responsiveSize(16),
    borderBottomWidth: 2,
    borderBottomColor: '#eee',
    backgroundColor: '#fff',
    marginTop: responsiveSize(35),
    gap: responsiveSize(5)
  },
  backArrow: {
    color: '#222',
  },
  headerTitle: {
    color: '#000',
  },
  itemCount: {
    color: '#888',
  },
  cartIcon: {
    color: '#222',
  },
  container: {
    flex: 1,
  },
  saveBtn: {
    backgroundColor: '#0BBCB5',
    borderRadius: responsiveSize(8),
    
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: responsiveSize(2),
    height: responsiveSize(44),
  },
  addBtnText: {
    color: '#fff',
    lineHeight: responsiveSize(16),
  },
  sectionTitle: {
    color: '#000000',
    marginTop: responsiveSize(22),
    lineHeight: responsiveSize(16),

  },
  card: {
    backgroundColor: '#fff',
    borderRadius: responsiveSize(10),
    padding: responsiveSize(8),
    marginBottom: responsiveSize(2),
    boxShadow: '4px 4px 4px 0px #00000008',
    marginTop:5

  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    lineHeight: responsiveSize(18),
    // marginBottom: responsiveSize(4),
  },
  namePrimary: {
    color: '#006658',
    flex: 1,
  },
  name: {
    color: '#000000',
    flex: 1,
    lineHeight: responsiveSize(18),
  },
  tag: {
    backgroundColor: '#F3F5F7',
    borderRadius: responsiveSize(12),
    paddingHorizontal: responsiveSize(12),
    paddingVertical: responsiveSize(2),
    marginLeft: responsiveSize(8),
  },
  tagText: {
    color: '#000000',
  },
  address: {
    color: '#222',
    marginBottom: responsiveSize(4),
    marginTop: responsiveSize(2),
  },
  mobile: {
    color: '#222',
    marginBottom: responsiveSize(8),
  },
  actionRow: {
    flexDirection: 'row',
    gap: responsiveSize(10),
    marginTop: responsiveSize(4),
    justifyContent: 'flex-end',
  },
  editBtn: {
    backgroundColor: '#0BBCB5',
    borderRadius: responsiveSize(6),
    height: responsiveSize(31),
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: responsiveSize(76)
  },
  editBtnText: {
    color: '#fff',
  },
  removeBtn: {
    backgroundColor: '#F3F5F7',
    borderRadius: responsiveSize(6),
    height: responsiveSize(31),
    justifyContent: 'center',
    alignItems: 'center',
    width: responsiveSize(76)
  },
  removeBtnText: {
    color: '#222',
  },
  cardContainer: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: responsiveSize(11),
    marginTop: responsiveSize(5),
    padding: responsiveSize(16),
    borderRadius: responsiveSize(6),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: responsiveSize(4),
    elevation: 1,
    flex:1
  }
});

export default AddressContent;
