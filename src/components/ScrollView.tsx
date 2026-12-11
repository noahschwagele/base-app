import React from 'react';
import { ScrollView as RNScrollView, type ScrollViewProps as RNScrollViewProps } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

export interface ScrollViewProps extends RNScrollViewProps {
  backgroundColor?: string;
  surface?: boolean;
}

const ScrollView = ({
  children,
  backgroundColor,
  surface = false,
  style,
  contentContainerStyle,
  ...props
}: ScrollViewProps) => {
  const { colors } = useTheme();
  // Background is applied only when asked for; by default the parent Screen provides it.
  const bg = backgroundColor ?? (surface ? colors.surface : undefined);

  return (
    <RNScrollView
      style={[bg ? { backgroundColor: bg } : null, style]}
      contentContainerStyle={contentContainerStyle}
      {...props}
    >
      {children}
    </RNScrollView>
  );
};

export default ScrollView;
