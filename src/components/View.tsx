import React from 'react';
import { View as RNView, type ViewProps as RNViewProps } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

export interface ViewProps extends RNViewProps {
  backgroundColor?: string;
  /** Use the theme surface color. */
  surface?: boolean;
  /** 0-5, maps to the theme elevation levels. */
  elevation?: number;
}

const View = ({
  children,
  backgroundColor,
  surface = false,
  elevation = 0,
  style,
  ...props
}: ViewProps) => {
  const { colors } = useTheme();

  const resolveBackground = (): string | undefined => {
    if (backgroundColor) return backgroundColor;
    if (surface) return colors.surface;
    if (elevation > 0) {
      const levels = colors.elevation as Record<string, string>;
      return levels[`level${elevation}`] ?? colors.surface;
    }
    return undefined;
  };

  return (
    <RNView style={[{ backgroundColor: resolveBackground() }, style]} {...props}>
      {children}
    </RNView>
  );
};

export default View;
