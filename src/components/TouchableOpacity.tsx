import React from 'react';
import {
  TouchableOpacity as RNTouchableOpacity,
  type TouchableOpacityProps as RNTouchableOpacityProps,
} from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

export interface TouchableOpacityProps extends RNTouchableOpacityProps {
  backgroundColor?: string;
  surface?: boolean;
  /** Kept for API compatibility (not applied by TouchableOpacity). */
  rippleColor?: string;
}

const TouchableOpacity = ({
  children,
  backgroundColor,
  surface = false,
  rippleColor: _rippleColor,
  style,
  ...props
}: TouchableOpacityProps) => {
  const { colors } = useTheme();
  const bg = backgroundColor ?? (surface ? colors.surface : undefined);

  return (
    <RNTouchableOpacity style={[{ backgroundColor: bg }, style]} activeOpacity={0.7} {...props}>
      {children}
    </RNTouchableOpacity>
  );
};

export default TouchableOpacity;
