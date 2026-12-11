import React from 'react';
import {
  Switch as RNSwitch,
  View,
  StyleSheet,
  type StyleProp,
  type SwitchProps as RNSwitchProps,
  type ViewStyle,
} from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import Text from './Text';

export interface SwitchProps extends RNSwitchProps {
  label?: string;
  labelPosition?: 'left' | 'right';
}

const Switch = ({
  value,
  onValueChange,
  label,
  labelPosition = 'right',
  disabled = false,
  style,
  ...props
}: SwitchProps) => {
  const { colors } = useTheme();

  const switchComponent = (
    <RNSwitch
      value={value}
      onValueChange={onValueChange}
      disabled={disabled}
      trackColor={{ false: colors.border, true: colors.primary }}
      thumbColor="#FFFFFF"
      ios_backgroundColor={colors.border}
      style={label ? undefined : style}
      {...props}
    />
  );

  if (!label) {
    return switchComponent;
  }

  return (
    <View style={[styles.container, style as StyleProp<ViewStyle>]}>
      {labelPosition === 'left' && (
        <Text variant="body1" style={styles.label}>
          {label}
        </Text>
      )}
      {switchComponent}
      {labelPosition === 'right' && (
        <Text variant="body1" style={styles.label}>
          {label}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    flex: 1,
    marginHorizontal: 12,
  },
});

export default Switch;
