import React, { useEffect, useState } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, ScrollView, Image, CheckBox, Platform, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Text } from '../../components/Theme';
import { FONTS, FONT_SIZES } from '../../constants/theme';
import { useRoute } from '@react-navigation/native';
import HeaderSection from '../../components/header/HederSection';
import FloatingLabelInput from '../../components/textinput/FloatingLabelInput';
import LocationIcon from '../../assets/icons/location3.svg'
import { addressApi } from '../../mocks/address';
import { useDispatch } from 'react-redux';
import { getAddressList, getDefaultAddress } from '../../redux/slices/address';

const { width } = Dimensions.get('window');
const responsiveSize = (size) => (width / 375) * size;

const states = [
  'Select State',
  'Uttar Pradesh',
  'Delhi',
  'Maharashtra',
  'Tamil Nadu',
  'Karnataka',
  'West Bengal',
  'Gujarat',
  'Punjab',
  'Rajasthan',
  'Haryana',
  'Kerala',
  'Madhya Pradesh',
  'Bihar',
  'Assam',
  'Goa',
  'Jharkhand',
  'Chhattisgarh',
  'Odisha',
  'Telangana',
  'Andhra Pradesh',
  'Jammu & Kashmir',
  'Uttarakhand',
  'Himachal Pradesh',
  'Tripura',
  'Manipur',
  'Meghalaya',
  'Nagaland',
  'Mizoram',
  'Sikkim',
  'Arunachal Pradesh',
];

