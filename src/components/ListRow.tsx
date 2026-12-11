import React, { type ComponentProps, type ReactNode } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import Text from './Text';

export type ListRowTone = 'default' | 'primary' | 'danger' | 'success';

export interface ListRowProps {
  icon?: ComponentProps<typeof MaterialCommunityIcons>['name'];
  title: string;
  subtitle?: string;
  right?: ReactNode;
  onPress?: () => void;
  tone?: ListRowTone;
  style?: StyleProp<ViewStyle>;
}

const ListRow = ({ icon, title, subtitle, right, onPress, tone = 'default', style }: ListRowProps) => {
  const { colors, tokens } = useTheme();

  const toneColors: Record<ListRowTone, { fg: string; bg: string }> = {
    default: { fg: colors.textMuted, bg: colors.surfaceAlt },
    primary: { fg: colors.primary, bg: colors.primaryContainer },
    danger: { fg: colors.danger, bg: colors.surfaceAlt },
    success: { fg: colors.success, bg: colors.surfaceAlt },
  };
  const t = toneColors[tone];

  const content = (pressed: boolean) => (
    <View
      style={[
        styles.row,
        {
          backgroundColor: pressed ? colors.surfaceAlt : colors.surface,
          borderColor: colors.border,
          borderRadius: tokens.radius.lg,
        },
        style,
      ]}
    >
      {icon ? (
        <View style={[styles.chip, { backgroundColor: t.bg }]}>
          <MaterialCommunityIcons name={icon} size={20} color={t.fg} />
        </View>
      ) : null}
      <View style={styles.texts}>
        <Text variant="titleSmall" color={tone === 'danger' ? colors.danger : undefined}>
          {title}
        </Text>
        {subtitle ? (
          <Text variant="caption" color={colors.textMuted} style={styles.subtitle}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {right ??
        (onPress ? (
          <MaterialCommunityIcons name="chevron-right" size={22} color={colors.textMuted} />
        ) : null)}
    </View>
  );

  if (!onPress) return content(false);

  return (
    <Pressable onPress={onPress} accessibilityRole="button">
      {({ pressed }) => content(pressed)}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: StyleSheet.hairlineWidth * 2,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 12,
  },
  chip: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  texts: { flex: 1 },
  subtitle: { marginTop: 2 },
});

export default ListRow;
