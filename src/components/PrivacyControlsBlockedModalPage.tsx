import { useEffect, useState } from 'react';
import { PrivacyControlsPage } from './PrivacyControlsPage';
import { DeleteAccountBlockedModalContent } from './delete-account/DeleteAccountBlockedModalContent';

interface PrivacyControlsBlockedModalPageProps {
  isMobile?: boolean;
}

/**
 * L1 Privacy controls with subscription-blocked delete flow in a modal overlay.
 * Mirrors delete-data `PrivacyControlsDeleteModalPage` pattern for the blocked state.
 */
export function PrivacyControlsBlockedModalPage({ isMobile = false }: PrivacyControlsBlockedModalPageProps) {
  const [modalOpen, setModalOpen] = useState(true);
  const [contentKey, setContentKey] = useState(0);

  useEffect(() => {
    setModalOpen(true);
    setContentKey((key) => key + 1);
  }, []);

  const openModal = () => {
    setContentKey((key) => key + 1);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  const overlayPosition = isMobile ? 'absolute' : 'fixed';

  return (
    <div className={isMobile ? 'relative min-h-full' : 'relative min-h-screen'}>
      <PrivacyControlsPage isMobile={isMobile} onDeleteAccountClick={openModal} />

      {modalOpen ? (
        <div
          className={`${overlayPosition} inset-0 z-50 flex items-start justify-center pt-[max(1.5rem,min(6vh,64px))] px-4`}
          role="presentation"
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/40"
            aria-label="Close dialog"
            onClick={closeModal}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-account-modal-title"
            className="relative w-full max-w-[54.25rem] max-h-[min(85vh,52rem)] overflow-y-auto bg-white rounded-xl border border-[#e0e4e9] shadow-xl"
          >
            <DeleteAccountBlockedModalContent key={contentKey} onClose={closeModal} />
          </div>
        </div>
      ) : null}
    </div>
  );
}
