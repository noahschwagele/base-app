import React, { type ReactElement, type ReactNode } from 'react';
import {
  ScrollView,
  View,
  type RefreshControlProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

export interface ScreenProps {
  scroll?: boolean;
  padded?: boolean;
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
  refreshControl?: ReactElement<RefreshControlProps>;
}

const Screen = ({
  scroll = true,
  padded = true,
  children,
  style,
  contentContainerStyle,
  refreshControl,
}: ScreenProps) => {
  const { colors } = useTheme();
  const padding = padded ? 16 : 0;

  if (scroll) {
    return (
      <ScrollView
        style={[{ flex: 1, backgroundColor: colors.background }, style]}
        contentContainerStyle={[{ padding, flexGrow: 1 }, contentContainerStyle]}
        refreshControl={refreshControl}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    );
  }

  return (
    <View style={[{ flex: 1, backgroundColor: colors.background, padding }, style, contentContainerStyle]}>
      {children}
    </View>
  );
};

export default Screen;
