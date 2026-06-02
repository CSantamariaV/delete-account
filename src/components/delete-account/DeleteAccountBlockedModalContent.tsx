import { Icon } from '@yahoo/uds';
import { Cross } from '@yahoo/uds-icons';
import { SubscriptionBlockedBanner } from '../SubscriptionBlockedBanner';
import {
  BeforeYouContinueSection,
  DeleteAccountPageTitle,
  DisabledDeleteAccountButton,
  subscriptionBlockedRows,
  WhatHappensNextSection,
} from './deleteAccountShared';

interface DeleteAccountBlockedModalContentProps {
  onClose: () => void;
}

/**
 * Subscription-blocked delete flow body for the L1 overlay modal (delete-data A01 + blocked A02).
 */
export function DeleteAccountBlockedModalContent({ onClose }: DeleteAccountBlockedModalContentProps) {
  return (
    <div className="flex flex-col">
      <div className="flex justify-end p-2 shrink-0">
        <button
          type="button"
          onClick={onClose}
          className="flex items-center justify-center size-10 rounded-full hover:bg-[#f5f8fa]"
          aria-label="Close delete request"
        >
          <Icon name={Cross} size="sm" color="primary" aria-hidden="true" />
        </button>
      </div>

      <div className="px-8 pb-8 flex flex-col">
        <DeleteAccountPageTitle />

        <div className="mt-6 mb-6">
          <SubscriptionBlockedBanner />
        </div>

        <BeforeYouContinueSection rows={subscriptionBlockedRows} />

        <div className="mt-10">
          <WhatHappensNextSection />
        </div>

        <DisabledDeleteAccountButton title="Resolve your subscription before you can delete your account." />
      </div>
    </div>
  );
}
