import React, { useEffect, useState } from 'react'
import { View, TouchableOpacity, StyleSheet, ScrollView, Dimensions } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Text } from '../../components/Theme';
import { useNavigation } from '@react-navigation/native';
import HeaderSection from '../../components/header/HederSection';
import LocationIcon from '../../assets/icons/location5.svg';
import { addressApi } from '../../mocks/address';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedAddress } from '../../redux/slices/address';

const { width } = Dimensions.get('window');
const responsiveSize = (size) => (width / 375) * size;

// Real API call
const fetchAddresses = async () => {
  try {
    const response = await addressApi.getAddress(1,10);
    if (response.success && response.data && response.data[0]?.locations) {
      return response.data[0].locations;
    }
    return [];
  } catch (error) {
    //console.error('Failed to fetch addresses:', error);
    return [];
  }
};

const DropDownContent = () => {
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const selectedAddress = useSelector((state) => state.address.selectedAddress);
    const [addresses, setAddresses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    // TODO: Replace with real token from auth flow

    const handleAddressSelect = (selectedAddress) => {
        try {
            dispatch(setSelectedAddress(selectedAddress));
            navigation.goBack();
        } catch (error) {
            console.error('🎯 [DropDown] Error selecting address:', error);
        }
    };

    const isAddressSelected = (address) => {
        if (!selectedAddress) return false;
        return selectedAddress.street === address.street && 
               selectedAddress.city === address.city && 
               selectedAddress.zipcode === address.zipcode;
    };


    useEffect(() => {
        const getAddresses = async () => {
            setLoading(true);
            setError(null);
            try {
                const fetchedAddresses = await fetchAddresses();
                setAddresses(fetchedAddresses);
            } catch (err) {
                setError('Failed to load addresses');
            } finally {
                setLoading(false);
            }
        };
        getAddresses();
    }, []);

    return (
        <View style={styles.mainContainer}>
            <HeaderSection title='Select Delivery Address' onBack={() => navigation.goBack()} />
            <View style={styles.container}>
                {/* Current Location */}
                <TouchableOpacity 
                  style={[styles.currentLocationContainer, selectedAddress?.addressType === 'Current' && styles.selectedCurrentLocation]}
                  onPress={() => handleAddressSelect({
                    street: 'Current Location',
                    city: 'GPS',
                    state: 'Auto-detected',
                    zipcode: '000000',
                    contactPerson: 'Current Location',
                    addressType: 'Current'
                  })}
                >
                    <LocationIcon size={responsiveSize(16)} color="#FF3B30" style={{ marginBottom: responsiveSize(3) }} />
                    <Text fontSize='sm' fontFamily='semiBold' style={styles.currentLocationText}>Current location</Text>
                    {selectedAddress?.addressType === 'Current' && (
                      <Ionicons name="checkmark-circle" size={responsiveSize(20)} color="#FF3B30" style={{ marginLeft: 'auto' }} />
                    )}
                </TouchableOpacity>
                {/* Saved Address */}
                <Text fontFamily='semiBold' fontSize='md' style={styles.savedAddressTitle}>SAVED ADDRESS</Text>
                {loading ? (
                  <Text>Loading...</Text>
                ) : error ? (
                  <Text style={{ color: 'red' }}>{error}</Text>
                ) : (
                  <ScrollView contentContainerStyle={styles.scrollViewContent}>
                    {addresses.map((item, idx) => (
                      <TouchableOpacity
                        key={idx}
                        style={[styles.addressCard, isAddressSelected(item) && styles.selectedAddressCard]}
                        onPress={() => handleAddressSelect(item)}
                      >
                        <View style={styles.addressHeader}>
                          <Text fontFamily='semiBold' fontSize='lg' style={styles.name} numberOfLines={1}>{item.contactPerson}</Text>
                          <View style={styles.labelContainer}>
                            <Text fontFamily='medium' fontSize='xs' style={styles.labelText}>{item.addressType}</Text>
                          </View>
                          {isAddressSelected(item) && (
                            <Ionicons name="checkmark-circle" size={responsiveSize(20)} color="#FF3B30" />
                          )}
                        </View>
                        <Text fontFamily='regular' fontSize='xs' style={styles.address}>
                          {`${item?.street ?  `${item.street},` : ""}${item.city},\n${item.state} - ${item.zipcode}${item.country}`}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                )}
            </View>
        </View>
    )
};

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: '#ECECEC',
    },
    container: {
        flex: 1,
        backgroundColor: '#fff',
        marginTop: responsiveSize(5),
        borderTopLeftRadius: responsiveSize(6),
        borderTopRightRadius: responsiveSize(6),
        marginHorizontal: responsiveSize(11),
        paddingHorizontal: responsiveSize(11)
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        height: responsiveSize(48),
        paddingTop: responsiveSize(24),
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        padding: responsiveSize(8),
        elevation: 5,
        width: '100%',
        paddingHorizontal: responsiveSize(15),
        backgroundColor: '#fff',
    },
    headerTitle: {
        marginLeft: responsiveSize(11.25)
    },
    currentLocationContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: responsiveSize(8),
        paddingVertical: responsiveSize(8),
        borderBottomWidth: 1,
        borderBottomColor: '#EEEEEE',
        paddingBottom: responsiveSize(4),

    },
    currentLocationText: {
        color: '#FF1E1E',

    },
    savedAddressTitle: {

        color: '#000000',


    },
    scrollViewContent: {
        paddingBottom: responsiveSize(20),
        alignItems: 'center',

    },
    addressCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: responsiveSize(6),
        paddingHorizontal: responsiveSize(12),
        paddingVertical: responsiveSize(5),
        marginBottom: responsiveSize(5),
        marginTop: responsiveSize(4),
        // flex:1,
        width: '98%',
        boxShadow: '4px 4px 4px 0px #00000008 , -11px -12px 7px -19px #00000014, -10px -7px 7px -10px #00000014',


    },
    selectedAddressCard: {
        borderWidth: 2,
        borderColor: '#FF3B30',
    },
    addressHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
    },
    name: {
        color: '#1B1B1C',
        flex: 1,
        lineHeight: 19,

    },
    labelContainer: {
        backgroundColor: '#F2F5F5',
        borderRadius: responsiveSize(28),
        paddingHorizontal: responsiveSize(11),
        paddingVertical: responsiveSize(1),
        alignSelf: 'flex-start',

    },
    labelText: {
        color: '#000000',
    },
    address: {
        color: '#000000',
        lineHeight: responsiveSize(18),
    },
    selectedCurrentLocation: {
      borderWidth: 2,
      borderColor: '#FF3B30',
    },
});

export default DropDownContent