import React, { useState } from 'react';
import {
  TextInput as RNTextInput,
  View,
  StyleSheet,
  type StyleProp,
  type TextInputProps as RNTextInputProps,
  type ViewStyle,
} from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import Text from './Text';

export interface TextInputProps extends RNTextInputProps {
  label?: string;
  error?: boolean;
  errorText?: string;
  helperText?: string;
  mode?: 'outlined' | 'filled';
  disabled?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
}

const TextInput = ({
  label,
  error = false,
  errorText,
  helperText,
  mode = 'outlined',
  disabled = false,
  style,
  containerStyle,
  onFocus,
  onBlur,
  multiline,
  ...props
}: TextInputProps) => {
  const { colors, tokens } = useTheme();
  const [isFocused, setIsFocused] = useState(false);

  const borderColor = error ? colors.danger : isFocused ? colors.primary : colors.border;

  const fieldStyle: ViewStyle = {
    borderRadius: tokens.radius.lg,
    paddingHorizontal: tokens.spacing.lg,
    paddingVertical: tokens.spacing.md,
    borderWidth: 1.5,
    borderColor: mode === 'filled' && !isFocused && !error ? 'transparent' : borderColor,
    backgroundColor: mode === 'filled' ? colors.surfaceAlt : colors.inputBackground,
    opacity: disabled ? 0.6 : 1,
    // Soft focus ring in the primary color.
    ...(isFocused && !error
      ? {
          shadowColor: colors.primary,
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.25,
          shadowRadius: 4,
        }
      : null),
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {label ? (
        <Text variant="label" color={colors.textMuted} style={styles.label}>
          {label}
        </Text>
      ) : null}
      <View style={fieldStyle}>
        <RNTextInput
          style={[styles.input, { color: colors.text }, multiline ? styles.multiline : null, style]}
          placeholderTextColor={colors.inputPlaceholder}
          selectionColor={colors.primary}
          cursorColor={colors.primary}
          onFocus={(e) => {
            setIsFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            onBlur?.(e);
          }}
          editable={!disabled}
          multiline={multiline}
          {...props}
        />
      </View>
      {error && errorText ? (
        <Text variant="caption" color={colors.danger} style={styles.helperText}>
          {errorText}
        </Text>
      ) : null}
      {!error && helperText ? (
        <Text variant="caption" color={colors.textMuted} style={styles.helperText}>
          {helperText}
        </Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
  },
  label: {
    marginBottom: 6,
    marginLeft: 4,
  },
  input: {
    fontSize: 16,
    minHeight: 24,
    padding: 0,
  },
  multiline: {
    minHeight: 88,
    textAlignVertical: 'top',
  },
  helperText: {
    marginTop: 4,
    marginLeft: 4,
  },
});

export default TextInput;
