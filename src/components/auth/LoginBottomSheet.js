import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { useModalize } from 'react-native-modalize';
import { Text } from '../../constants/theme'

const LoginBottomSheet = () => {
  const { close } = useModalize();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        <Text fontFamily='semiBold' fontSize='md'>Login</Text> <Text fontFamily='regular' fontSize='md'>or</Text>  <Text fontFamily='semiBold' fontSize='md'>Signup</Text>
      </Text>
      <TextInput
        style={styles.input}
        placeholder="+91"
        keyboardType="phone-pad"
      />
      <Text style={styles.terms}>
        By Continuing, you confirm that you are above 18 years of age, and you agree to D4 Ding Dong Drama Dresses{' '}
        <Text style={{ color: 'red' }}>Terms of Use</Text> & <Text style={{ color: 'red' }}>Privacy Policy</Text>
      </Text>
      <TouchableOpacity style={styles.loginBtn}>
        <Text style={styles.loginText}>Login Using OTP</Text>
      </TouchableOpacity>
      <Text style={styles.helpText}>
        Having trouble logging in? <Text style={{ color: 'red' }}>Get help</Text>
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 },
  heading: { marginBottom: 15 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 15,
    borderRadius: 8,
    marginBottom: 10,
    height: 50,
    backgroundColor: '#fff',
  },
  terms: { color: '#555', marginBottom: 20 },
  loginBtn: {
    backgroundColor: '#00B8A9',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },
  loginText: { color: '#fff', },
  helpText: { textAlign: 'center', color: '#888' },
});

export default LoginBottomSheet;
