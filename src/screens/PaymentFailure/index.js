import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text } from '../../components/Theme';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

const PaymentFailure = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <Icon name="close-circle" size={80} color="#FF4D4F" style={styles.icon} />
      <Text fontFamily="semiBold" fontSize="lg" style={styles.title}>Payment Failed</Text>
      <Text fontFamily="medium" fontSize="md" style={styles.subtitle}>Something went wrong. Please try again.</Text>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Main')}>
        <Text fontFamily="semiBold" fontSize="md" style={styles.buttonText}>Go to Home</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 24,
  },
  icon: {
    marginBottom: 24,
  },
  title: {
    color: '#FF4D4F',
    fontSize: 28,
    marginBottom: 8,
  },
  subtitle: {
    color: '#222',
    fontSize: 18,
    marginBottom: 32,
  },
  button: {
    backgroundColor: '#FF4D4F',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 32,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
  },
});

export default PaymentFailure; 