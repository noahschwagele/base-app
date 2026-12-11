import React, { useEffect, useState, type ReactNode } from 'react';
import { View, StyleSheet, Modal as RNModal } from 'react-native';

export interface PortalProps {
  children?: ReactNode;
  visible?: boolean;
}

/**
 * Portal renders children above all other content using a transparent RN Modal.
 */
const Portal = ({ children, visible = true }: PortalProps) => {
  const [isVisible, setIsVisible] = useState(visible);

  useEffect(() => {
    setIsVisible(visible);
  }, [visible]);

  if (!isVisible) return null;

  return (
    <RNModal visible={isVisible} transparent animationType="none" statusBarTranslucent>
      <View style={styles.portalContainer}>{children}</View>
    </RNModal>
  );
};

const styles = StyleSheet.create({
  portalContainer: { flex: 1 },
});

export default Portal;
