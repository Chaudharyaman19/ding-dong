import React, { useState, useRef, useMemo } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, Modal, Image, Dimensions, Platform, ActivityIndicator } from 'react-native';
import LogoIcon from '../../assets/images/logo3.svg';
import KidsImage from '../../assets/images/kids2.svg';
import { Text } from '../../components/Theme';
import Video from 'react-native-video';
import { authApi } from '../../mocks/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get('window');
const responsiveSize = (size) => (width / 375) * size;

const LoginModal = ({ visible, onClose }) => {
  const [showOtp, setShowOtp] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '']);
  const [focusedInput, setFocusedInput] = useState(0);
  const [phone, setPhone] = useState('');
  const [userId, setUserId] = useState('');
  const [loading, setLoading] = useState(false);

  // Create individual refs
  const input1Ref = useRef(null);
  const input2Ref = useRef(null);
  const input3Ref = useRef(null);
  const input4Ref = useRef(null);

  const handleOtpChange = (text, index) => {
    // Only allow single digit
    if (text.length > 1) {
      text = text.slice(0, 1);
    }

    // Update OTP array
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    // Move to next input if current input is filled
    if (text && index < 3) {
      setFocusedInput(index + 1);
      // Focus the next input based on index
      switch(index) {
        case 0:
          input2Ref.current?.focus();
          break;
        case 1:
          input3Ref.current?.focus();
          break;
        case 2:
          input4Ref.current?.focus();
          break;
      }
    }
  };

  const handleKeyPress = (e, index) => {
    // Handle backspace
    if (e.nativeEvent.key === 'Backspace') {
      if (!otp[index] && index > 0) {
        // If current input is empty and not first input, move to previous
        setFocusedInput(index - 1);
        // Focus the previous input based on index
        switch(index) {
          case 1:
            input1Ref.current?.focus();
            break;
          case 2:
            input2Ref.current?.focus();
            break;
          case 3:
            input3Ref.current?.focus();
            break;
        }
      } else if (otp[index]) {
        // If current input has value, clear it
        const newOtp = [...otp];
        newOtp[index] = '';
        setOtp(newOtp);
      }
    }
  };

  const handleLogin = async () => {
    try {
      setLoading(true);
      const data = {
        mobile_number: phone
      };
      const response = await authApi.login(data);
      // console.log('Login Response:', response);

      if (response && response.success) {
        setShowOtp(true);
        setUserId(response.user_id);
        setLoading(false);
        await AsyncStorage.setItem('user_mobile', phone);
      }
    } catch (error) {
      //console.error('Login Error:', error);
      setLoading(false);
    }finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    try {
      setLoading(true);
      const otpString = otp.join('');
      // For testing, accept any 4-digit OTP
      if (otpString.length === 4) {
        const data = {
          user_id: userId,
          // otp: otpString
        };
        console.log('OTP:', otpString);
        const response = await authApi.verifyOtp(data);
        console.log('OTP Verification Response:', response,userId);

        await AsyncStorage.setItem('userToken', response.accessToken);
        await AsyncStorage.setItem('userId', userId);
        onClose();
      }
    } catch (error) {
      //console.error('OTP Verification Error:', error);
    } finally {
      setLoading(false);
      onClose();
    }
  };

  return (
    <Modal animationType="slide" transparent={true} visible={visible} onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.headerRow}>
            <LogoIcon width={responsiveSize(65)} height={responsiveSize(65)} style={styles.logo} resizeMode="contain" />
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.imageStrip}>
            <KidsImage width='100%' height={responsiveSize(110)} style={styles.stripImage} resizeMode="cover" />
          </View>

          <View style={styles.innerContent}>
            {!showOtp ? (
              <>
                <View style={styles.modalTitle}>
                  <Text fontFamily='semiBold' fontSize='md'>Login</Text>
                  <Text fontFamily='regular' fontSize='md' style={styles.orText}>or</Text>
                  <Text fontFamily='semiBold' fontSize='md'>Signup</Text>
                </View>
                <View style={styles.phoneInputContainer}>
                  <Text fontFamily='regular' fontSize='md' style={styles.phonePrefix}>+91</Text>
                  <TextInput
                    style={[styles.input, { fontFamily: 'Poppins-Regular', fontSize: 16, paddingBottom: 8, paddingTop: 15, height: 47, paddingLeft: 45 }]}
                    placeholder="Enter your number"
                    keyboardType="phone-pad"
                    placeholderTextColor="#888"
                    value={phone}
                    onChangeText={setPhone}
                    maxLength={10}
                  />
                </View>
                <Text fontFamily='regular' fontSize='xs' style={styles.terms}>
                  By Continuing, you confirm that you are above 18 years of age, and you agree to D4 Ding Dong Drama Dresses{' '}
                  <Text fontFamily='semiBold' fontSize='xs' style={styles.linkText}>Terms of Use</Text> &{' '}
                  <Text fontFamily='semiBold' fontSize='xs' style={styles.linkText}>Privacy Policy</Text>
                </Text>
                <TouchableOpacity 
                  activeOpacity={0.8} 
                  onPress={handleLogin} 
                  style={[styles.loginBtn, loading && styles.disabledButton]} 
                  disabled={loading}
                >
                  {loading ? (
                    <ActivityIndicator size="small" color="#fff" />
                  ) : (
                    <Text fontFamily='semiBold' fontSize='sm' style={styles.loginText}>
                      Login Using OTP
                    </Text>
                  )}
                </TouchableOpacity>
                <Text fontFamily='medium' fontSize='xs' style={styles.helpText}>
                  Having trouble logging in? <Text fontFamily='bold' fontSize='xs' style={styles.linkText}>Get help</Text>
                </Text>
              </>
            ) : (
              <>
                <Text fontFamily='semiBold' fontSize='md' style={styles.modalTitle}>Verify your OTP</Text>
                <Text fontFamily='regular' fontSize='xs' style={styles.subText}>Enter 4-digits code we sent you on your phone number</Text>
                <Text fontFamily='regular' fontSize='xs' style={[styles.subText, { marginBottom: responsiveSize(15) }]}>
                  {phone ? phone.replace(/(\d{2})\d{6}(\d{2})/, '$1******$2') : '+98********00'}
                </Text>
                <View style={styles.otpContainer}>
                  <TextInput
                    ref={input1Ref}
                    style={[
                      styles.otpInput,
                      focusedInput === 0 && styles.focusedInput
                    ]}
                    keyboardType="numeric"
                    maxLength={1}
                    value={otp[0]}
                    onChangeText={(text) => handleOtpChange(text, 0)}
                    onKeyPress={(e) => handleKeyPress(e, 0)}
                    onFocus={() => setFocusedInput(0)}
                    selectTextOnFocus
                  />
                  <TextInput
                    ref={input2Ref}
                    style={[
                      styles.otpInput,
                      focusedInput === 1 && styles.focusedInput
                    ]}
                    keyboardType="numeric"
                    maxLength={1}
                    value={otp[1]}
                    onChangeText={(text) => handleOtpChange(text, 1)}
                    onKeyPress={(e) => handleKeyPress(e, 1)}
                    onFocus={() => setFocusedInput(1)}
                    selectTextOnFocus
                  />
                  <TextInput
                    ref={input3Ref}
                    style={[
                      styles.otpInput,
                      focusedInput === 2 && styles.focusedInput
                    ]}
                    keyboardType="numeric"
                    maxLength={1}
                    value={otp[2]}
                    onChangeText={(text) => handleOtpChange(text, 2)}
                    onKeyPress={(e) => handleKeyPress(e, 2)}
                    onFocus={() => setFocusedInput(2)}
                    selectTextOnFocus
                  />
                  <TextInput
                    ref={input4Ref}
                    style={[
                      styles.otpInput,
                      focusedInput === 3 && styles.focusedInput
                    ]}
                    keyboardType="numeric"
                    maxLength={1}
                    value={otp[3]}
                    onChangeText={(text) => handleOtpChange(text, 3)}
                    onKeyPress={(e) => handleKeyPress(e, 3)}
                    onFocus={() => setFocusedInput(3)}
                    selectTextOnFocus
                  />
                </View>
                <Text fontFamily='semiBold' fontSize='xs' style={styles.resendText}>
                  Didn't get the code? <Text fontFamily='semiBold' fontSize='xs' style={[styles.linkText, styles.underlineText]}>Resend it</Text>
                </Text>

                <View style={styles.videoContainer}>
                  <Video
                    source={require('../../assets/videos/blue.mp4')}
                    style={styles.video}
                    resizeMode="contain"
                    repeat={true}
                    muted={true}
                    playInBackground={true}
                    playWhenInactive={true}
                    autoPlay={true}
                    useNativeControls
                  />
                </View>

                <TouchableOpacity 
                  style={[styles.verifyBtn, loading && styles.disabledButton]}
                  onPress={handleVerifyOTP}
                  disabled={loading}
                >
                  {loading ? (
                    <ActivityIndicator size="small" color="#fff" />
                  ) : (
                    <Text fontFamily='semiBold' fontSize='sm' style={styles.loginText}>
                      Verify
                    </Text>
                  )}
                </TouchableOpacity>

                <Text fontFamily='medium' fontSize='xs' style={styles.helpText}>
                  Having trouble logging in? <Text fontFamily='bold' fontSize='xs' style={styles.linkText}>Get help</Text>
                </Text>
              </>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: responsiveSize(20),
    borderTopRightRadius: responsiveSize(20),
    overflow: 'hidden',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: responsiveSize(18),
  },
  logo: {
    width: responsiveSize(65),
    height: responsiveSize(65),
    marginBottom: responsiveSize(5),
  },
  closeButton: {
    padding: responsiveSize(5),
  },
  closeButtonText: {
    fontSize: responsiveSize(20),
    color: '#222',
    fontWeight: 'bold',
  },
  imageStrip: {
    width: '100%',
    height: responsiveSize(90),
  },
  stripImage: {
    width: '100%',
    height: '100%',
  },
  innerContent: {
    paddingHorizontal: responsiveSize(18),
    paddingBottom: responsiveSize(30),
  },
  modalTitle: {
    marginTop: responsiveSize(20),
    color: '#222',
    flexDirection: 'row',
    gap: responsiveSize(2),
  },
  orText: {
    marginHorizontal: responsiveSize(6),
  },
  subText: {
    color: '#555',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: responsiveSize(14),
    borderRadius: responsiveSize(5),
    marginBottom: responsiveSize(2),
    height: responsiveSize(48),
    backgroundColor: '#fff',
    marginTop: responsiveSize(15),
    fontFamily: 'Poppins-Regular',
    fontSize: responsiveSize(16),
    paddingBottom: responsiveSize(8),
    paddingTop: responsiveSize(15),
  },
  terms: {
    color: '#555',
    marginBottom: responsiveSize(20),
    lineHeight: responsiveSize(22),
    marginTop: responsiveSize(5),
    marginHorizontal: responsiveSize(5),
  },
  loginBtn: {
    backgroundColor: '#0BBCB5',
    paddingVertical: responsiveSize(12),
    borderRadius: responsiveSize(8),
    alignItems: 'center',
    marginBottom: responsiveSize(10),
    marginTop: responsiveSize(10),
  },
  verifyBtn: {
    backgroundColor: '#0BBCB5',
    paddingVertical: responsiveSize(13),
    borderRadius: responsiveSize(10),
    alignItems: 'center',
    marginTop: responsiveSize(20),
    marginBottom:responsiveSize(10)
  },
  loginText: { color: '#fff', },
  helpText: { textAlign: 'center', color: '#888', marginTop: 18, marginBottom: -15 },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 10,
    gap: 10
  },
  otpInput: {
    width: 41,
    height: 41,
    borderWidth: 1,
    borderColor: '#939393',
    borderRadius: 6,
    textAlign: 'center',
    shadowColor: '#0000001A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 1,
    backgroundColor: '#fff',
  },
  focusedInput: {
    borderColor: '#0BBCB5',
    borderWidth: 2,
  },
  resendText: { fontSize: 13, color: '#555', marginTop: 0 },
  videoContainer: {
    width: '100%',
    height: responsiveSize(58),
    // marginVertical: responsiveSize(20),
  },
  video: {
    width: '100%',
    height:58,
  },
  linkText: {
    color: '#F31347',
  },
  underlineText: {
    textDecorationLine: 'underline',
  },
  disabledButton: {
    opacity: 0.7,
  },
  phoneInputContainer: {
    position: 'relative',
    marginTop: responsiveSize(15),
  },
  phonePrefix: {
    position: 'absolute',
    left: responsiveSize(14),
    top: responsiveSize(27),
    color: '#777',
    zIndex: 1,
  },
});

export default LoginModal;
