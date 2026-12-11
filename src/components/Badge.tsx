import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import Text from './Text';

export type BadgeTone = 'default' | 'primary' | 'success' | 'warning' | 'danger';

export interface BadgeProps {
  label: string;
  tone?: BadgeTone;
}

const Badge = ({ label, tone = 'default' }: BadgeProps) => {
  const { colors, tokens } = useTheme();

  const tones: Record<BadgeTone, { fg: string; bg: string }> = {
    default: { fg: colors.textMuted, bg: colors.surfaceAlt },
    primary: { fg: colors.onPrimaryContainer, bg: colors.primaryContainer },
    success: { fg: colors.success, bg: colors.surfaceAlt },
    warning: { fg: colors.warning, bg: colors.surfaceAlt },
    danger: { fg: colors.danger, bg: colors.surfaceAlt },
  };
  const t = tones[tone];

  return (
    <View style={[styles.badge, { backgroundColor: t.bg, borderRadius: tokens.radius.pill }]}>
      {tone !== 'default' && tone !== 'primary' ? (
        <View style={[styles.dot, { backgroundColor: t.fg }]} />
      ) : null}
      <Text variant="label" color={t.fg}>
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    gap: 6,
  },
  dot: { width: 6, height: 6, borderRadius: 3 },
});

export default Badge;
