import React from 'react';
import { View, StyleSheet, type ViewProps, type ViewStyle } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

export interface CardProps extends ViewProps {
  /** 0-5; scales the (subtle) shadow. */
  elevation?: number;
  mode?: 'elevated' | 'outlined';
}

const Card = ({ children, elevation = 1, mode = 'elevated', style, ...props }: CardProps) => {
  const { colors, tokens } = useTheme();

  const base: ViewStyle = {
    borderRadius: tokens.radius.xl,
    padding: tokens.spacing.lg,
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderColor: colors.border,
  };

  const level = Math.max(0, Math.min(5, elevation));
  const shadow: ViewStyle =
    mode === 'elevated' && level > 0
      ? {
          shadowColor: colors.shadow,
          shadowOffset: { width: 0, height: 2 + level * 2 },
          shadowOpacity: 0.04 + level * 0.015,
          shadowRadius: 6 + level * 3,
          elevation: level,
        }
      : {};

  return (
    <View style={[base, shadow, style]} {...props}>
      {children}
    </View>
  );
};

export default Card;
