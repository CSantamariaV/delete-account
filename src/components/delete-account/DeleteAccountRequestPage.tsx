import { useState } from 'react';
import { DeletionFlowPageShell } from '../DeletionFlowPageShell';
import { AccountDeletionScheduledConfirmation } from './AccountDeletionScheduledConfirmation';
import {
  BackToPrivacyControlsButton,
  beforeYouContinueRows,
  BeforeYouContinueSection,
  DeleteAccountButton,
  DeleteAccountConfirmModal,
  DeleteAccountPageTitle,
  WhatHappensNextSection,
} from './deleteAccountShared';

interface DeleteAccountRequestPageProps {
  isMobile?: boolean;
  onBackToPrivacyControls: () => void;
}

/**
 * No blockers — delete request flow from delete-data DeleteAccountPrototype.
 */
export function DeleteAccountRequestPage({
  isMobile,
  onBackToPrivacyControls,
}: DeleteAccountRequestPageProps) {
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

        <div className="mt-8">
          <BeforeYouContinueSection rows={beforeYouContinueRows} dividerAfterIndex={2} />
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
      />
    </DeletionFlowPageShell>
  );
}
