import { useState } from 'react';
import { ChipToggle, HStack, Icon } from '@yahoo/uds';
import { Desktop, MobilePhone, Refresh } from '@yahoo/uds-icons';
import { DeleteAccountRequestPage } from './components/delete-account/DeleteAccountRequestPage';
import { DeleteAccountRequestPageActive } from './components/delete-account/DeleteAccountRequestPageActive';
import { DeleteAccountRequestPageV2 } from './components/delete-account/DeleteAccountRequestPageV2';
import { DeleteAccountSubscriptionBlockedPage } from './components/delete-account/DeleteAccountSubscriptionBlockedPage';
import { DeleteAccountWalletBlockedPage } from './components/delete-account/DeleteAccountWalletBlockedPage';
import { PrivacyControlsBlockedModalPage } from './components/PrivacyControlsBlockedModalPage';
import { PrivacyControlsPage } from './components/PrivacyControlsPage';
import { PhoneMockup } from './components/PhoneMockup';

type PrototypeScreen =
  | 'privacy-controls'
  | 'blocked-modal'
  | 'delete-request'
  | 'delete-request-v2'
  | 'delete-request-active'
  | 'wallet-blocked'
  | 'subscription-blocked';

const SCREEN_OPTIONS: { value: PrototypeScreen; label: string }[] = [
  { value: 'privacy-controls', label: 'Privacy controls' },
  { value: 'blocked-modal', label: 'Blocked · modal' },
  { value: 'delete-request', label: 'Not blocked' },
  { value: 'delete-request-v2', label: 'Not blocked · v2' },
  { value: 'delete-request-active', label: 'Sub + wallet' },
  { value: 'wallet-blocked', label: 'Wallet · funds' },
  { value: 'subscription-blocked', label: 'Blocked · L2' },
];

const VIEW_OPTIONS = [
  { value: 'web' as const, label: 'Web', icon: Desktop },
  { value: 'mobile' as const, label: 'Mobile', icon: MobilePhone },
];

export default function App() {
  const [viewMode, setViewMode] = useState<'web' | 'mobile'>('web');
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
    ) : prototypeScreen === 'delete-request-v2' ? (
      <DeleteAccountRequestPageV2
        isMobile={isMobile}
        onBackToPrivacyControls={() => setPrototypeScreen('privacy-controls')}
      />
    ) : prototypeScreen === 'delete-request-active' ? (
      <DeleteAccountRequestPageActive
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
      <div className="fixed top-0 left-0 right-0 z-40 bg-[#f6f8f9] border-b border-[#e3e3e3] px-4 h-[52px] flex items-center gap-3">
        <span className="text-[13px] font-semibold text-[#1d2228] shrink-0">Privacy Controls</span>

        <div className="flex-1" />

        <HStack gap="2" alignItems="center" role="group" aria-label="Prototype screen">
          {SCREEN_OPTIONS.map((option) => (
            <ChipToggle
              key={option.value}
              size="sm"
              isToggled={prototypeScreen === option.value}
              onToggle={() => setPrototypeScreen(option.value)}
              className="shrink-0 !text-[11px]"
            >
              {option.label}
            </ChipToggle>
          ))}
        </HStack>

        <div className="w-px h-5 bg-[#e3e3e3] shrink-0" aria-hidden="true" />

        <HStack gap="2" alignItems="center" role="group" aria-label="View mode">
          {VIEW_OPTIONS.map(({ value, label, icon }) => (
            <ChipToggle
              key={value}
              size="sm"
              isToggled={viewMode === value}
              onToggle={() => setViewMode(value)}
              startIcon={icon}
              className="shrink-0 !text-[11px]"
            >
              {label}
            </ChipToggle>
          ))}
        </HStack>
      </div>

      {isMobile ? (
        <PhoneMockup screenKey={prototypeScreen}>{screen}</PhoneMockup>
      ) : (
        screen
      )}

      <div className="fixed bottom-6 right-6 z-50">
        <button
          type="button"
          onClick={() => setPrototypeScreen('privacy-controls')}
          className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg border-2 border-[#1d1d1f] hover:bg-gray-50 transition-colors"
          aria-label="Reset prototype"
        >
          <Icon name={Refresh} size="md" className="!text-[#1d1d1f]" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
