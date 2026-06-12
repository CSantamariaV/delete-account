import { useState } from 'react';
import { SubscriptionInfoBanner } from '../SubscriptionBlockedBanner';
import { WalletSoftBlockBanner } from '../WalletSoftBlockBanner';
import { DeletionFlowPageShell } from '../DeletionFlowPageShell';
import { AccountDeletionScheduledConfirmation } from './AccountDeletionScheduledConfirmation';
import {
  BackToPrivacyControlsButton,
  beforeYouContinueRowsActive,
  BeforeYouContinueSection,
  DeleteAccountButton,
  DeleteAccountConfirmModal,
  DeleteAccountPageTitle,
  WhatHappensNextSection,
} from './deleteAccountShared';

interface DeleteAccountRequestPageActiveProps {
  isMobile?: boolean;
  onBackToPrivacyControls: () => void;
}

/**
 * Not blocked — user has an active subscription and Fantasy wallet funds.
 * Both are surfaced as soft warnings; deletion is still allowed.
 */
export function DeleteAccountRequestPageActive({
  isMobile,
  onBackToPrivacyControls,
}: DeleteAccountRequestPageActiveProps) {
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

        <div className="mt-8 flex flex-col gap-3">
          <SubscriptionInfoBanner />
          <WalletSoftBlockBanner />
        </div>

        <div className="mt-6">
          <BeforeYouContinueSection rows={beforeYouContinueRowsActive} dividerAfterIndex={2} />
        </div>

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
        warningContent={
          <p className="text-[18px] leading-7 text-[#1d2228]">
            Before you go — this account has an active subscription that will be cancelled, and{' '}
            <span className="font-bold">$12.34</span> in your Fantasy Sports wallet that you will
            lose access to upon deletion.
          </p>
        }
      />
    </DeletionFlowPageShell>
  );
}