const UpdateAddressContent = () => {
  const navigation = useNavigation();
  const route = useRoute()
  const params = route.params.defaultAddress;
  const [defaultaddressData, useSetdefaultaddress] = useState(null)
  const [selectedState, setSelectedState] = useState(states[0]);
  const [defaultAddress, setDefaultAddress] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [fullName, setFullName] = useState(defaultAddress?.contactPerson);
  const [phone, setPhone] = useState('+91 9876543210');
  const [email, setEmail] = useState('priya@gmail.com');
  const [area, setArea] = useState('Kolkata');
  const [street, setStreet] = useState('123, Main Street');
  const [landmark, setLandmark] = useState('Near the park');
  const [pincode, setPincode] = useState('700001');
  const [city, setCity] = useState('Kolkata');
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const handleAddAddress = async () => {
    try {
      const data = {
        contactPerson: fullName,
        addressType: 'Office',
        city: city,
        street: street,
        state: selectedState,
        zipcode: pincode,
        country: selectedState,
      }
      // console.log(data,'data to be sent');
  
      const result = await addressApi.addAddress(data);
      if(result){
        dispatch(getAddressList())
        // console.log(res,'res of get address')
        navigation.goBack();
      }
    } catch (error) {
      console.log(error,'error');
    } 
  }

  useEffect(() => {
    if (params) {
      useSetdefaultaddress(params);
      setFullName(params?.data?.contactPerson || '');
      setCity(params?.data?.city || '');
      setStreet(params?.data?.street || '');
      setArea(params?.data?.area || '');
      setLandmark(params?.data?.landmark || '');
      setPincode(params?.data?.zipcode || '');
      setSelectedState(params?.data?.state || states[0]);
      setDefaultAddress(params?.data?.isDefault || false);
    }
  }, [params]);
  // console.log(defaultaddressData,"defaultaddressData i am getting")

  const handleUpdateAddress = async () => {
    // console.log('called')
    try {
      setLoading(true);

      if(defaultAddress){
        let obj = {
          "index": defaultaddressData?.index
        }
        const result = await addressApi.setDefaultAddress(obj)
        // console.log(result,"result of setDefaultAddress ")
      }
      const data = {
        contactPerson: fullName,
        addressType: 'Office',
        city: city,
        street: street,
        state: selectedState,
        zipcode: pincode,
        country: selectedState,
        index:defaultaddressData?.index
      }
      // console.log(data,'data');
  
      const result = await addressApi.updateAddress(data);
      if(result){
        navigation.goBack();
        dispatch(getAddressList());
        dispatch(getDefaultAddress());
      }
    } catch (error) {
      console.log(error,'error');
      
    }
    finally{
      setLoading(false);
    }
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#F3F3F3' }}>
   <HeaderSection
   title="Update Address"
   onBack={() => navigation.goBack()}
   showCart={false}
   onCartPress={() => navigation.navigate('Cart')}
   // cartCount={3}
   />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.formBox}>
          {/* Full Name */}

          <View style={{backgroundColor:'#F9F9F9',paddingTop:responsiveSize(15),paddingHorizontal:responsiveSize(11),borderRadius:responsiveSize(8),marginBottom:responsiveSize(10)}}>
          <FloatingLabelInput
            label="Full Name"
            value={fullName}
            onChangeText={setFullName}
            placeholder="Full Name"
          />
          {/* Phone Number */}
          {/* <FloatingLabelInput
            label="Phone Number"
            value={phone}
            onChangeText={setPhone}
            placeholder="Phone Number"
            keyboardType="phone-pad"
          /> */}
          {/* Email */}
          {/* <FloatingLabelInput
            label="E-Mail"
            value={email}
            onChangeText={setEmail}
            placeholder="E-Mail"
          /> */}
          {/* Use my location */}
          <TouchableOpacity style={styles.locationBtn}>
            <LocationIcon/>
            <Text fontFamily='medium' fontSize='sm' style={styles.locationBtnText}>Use my location</Text>
          </TouchableOpacity>
          {/* Area */}
          <FloatingLabelInput
            label="Area"
            value={area}
            onChangeText={setArea}
            placeholder="Area"
          />
          {/* Street */}
          <FloatingLabelInput
            label="Street"
            value={street}
            onChangeText={setStreet}
            placeholder="Street"
          />
          {/* Landmark */}
          <FloatingLabelInput
            label="Landmark"
            value={landmark}
            onChangeText={setLandmark}
            placeholder="Landmark"
          />
          {/* Pincode & City */}
          <View style={{ flexDirection: 'row', gap: responsiveSize(10) }}>
            <View style={{flex:1}}>
            <FloatingLabelInput
              label="Pincode"
              value={pincode}
              onChangeText={setPincode}
              placeholder="Pincode"
              keyboardType="numeric"
            />
            </View>
            <View style={{flex:1}}>
            <FloatingLabelInput
              label="City"
              value={city}
              onChangeText={setCity}
              placeholder="City"
            />
            </View>
          </View>

          </View>
          {/* State Dropdown */}

          <View style={{backgroundColor:'#F9F9F9',padding:responsiveSize(11),borderRadius:responsiveSize(8)}}>
          <View style={styles.dropdownWrapper}>
            <TouchableOpacity style={styles.dropdown} onPress={() => setShowDropdown(!showDropdown)}>
              <Text fontFamily='medium' fontSize='xs' style={[styles.dropdownText, selectedState === states[0] && { color: '#939393' }]}>{selectedState}</Text>
              <Icon name="chevron-down-outline" size={responsiveSize(20)} color="#939393" />
            </TouchableOpacity>
            {showDropdown && (
              <View style={styles.dropdownList}>
                <ScrollView style={{ maxHeight: responsiveSize(180) }}>
                  {states.map((state, idx) => (
                    <TouchableOpacity key={idx} style={styles.dropdownItem} onPress={() => { setSelectedState(state); setShowDropdown(false); }}>
                      <Text fontFamily='medium' fontSize='xs' style={styles.dropdownText}>{state}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            )}
          </View>
          </View>
          {/* Default Address Checkbox */}
          <View style={styles.checkboxRow}>
            <TouchableOpacity onPress={() => setDefaultAddress(!defaultAddress)} style={styles.checkboxBox}>
              {defaultAddress && <View style={styles.checkboxTick} />}
            </TouchableOpacity>
            <Text fontFamily='medium' fontSize='xsm' style={styles.checkboxLabel}>Make this my Default Address</Text>
          </View>

          <TouchableOpacity onPress={handleUpdateAddress} style={styles.saveBtn}>
            {/* <Icon name="add" size={responsiveSize(22)} color="#fff"  /> */}
          <Text fontFamily='medium' fontSize='sm' style={styles.addBtnText}> Update Address</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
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
    marginBottom: responsiveSize(8),
  },
  headerTitle: {
    color: '#222',
    marginLeft: responsiveSize(5),
  },
  scrollContent: {
    paddingBottom: responsiveSize(30),
  },
  formBox: {
    backgroundColor: '#fff',
    borderRadius: responsiveSize(12),
    padding: responsiveSize(11),
    marginHorizontal: responsiveSize(11),
    marginTop: responsiveSize(7),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: responsiveSize(4),
    elevation: 1,
  },
  inputGroup: {
    marginBottom: responsiveSize(12),
  },
  label: {
    color: '#888',
    marginBottom: responsiveSize(2),
    marginLeft: responsiveSize(6),
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: responsiveSize(8),
    borderWidth: 1.2,
    borderColor: '#939393',
    paddingHorizontal: responsiveSize(14),
    paddingVertical: Platform.OS === 'ios' ? responsiveSize(12) : responsiveSize(8),
    color: '#000000',
    height: responsiveSize(50),
    fontFamily: 'Medium',
    fontSize: responsiveSize(12),
  },
  locationBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    borderWidth: 1.5,
    borderColor: '#0BBCB5',
    borderRadius: responsiveSize(24),
    paddingHorizontal: responsiveSize(24),
    marginTop: responsiveSize(2),
    backgroundColor: '#fff',
    marginBottom: responsiveSize(20),
    height: responsiveSize(41),
    boxShadow:'0px 3px 6px 0px rgba(0,0,0,0.08)'
  },
  locationIcon: {
    width: responsiveSize(18),
    height: responsiveSize(18),
    marginRight: responsiveSize(8),
  },
  locationBtnText: {
    color: '#0BBCB5',
    lineHeight:16
  },
  dropdownWrapper: {
  },
  dropdown: {
    backgroundColor: '#fff',
    borderRadius: responsiveSize(8),
    borderBottomWidth: 0.9,
    borderColor: '#939393',
    paddingHorizontal: responsiveSize(14),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: responsiveSize(50),
  },
  dropdownText: {
   lineHeight:16
  },
  dropdownArrow: {
    color: '#888',
    marginLeft: responsiveSize(8),
  },
  dropdownList: {
    backgroundColor: '#fff',
    borderRadius: responsiveSize(8),
    borderWidth: 1.2,
    borderColor: '#939393',
    marginTop: responsiveSize(2),
    position: 'absolute',
    width: '100%',
    zIndex: 10,
    left: 0,
    top: responsiveSize(50),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: responsiveSize(4),
    elevation: 2,
  },
  dropdownItem: {
    paddingVertical: responsiveSize(12),
    paddingHorizontal: responsiveSize(14),
  },
  addBtnText: {
    color: '#fff',
    lineHeight:16,
   
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: responsiveSize(8),
    marginBottom: responsiveSize(8),
  },
  checkboxBox: {
    width: responsiveSize(16),
    height: responsiveSize(16),
    borderWidth: 1.5,
    borderColor: '#bbb',
    borderRadius: responsiveSize(3),
    marginRight: responsiveSize(10),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  checkboxTick: {
    width: responsiveSize(12),
    height: responsiveSize(12),
    backgroundColor: '#0BBCB5',
    borderRadius: responsiveSize(2),
  },
  checkboxLabel: {
    color: '#888',
  },
  saveBtn: {
    backgroundColor: '#0BBCB5',
    borderRadius: responsiveSize(8),
    marginTop: responsiveSize(12),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: responsiveSize(2),
    height: responsiveSize(44),
  },
  saveIcon: {
    marginRight: responsiveSize(4),
  },
  saveBtnText: {
    color: '#fff',
  },
});

export default UpdateAddressContent;
