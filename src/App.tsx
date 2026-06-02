import { useState } from 'react';
import { Icon } from '@yahoo/uds';
import { Desktop, MobilePhone, Refresh } from '@yahoo/uds-icons';
import { DeleteAccountRequestPage } from './components/delete-account/DeleteAccountRequestPage';
import { DeleteAccountSubscriptionBlockedPage } from './components/delete-account/DeleteAccountSubscriptionBlockedPage';
import { DeleteAccountWalletBlockedPage } from './components/delete-account/DeleteAccountWalletBlockedPage';
import { PrivacyControlsBlockedModalPage } from './components/PrivacyControlsBlockedModalPage';
import { PrivacyControlsPage } from './components/PrivacyControlsPage';
import { PhoneMockup } from './components/PhoneMockup';

type PrototypeScreen =
  | 'privacy-controls'
  | 'blocked-modal'
  | 'delete-request'
  | 'wallet-blocked'
  | 'subscription-blocked';

const TOP_TOGGLE_OPTIONS: { value: PrototypeScreen; label: string }[] = [
  { value: 'privacy-controls', label: 'Privacy controls' },
  { value: 'blocked-modal', label: 'Blocked · modal' },
  { value: 'delete-request', label: 'Not blocked' },
  { value: 'wallet-blocked', label: 'Wallet · funds' },
  { value: 'subscription-blocked', label: 'Blocked · L2' },
];

export default function App() {
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [prototypeScreen, setPrototypeScreen] = useState<PrototypeScreen>('privacy-controls');
  const isMobile = viewMode === 'mobile';

  const screen =
    prototypeScreen === 'subscription-blocked' ? (
      <DeleteAccountSubscriptionBlockedPage
        isMobile={isMobile}
        onBackToPrivacyControls={() => setPrototypeScreen('privacy-controls')}
      />
    ) : prototypeScreen === 'wallet-blocked' ? (
      <DeleteAccountWalletBlockedPage
        isMobile={isMobile}
        onBackToPrivacyControls={() => setPrototypeScreen('privacy-controls')}
      />
    ) : prototypeScreen === 'blocked-modal' ? (
      <PrivacyControlsBlockedModalPage isMobile={isMobile} />
    ) : prototypeScreen === 'delete-request' ? (
      <DeleteAccountRequestPage
        isMobile={isMobile}
        onBackToPrivacyControls={() => setPrototypeScreen('privacy-controls')}
      />
    ) : (
      <PrivacyControlsPage
        isMobile={isMobile}
        onDeleteAccountClick={() => setPrototypeScreen('delete-request')}
      />
    );

  return (
    <div className="relative min-h-screen pt-[52px]">
      <div className="fixed top-0 left-0 right-0 z-40 bg-[#f6f8f9] border-b border-[#e3e3e3] px-4 py-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-center sm:gap-3">
        <div className="flex items-center justify-center gap-2 shrink-0">
          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#ede9fe] text-[#6d28d9]">
            Privacy Team
          </span>
        </div>

        <div
          className="flex items-center justify-center flex-wrap gap-1"
          role="group"
          aria-label="Prototype screen"
        >
          {TOP_TOGGLE_OPTIONS.map((option) => {
            const isActive = prototypeScreen === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => setPrototypeScreen(option.value)}
                aria-pressed={isActive}
                className={`px-3 py-1.5 rounded-full text-[12px] font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-[#1d1d1f] text-white'
                    : 'bg-white text-[#5b636a] border border-[#e3e3e3] hover:text-[#232a31]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {isMobile ? (
        <PhoneMockup screenKey={prototypeScreen}>{screen}</PhoneMockup>
      ) : (
        screen
      )}

      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        <button
          type="button"
          onClick={() => setPrototypeScreen('privacy-controls')}
          className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg border-2 border-[#1d1d1f] hover:bg-gray-50 transition-colors"
          aria-label="Reset prototype"
        >
          <Icon name={Refresh} size="md" className="!text-[#1d1d1f]" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => setViewMode(isMobile ? 'desktop' : 'mobile')}
          className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg border-2 transition-colors ${
            isMobile
              ? 'bg-[#1d1d1f] border-[#1d1d1f] hover:bg-[#333]'
              : 'bg-white border-[#1d1d1f] hover:bg-gray-50'
          }`}
          aria-label={isMobile ? 'Switch to desktop view' : 'Switch to mobile view'}
        >
          <Icon
            name={isMobile ? Desktop : MobilePhone}
            size="md"
            className={isMobile ? '!text-white' : '!text-[#1d1d1f]'}
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  );
}
