import { DeletionFlowPageShell } from '../DeletionFlowPageShell';
import { SubscriptionBlockedBanner } from '../SubscriptionBlockedBanner';
import {
  BackToPrivacyControlsButton,
  BeforeYouContinueSection,
  DeleteAccountPageTitle,
  DisabledDeleteAccountButton,
  subscriptionBlockedRows,
  WhatHappensNextSection,
} from './deleteAccountShared';

interface DeleteAccountSubscriptionBlockedPageProps {
  isMobile?: boolean;
  onBackToPrivacyControls: () => void;
}

/**
 * Active subscription blocked state — from delete-data DeleteAccountPrototype.
 */
export function DeleteAccountSubscriptionBlockedPage({
  isMobile,
  onBackToPrivacyControls,
}: DeleteAccountSubscriptionBlockedPageProps) {
  return (
    <DeletionFlowPageShell isMobile={isMobile}>
      <div className="max-w-[760px] w-full mx-auto">
        <BackToPrivacyControlsButton onClick={onBackToPrivacyControls} />
        <DeleteAccountPageTitle />

        <div className="mt-8 mb-6">
          <SubscriptionBlockedBanner />
        </div>

        <BeforeYouContinueSection rows={subscriptionBlockedRows} />

        <div className="mt-14">
          <WhatHappensNextSection />
        </div>

        <DisabledDeleteAccountButton title="Resolve your subscription before you can delete your account." />
      </div>
    </DeletionFlowPageShell>
  );
}
