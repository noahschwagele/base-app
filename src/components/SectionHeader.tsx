import React, { type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import Text from './Text';

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  style?: StyleProp<ViewStyle>;
}

const SectionHeader = ({ title, subtitle, action, style }: SectionHeaderProps) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, style]}>
      <View style={styles.texts}>
        <Text variant="titleLarge">{title}</Text>
        {subtitle ? (
          <Text variant="body2" color={colors.textMuted} style={styles.subtitle}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {action ?? null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
    marginBottom: 12,
    gap: 12,
  },
  texts: { flex: 1 },
  subtitle: { marginTop: 2 },
});

export default SectionHeader;
