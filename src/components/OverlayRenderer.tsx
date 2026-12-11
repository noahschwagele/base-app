import React from 'react';
import { useOverlay } from '../contexts/OverlayContext';
import Modal from './Modal';

/**
 * OverlayRenderer manages and renders all active modals.
 * Place it at the root of the app after OverlayProvider.
 * Toasts are managed separately by ToastManager in ToastProvider.
 */
const OverlayRenderer = () => {
  const { modals, hideModal } = useOverlay();

  return (
    <>
      {modals.map((modal) => (
        <Modal key={modal.id} visible onClose={() => hideModal(modal.id)} {...modal.options}>
          {modal.content}
        </Modal>
      ))}
    </>
  );
};

export default OverlayRenderer;
