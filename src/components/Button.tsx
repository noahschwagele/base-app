import React from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  ActivityIndicator,
  type PressableProps,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'text' | 'ghost';
export type ButtonSize = 'small' | 'medium' | 'large';

export interface ButtonProps extends Omit<PressableProps, 'style' | 'children'> {
  title: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

const SIZES: Record<ButtonSize, { paddingVertical: number; paddingHorizontal: number; fontSize: number }> = {
  small: { paddingVertical: 8, paddingHorizontal: 16, fontSize: 14 },
  medium: { paddingVertical: 13, paddingHorizontal: 24, fontSize: 16 },
  large: { paddingVertical: 17, paddingHorizontal: 32, fontSize: 17 },
};

interface VariantStyle {
  backgroundColor: string;
  borderColor: string;
  textColor: string;
  pressed: string;
}

const Button = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  style,
  textStyle,
  ...props
}: ButtonProps) => {
  const { colors, tokens } = useTheme();

  const variants: Record<ButtonVariant, VariantStyle> = {
    primary: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
      textColor: colors.onPrimary,
      pressed: colors.primary,
    },
    secondary: {
      backgroundColor: colors.primaryContainer,
      borderColor: colors.primaryContainer,
      textColor: colors.onPrimaryContainer,
      pressed: colors.primaryContainer,
    },
    outline: {
      backgroundColor: 'transparent',
      borderColor: colors.border,
      textColor: colors.text,
      pressed: colors.surfaceAlt,
    },
    text: {
      backgroundColor: 'transparent',
      borderColor: 'transparent',
      textColor: colors.primary,
      pressed: colors.surfaceAlt,
    },
    ghost: {
      backgroundColor: 'transparent',
      borderColor: 'transparent',
      textColor: colors.primary,
      pressed: colors.primaryContainer,
    },
  };

  const v = variants[variant] ?? variants.primary;
  const s = SIZES[size] ?? SIZES.medium;
  const isInert = disabled || loading;
  const solid = variant === 'primary' || variant === 'secondary';

  return (
    <Pressable
      onPress={onPress}
      disabled={isInert}
      accessibilityRole="button"
      accessibilityState={{ disabled: isInert, busy: loading }}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: !solid && pressed ? v.pressed : v.backgroundColor,
          borderColor: v.borderColor,
          paddingVertical: s.paddingVertical,
          paddingHorizontal: s.paddingHorizontal,
          borderRadius: tokens.radius.pill,
          opacity: disabled ? 0.5 : solid && pressed ? 0.85 : 1,
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
        style,
      ]}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={v.textColor} size="small" />
      ) : (
        <Text style={[styles.text, { color: v.textColor, fontSize: s.fontSize }, textStyle]}>
          {title}
        </Text>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    borderWidth: 1,
  },
  text: {
    fontWeight: '600',
    letterSpacing: 0.1,
  },
});

export default Button;
