import { useState } from 'react';
import { DeletionFlowPageShell } from '../DeletionFlowPageShell';
import { WalletSoftBlockBanner } from '../WalletSoftBlockBanner';
import { AccountDeletionScheduledConfirmation } from './AccountDeletionScheduledConfirmation';
import {
  BackToPrivacyControlsButton,
  BeforeYouContinueSection,
  DeleteAccountButton,
  DeleteAccountConfirmModal,
  DeleteAccountPageTitle,
  walletBlockedRows,
  WhatHappensNextSection,
} from './deleteAccountShared';

interface DeleteAccountWalletBlockedPageProps {
  isMobile?: boolean;
  onBackToPrivacyControls: () => void;
}

/**
 * Not blocked by subscription, but Fantasy Sports wallet has funds — soft-block banner
 * from delete-data `blocked-wallet` prototype; delete CTA remains enabled.
 */
export function DeleteAccountWalletBlockedPage({
  isMobile,
  onBackToPrivacyControls,
}: DeleteAccountWalletBlockedPageProps) {
  const [deleteConfirmInput, setDeleteConfirmInput] = useState('');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deletionScheduled, setDeletionScheduled] = useState(false);

  if (deletionScheduled) {
    return (
      <DeletionFlowPageShell isMobile={isMobile}>
        <AccountDeletionScheduledConfirmation />
      </DeletionFlowPageShell>
    );
  }

  return (
    <DeletionFlowPageShell isMobile={isMobile}>
      <div className="max-w-[48rem] w-full mx-auto">
        <BackToPrivacyControlsButton onClick={onBackToPrivacyControls} />
        <DeleteAccountPageTitle />

        <div className="mt-8 mb-6">
          <WalletSoftBlockBanner />
        </div>

        <BeforeYouContinueSection rows={walletBlockedRows} />

        <div className="mt-14">
          <WhatHappensNextSection />
        </div>

        <DeleteAccountButton
          onClick={() => {
            setDeleteConfirmInput('');
            setConfirmOpen(true);
          }}
        />
      </div>

      <DeleteAccountConfirmModal
        open={confirmOpen}
        deleteConfirmInput={deleteConfirmInput}
        onDeleteConfirmInputChange={setDeleteConfirmInput}
        onCancel={() => {
          setDeleteConfirmInput('');
          setConfirmOpen(false);
        }}
        onConfirm={() => {
          setDeleteConfirmInput('');
          setConfirmOpen(false);
          setDeletionScheduled(true);
        }}
      />
    </DeletionFlowPageShell>
  );
}
