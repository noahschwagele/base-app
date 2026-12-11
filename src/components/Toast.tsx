import React, { useEffect, useRef } from 'react';
import {
  StyleSheet,
  Pressable,
  Animated,
  View,
  useWindowDimensions,
  type ViewStyle,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import Text from './Text';

export type ToastType = 'info' | 'success' | 'error' | 'warning';
export type ToastPosition = 'top' | 'center' | 'bottom';

export interface ToastProps {
  message: string;
  type?: ToastType;
  position?: ToastPosition;
  onDismiss?: () => void;
  visible?: boolean;
  duration?: number;
}

export interface ToastItem {
  id: string | number;
  message: string;
  type?: ToastType;
  position?: ToastPosition;
}

const ICONS: Record<ToastType, React.ComponentProps<typeof MaterialCommunityIcons>['name']> = {
  success: 'check-circle',
  error: 'alert-circle',
  warning: 'alert',
  info: 'information',
};

/**
 * Toast for temporary notifications. Shows at top, center, or bottom of screen.
 */
const Toast = ({
  message,
  type = 'info',
  position = 'top',
  onDismiss,
  visible = true,
}: ToastProps) => {
  const { colors, tokens } = useTheme();
  const { width } = useWindowDimensions();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(position === 'bottom' ? 100 : -100)).current;

  useEffect(() => {
    const offscreen = position === 'bottom' ? 100 : -100;
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: visible ? 1 : 0, duration: visible ? 280 : 180, useNativeDriver: true }),
      visible
        ? Animated.spring(slideAnim, { toValue: 0, tension: 60, friction: 8, useNativeDriver: true })
        : Animated.timing(slideAnim, { toValue: offscreen, duration: 180, useNativeDriver: true }),
    ]).start();
  }, [visible, position, fadeAnim, slideAnim]);

  const accent: string = {
    success: colors.success,
    error: colors.danger,
    warning: colors.warning,
    info: colors.info,
  }[type] ?? colors.info;

  const positionStyle: ViewStyle =
    position === 'bottom' ? { bottom: 50 } : position === 'center' ? { top: '45%' } : { top: 50 };

  if (!visible) return null;

  return (
    <Animated.View
      pointerEvents="box-none"
      style={[
        styles.container,
        positionStyle,
        { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
      ]}
    >
      <Pressable onPress={onDismiss} style={[styles.touchable, { maxWidth: Math.min(width - 32, 520) }]}>
        <View
          style={[
            styles.toast,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              borderRadius: tokens.radius.lg,
              shadowColor: colors.shadow,
            },
          ]}
        >
          <View style={[styles.accent, { backgroundColor: accent }]} />
          <MaterialCommunityIcons name={ICONS[type] ?? ICONS.info} size={22} color={accent} />
          <Text variant="body2" style={styles.message}>
            {message}
          </Text>
        </View>
      </Pressable>
    </Animated.View>
  );
};

/**
 * ToastContainer renders a list of toasts.
 */
export interface ToastContainerProps {
  toasts?: ToastItem[];
  onDismiss: (id: ToastItem['id']) => void;
}

export const ToastContainer = ({ toasts, onDismiss }: ToastContainerProps) => {
  if (!toasts || toasts.length === 0) return null;

  return (
    <>
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          position={toast.position}
          visible
          onDismiss={() => onDismiss(toast.id)}
        />
      ))}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingHorizontal: 16,
    zIndex: 9999,
  },
  touchable: {
    width: '100%',
  },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingLeft: 18,
    paddingRight: 16,
    gap: 12,
    borderWidth: StyleSheet.hairlineWidth * 2,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
  },
  accent: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
  },
  message: {
    flex: 1,
  },
});

export default Toast;
