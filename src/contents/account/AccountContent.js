import React, {useEffect, useState} from 'react';
import {
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  Platform,
  ScrollView,
  Dimensions,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {Text} from '../../components/Theme';
import HeaderSection from '../../components/header/HederSection';
import FloatingLabelInput from '../../components/textinput/FloatingLabelInput';
import CustomBottomTabBar from '../../components/customBottomTabBar/CustomBottomTabBar';
import PlusIcon from '../../assets/icons/plusicon.svg';
import {authApi} from '../../mocks/auth';
import {useDispatch, useSelector} from 'react-redux';
import {getUser} from '../../redux/slices/auth';
import LoaderDesign from '../../components/loader/LoaderDesign';
import Toast from 'react-native-toast-message';
import {launchImageLibrary} from 'react-native-image-picker';
import {API_URL_CONFIG} from '../../config/env';

const {width} = Dimensions.get('window');
const responsiveSize = size => (width / 375) * size;

const AccountContent = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const user = useSelector(state => state.auth.user);
  const [loading, setLoading] = useState(false);
  const [userData, setUserData] = useState({
    mobile_number: user?.mobile_number || '+91 1234567890',
    firstname: user?.firstname || 'Priya',
    lastname: user?.lastname || 'Sharma',
    email: user?.email || 'borap56786@gmail.com',
    altMobile: user?.altMobile || '+91 75486412358',
  });

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        setLoading(true);
        await dispatch(getUser());
      } catch (error) {
        console.log('Error fetching user details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetails();
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      setUserData(prev => ({
        ...prev,
        ...user,
      }));
    }
  }, [user]);

  const handleInputChange = (field, value) => {
    setUserData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleUpdateProfile = async () => {
    try {
      setLoading(true);
      const updateData = {
        firstname: userData.firstname,
        lastname: userData.lastname,
        email: userData.email,
        mobile_number: userData.mobile_number,
        altMobile: userData.altMobile,
      };

      const response = await authApi.updateUserDetails(updateData);
      console.log('Profile update response:', response);
      if (response) {
        Toast.show({type: 'success', text1: 'Profile updated successfully'});
        dispatch(getUser());
      } else {
        Toast.show({type: 'error', text1: 'Failed to update profile'});
      }
    } catch (error) {
      console.log('Error updating profile:', error);
      Toast.show({
        type: 'error',
        text1: 'Something went wrong while updating profile',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleUploadProfilePicture = async () => {
    try {
      const result = await launchImageLibrary({mediaType: 'photo'});
      if (result.didCancel) return;
      console.log('ImagePicker Response = ', result);
      const file = result.assets[0];
      setLoading(true);

      const response = await authApi.uploadProfilePicture(file.uri);
      console.log('Profile picture upload response:', response);

      if (response) {
        Toast.show({type: 'success', text1: 'Profile picture updated'});
        dispatch(getUser());
      } else {
        Toast.show({type: 'error', text1: 'Failed to upload picture'});
      }
    } catch (error) {
      console.log('Error uploading picture:', error);
      Toast.show({
        type: 'error',
        text1: 'Something went wrong while uploading picture',
      });
    } finally {
      setLoading(false);
    }
  };
  console.log("userData",userData);

  const profileImage = userData.profile_image ? { uri: `${API_URL_CONFIG}/${userData.profile_image}` } : require('../../assets/images/kid1.png');
  return (
    <View style={{flex: 1, backgroundColor: '#F3F3F3'}}>
      <HeaderSection
        title="My Account"
        onBack={() => navigation.goBack()}
        showCart={false}
        onCartPress={() => navigation.navigate('Cart')}
      />

      <ScrollView contentContainerStyle={{flexGrow: 1}}>
        <View style={styles.formBox}>
          <View style={styles.profileCard}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <View style={styles.avatarContainer}>
                <Image
                  source={profileImage}
                  style={styles.avatar}
                />
                <TouchableOpacity
                  style={styles.uploadButton}
                  onPress={handleUploadProfilePicture}>
                  <PlusIcon />
                </TouchableOpacity>
              </View>
              <View style={{marginLeft: responsiveSize(12)}}>
                <Text fontFamily="semiBold" fontSize="sm" style={styles.profileName}>
                  {user?.firstname}
                </Text>
                <Text fontFamily="regular" fontSize="xxs" style={styles.profileSub}>
                  View and update your profile details
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.inputContainer}>
            <FloatingLabelInput
              label="Mobile Number"
              value={userData.mobile_number}
              onChangeText={text => handleInputChange('mobile_number', text)}
              placeholder="Enter your mobile number"
            />
            <FloatingLabelInput
              label="First Name"
              value={userData.firstname}
              onChangeText={text => handleInputChange('firstname', text)}
              placeholder="Enter your first name"
            />
            <FloatingLabelInput
              label="Last Name"
              value={userData.lastname}
              onChangeText={text => handleInputChange('lastname', text)}
              placeholder="Enter your last name"
            />
          </View>

          <View style={styles.altContainer}>
            <Text fontFamily="semiBold" fontSize="sm" style={styles.altLabel}>
              Alternate mobile number details
            </Text>
            <FloatingLabelInput
              label="Phone Number"
              value={userData.altMobile}
              onChangeText={text => handleInputChange('altMobile', text)}
              placeholder="Enter your phone number"
            />
            <Text fontFamily="medium" fontSize="xxs" style={styles.helpText}>
              This will help recover your account if needed
            </Text>
            <TouchableOpacity style={styles.saveBtn} onPress={handleUpdateProfile}>
              <Text fontFamily="semiBold" fontSize="sm" style={styles.saveBtnText}>
                Save Details
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.deleteBtn}>
            <Text fontFamily="regular" fontSize="sm" style={styles.deleteText}>
              Delete Account
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <CustomBottomTabBar
        state={{
          index: 0,
          routes: [
            {key: 'Home', name: 'Home'},
            {key: 'Idea', name: 'Idea'},
            {key: 'Category', name: 'Category'},
            {key: 'Order', name: 'Order'},
            {key: 'Cart', name: 'Cart'},
          ],
        }}
        descriptors={{
          Home: {options: {}},
          Idea: {options: {}},
          Category: {options: {}},
          Order: {options: {}},
          Cart: {options: {}},
        }}
        navigation={navigation}
      />

      {loading && <LoaderDesign />}
    </View>
  );
};

const styles = StyleSheet.create({
  profileCard: {
    backgroundColor: '#F9F9F9',
    borderRadius: responsiveSize(10),
    padding: responsiveSize(4),
    borderColor: '#eee',
  },
  avatarContainer: {position: 'relative'},
  avatar: {
    width: responsiveSize(50),
    height: responsiveSize(50),
    borderRadius: responsiveSize(30),
  },
  uploadButton: {
    position: 'absolute',
    bottom: 4,
    right: 3,
    backgroundColor: '#fff',
    borderRadius: responsiveSize(12),
    padding: responsiveSize(2),
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: responsiveSize(1)},
    shadowOpacity: 0.2,
    shadowRadius: responsiveSize(2),
  },
  profileName: {color: '#222', lineHeight: responsiveSize(18)},
  profileSub: {color: '#888', marginTop: responsiveSize(2)},
  formBox: {
    backgroundColor: '#fff',
    borderTopLeftRadius: responsiveSize(6),
    borderTopRightRadius: responsiveSize(6),
    marginHorizontal: responsiveSize(11),
    padding: responsiveSize(16),
    elevation: 1,
    borderWidth: 1,
    borderColor: '#eee',
    marginTop: responsiveSize(5),
    flex: 1,
  },
  inputContainer: {
    marginTop: responsiveSize(5),
    backgroundColor: '#F9F9F9',
    paddingTop: responsiveSize(18),
    borderRadius: responsiveSize(10),
    paddingHorizontal: 11,
  },
  altContainer: {
    marginTop: responsiveSize(5),
    backgroundColor: '#F9F9F9',
    paddingTop: responsiveSize(10),
    borderRadius: responsiveSize(10),
    paddingHorizontal: 11,
    paddingBottom: responsiveSize(18),
  },
  altLabel: {color: '#222', marginBottom: responsiveSize(10)},
  helpText: {color: '#888', marginTop: responsiveSize(-15), marginBottom: 5},
  saveBtn: {
    backgroundColor: '#19C6C1',
    borderRadius: responsiveSize(8),
    marginTop: responsiveSize(16),
    alignItems: 'center',
    elevation: 2,
    height: responsiveSize(45),
    justifyContent: 'center',
  },
  saveBtnText: {color: '#fff'},
  deleteBtn: {marginTop: responsiveSize(25)},
  deleteText: {
    color: '#939393',
    textDecorationLine: 'underline',
    textAlign: 'right',
    marginRight: responsiveSize(11),
  },
});

export default AccountContent;
