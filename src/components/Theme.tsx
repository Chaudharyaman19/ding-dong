import React from 'react';
import { Text as RNText, TextProps as RNTextProps, StyleSheet } from 'react-native';
import { FONTS, FONT_SIZES, FONT_WEIGHTS } from '../constants/theme';

interface TextProps extends RNTextProps {
  fontFamily?: keyof typeof FONTS;
  fontSize?: keyof typeof FONT_SIZES;
  fontWeight?: keyof typeof FONT_WEIGHTS;
  numberOfLines?: number;
  ellipsizeMode?: 'head' | 'middle' | 'tail' | 'clip';
}

export const Text: React.FC<TextProps> = ({
  fontFamily = 'regular',
  fontSize = 'md',
  fontWeight = 'regular',
  style,
  numberOfLines,
  ellipsizeMode,
  ...props
}) => {
  return (
    <RNText
      style={[
        styles.text,
        {
          fontFamily: FONTS[fontFamily],
          fontSize: FONT_SIZES[fontSize],
          fontWeight: FONT_WEIGHTS[fontWeight] as any,
        },
        style,
      ]}
      numberOfLines={numberOfLines}
      ellipsizeMode={ellipsizeMode}
      {...props}
    />
  );
};

const styles = StyleSheet.create({
  text: {
    color: '#000000',
  },
}); 