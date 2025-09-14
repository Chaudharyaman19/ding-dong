import React, { useState, useRef, useEffect } from 'react';
import { View, TextInput, Animated, StyleSheet, Platform } from 'react-native';
import { FONTS, FONT_SIZES } from '../../constants/theme';

const FloatingLabelInput = ({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
  inputStyle,
  containerStyle,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const animatedIsFocused = useRef(new Animated.Value(value ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(animatedIsFocused, {
      toValue: isFocused || value ? 1 : 0,
      duration: 180,
      useNativeDriver: false,
    }).start();
  }, [isFocused, value]);

  const labelStyle = {
    position: 'absolute',
    left: 14,
    top: animatedIsFocused.interpolate({
      inputRange: [0, 1],
      outputRange: [18, -8],
    }),
    fontSize: animatedIsFocused.interpolate({
      inputRange: [0, 1],
      outputRange: [12, 12],
    }),
    color: '#888',
    backgroundColor: '#F9F9F9',
    paddingHorizontal: 4,
    zIndex: 2,
    fontFamily: FONTS.medium,
    
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <Animated.Text style={labelStyle}>
        {label}
      </Animated.Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        style={[styles.input, inputStyle]}
        placeholder={isFocused ? '' : placeholder}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        keyboardType={keyboardType}
        {...props}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 18,
    position: 'relative',
  },
  input: {
    borderWidth: 1.2,
    borderColor: '#939393',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === 'ios' ? 12 : 8,
    fontSize: 12,
    color: '#000',
    backgroundColor: '#F9F9F9',
    height: 50,
    fontFamily: FONTS.regular,
  },
});

export default FloatingLabelInput;
        