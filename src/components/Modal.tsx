import React, { useEffect, useRef, type ReactNode } from 'react';
import {
  StyleSheet,
  Pressable,
  Animated,
  KeyboardAvoidingView,
  Platform,
  useWindowDimensions,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import Portal from './Portal';
import View from './View';
import Text from './Text';
import Button, { type ButtonVariant } from './Button';

export type ModalSize = 'small' | 'medium' | 'large' | 'full';
export type ModalAnimation = 'fade' | 'slide' | 'scale';

export interface ModalAction {
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  style?: StyleProp<ViewStyle>;
}

export interface ModalProps {
  visible?: boolean;
  onClose?: () => void;
  title?: string;
  children?: ReactNode;
  actions?: ModalAction[];
  size?: ModalSize;
  dismissable?: boolean;
  showCloseButton?: boolean;
  animationType?: ModalAnimation;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
}

/**
 * Modal with backdrop and animations.
 * Can be used standalone or through OverlayContext.
 */
const Modal = ({
  visible = false,
  onClose,
  title,
  children,
  actions,
  size = 'medium',
  dismissable = true,
  showCloseButton = true,
  animationType = 'fade',
  style,
  contentStyle,
}: ModalProps) => {
  const { colors, tokens } = useTheme();
  const { width, height } = useWindowDimensions();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.92)).current;
  const slideAnim = useRef(new Animated.Value(height)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 1, duration: 220, useNativeDriver: true }),
        Animated.spring(scaleAnim, { toValue: 1, tension: 60, friction: 8, useNativeDriver: true }),
        Animated.timing(slideAnim, { toValue: 0, duration: 280, useNativeDriver: true }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 0, duration: 180, useNativeDriver: true }),
        Animated.timing(scaleAnim, { toValue: 0.92, duration: 180, useNativeDriver: true }),
        Animated.timing(slideAnim, { toValue: height, duration: 180, useNativeDriver: true }),
      ]).start();
    }
  }, [visible, fadeAnim, scaleAnim, slideAnim, height]);

  const handleBackdropPress = () => {
    if (dismissable && onClose) onClose();
  };

  const sizeStyle = ((): ViewStyle => {
    switch (size) {
      case 'small':
        return { width: Math.min(width * 0.78, 360), maxHeight: height * 0.5 };
      case 'large':
        return { width: width * 0.94, maxHeight: height * 0.85 };
      case 'full':
        return { width, height };
      case 'medium':
      default:
        return { width: Math.min(width * 0.9, 440), maxHeight: height * 0.7 };
    }
  })();

  const animationStyle = ((): Animated.AnimatedProps<ViewStyle> => {
    switch (animationType) {
      case 'scale':
        return { transform: [{ scale: scaleAnim }], opacity: fadeAnim };
      case 'slide':
        return { transform: [{ translateY: slideAnim }], opacity: fadeAnim };
      case 'fade':
      default:
        return { opacity: fadeAnim };
    }
  })();

  if (!visible) return null;

  const isFull = size === 'full';

  return (
    <Portal visible={visible}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <Pressable style={StyleSheet.absoluteFill} onPress={handleBackdropPress}>
          <Animated.View
            style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(8,10,25,0.55)', opacity: fadeAnim }]}
          />
        </Pressable>

        <Animated.View
          style={[
            styles.modalContainer,
            { borderRadius: isFull ? 0 : tokens.radius.xl, shadowColor: colors.shadow },
            sizeStyle,
            animationStyle,
            style,
          ]}
        >
          <View
            surface
            style={[
              styles.modalContent,
              {
                borderRadius: isFull ? 0 : tokens.radius.xl,
                borderColor: colors.border,
              },
              isFull ? styles.fill : null,
              contentStyle,
            ]}
          >
            {(title || (showCloseButton && dismissable)) && (
              <View style={styles.header}>
                {title ? (
                  <Text variant="titleLarge" style={styles.title}>
                    {title}
                  </Text>
                ) : (
                  <View style={styles.title} />
                )}
                {showCloseButton && dismissable && (
                  <Pressable
                    onPress={onClose}
                    hitSlop={8}
                    accessibilityRole="button"
                    accessibilityLabel="Close"
                    style={[styles.closeButton, { backgroundColor: colors.surfaceAlt }]}
                  >
                    <MaterialCommunityIcons name="close" size={18} color={colors.textMuted} />
                  </Pressable>
                )}
              </View>
            )}

            <View style={[styles.body, isFull ? styles.fill : null]}>{children}</View>

            {actions && actions.length > 0 && (
              <View style={styles.actions}>
                {actions.map((action, index) => (
                  <Button
                    key={index}
                    size="small"
                    title={action.label}
                    onPress={action.onPress}
                    variant={action.variant ?? 'text'}
                    style={[styles.actionButton, action.style]}
                  />
                ))}
              </View>
            )}
          </View>
        </Animated.View>
      </KeyboardAvoidingView>
    </Portal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 28,
    elevation: 16,
  },
  modalContent: {
    borderWidth: StyleSheet.hairlineWidth * 2,
    overflow: 'hidden',
  },
  fill: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 12,
  },
  title: {
    flex: 1,
  },
  closeButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 16,
  },
  body: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 8,
  },
  actionButton: {
    minWidth: 80,
  },
});

export default Modal;
