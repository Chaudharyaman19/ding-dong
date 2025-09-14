import React from 'react';
import { TextInput, TextInputProps, StyleSheet } from 'react-native';
import { FONTS, FONT_SIZES, FONT_WEIGHTS } from '../constants/theme';

interface CustomTextInputProps extends TextInputProps {
  fontFamily?: keyof typeof FONTS;
  fontSize?: keyof typeof FONT_SIZES;
  fontWeight?: keyof typeof FONT_WEIGHTS;
}

export const CustomTextInput: React.FC<CustomTextInputProps> = ({
  fontFamily = 'regular',
  fontSize = 'md',
  fontWeight = 'regular',
  style,
  ...props
}) => {
  return (
    <TextInput
      style={[
        styles.input,
        {
          fontFamily: FONTS[fontFamily],
          fontSize: FONT_SIZES[fontSize],
          fontWeight: FONT_WEIGHTS[fontWeight] as any,
        },
        style,
      ]}
      {...props}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    color: '#000000',
    padding: 0, // Remove default padding
  },
}); 