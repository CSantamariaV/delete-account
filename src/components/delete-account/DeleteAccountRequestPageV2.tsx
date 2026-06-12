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
  WhatHappensNextTimeline,
} from './deleteAccountShared';

interface DeleteAccountRequestPageV2Props {
  isMobile?: boolean;
  onBackToPrivacyControls: () => void;
}

/**
 * No blockers — delete request flow with horizontal timeline "What happens next".
 */
export function DeleteAccountRequestPageV2({
  isMobile,
  onBackToPrivacyControls,
}: DeleteAccountRequestPageV2Props) {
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
          <WhatHappensNextTimeline />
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
