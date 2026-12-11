import React from 'react';
import { Text as RNText, type TextProps as RNTextProps, type TextStyle } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

export type TextVariant =
  | 'displayLarge'
  | 'displayMedium'
  | 'displaySmall'
  | 'headlineLarge'
  | 'headlineMedium'
  | 'headlineSmall'
  | 'titleLarge'
  | 'titleMedium'
  | 'titleSmall'
  | 'body1'
  | 'body2'
  | 'caption'
  | 'label';

export interface TextProps extends RNTextProps {
  variant?: TextVariant;
  color?: string;
}

const VARIANTS: Record<TextVariant, TextStyle> = {
  displayLarge: { fontSize: 52, fontWeight: '800', lineHeight: 58, letterSpacing: -1.5 },
  displayMedium: { fontSize: 42, fontWeight: '800', lineHeight: 48, letterSpacing: -1.2 },
  displaySmall: { fontSize: 34, fontWeight: '800', lineHeight: 40, letterSpacing: -0.9 },
  headlineLarge: { fontSize: 30, fontWeight: '700', lineHeight: 36, letterSpacing: -0.7 },
  headlineMedium: { fontSize: 26, fontWeight: '700', lineHeight: 32, letterSpacing: -0.5 },
  headlineSmall: { fontSize: 22, fontWeight: '700', lineHeight: 28, letterSpacing: -0.4 },
  titleLarge: { fontSize: 20, fontWeight: '700', lineHeight: 26, letterSpacing: -0.3 },
  titleMedium: { fontSize: 16, fontWeight: '600', lineHeight: 22, letterSpacing: -0.1 },
  titleSmall: { fontSize: 14, fontWeight: '600', lineHeight: 20 },
  body1: { fontSize: 16, fontWeight: '400', lineHeight: 24 },
  body2: { fontSize: 14, fontWeight: '400', lineHeight: 21 },
  caption: { fontSize: 12, fontWeight: '400', lineHeight: 17 },
  label: { fontSize: 12, fontWeight: '600', lineHeight: 16, letterSpacing: 0.3 },
};

const Text = ({ children, variant = 'body1', color, style, ...props }: TextProps) => {
  const { colors } = useTheme();

  return (
    <RNText
      style={[{ color: color ?? colors.text }, VARIANTS[variant] ?? VARIANTS.body1, style]}
      {...props}
    >
      {children}
    </RNText>
  );
};

export default Text;
