import type { ReactNode } from 'react';
import { Icon } from '@yahoo/uds';
import { ChevronDown, MagnifyingGlass, Microphone, ThreeLinesSpread } from '@yahoo/uds-icons';

import yahooLogo from '../assets/yahoo-logo.svg';
import { PageFooter } from './PageFooter';
import { UserAvatar } from './UserAvatar';

const SUB_NAV_TABS = [
  'Overview',
  'Personal info',
  'Account security',
  'Privacy controls',
  'Recent activity',
  'Wallet',
  'Subscriptions',
] as const;

function GlobalHeader({ signedOut }: { signedOut?: boolean }) {
  return (
    <header className="bg-white border-b border-[#e8e8e8] w-full">
      <div className="flex items-center gap-4 px-6 py-3 max-w-[1440px] mx-auto">
        <img alt="Yahoo" src={yahooLogo} className="h-[26px] w-auto shrink-0" />

        <div className="flex flex-1 min-w-0 items-center max-w-[640px] mx-auto bg-[#f5f5f5] border border-[#e5e5e5] h-[44px] rounded-full pl-5 pr-1.5 gap-2">
          <p className="flex-1 min-w-0 text-[16px] text-[#6e7781] truncate">Search the web</p>
          <button
            type="button"
            aria-label="Voice search"
            className="flex items-center justify-center size-9 shrink-0 rounded-full hover:bg-black/[0.04]"
          >
            <Icon name={Microphone} size="sm" color="secondary" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Search"
            className="flex items-center justify-center size-9 shrink-0 rounded-full bg-[#6001d2] hover:bg-[#5200b8]"
          >
            <Icon name={MagnifyingGlass} size="sm" color="always/white" aria-hidden="true" />
          </button>
        </div>

        <nav className="hidden lg:flex items-center gap-5 shrink-0" aria-label="Yahoo properties">
          {['News', 'Finance', 'Sports'].map((label) => (
            <button
              key={label}
              type="button"
              className="text-[14px] font-medium text-[#232a31] hover:underline whitespace-nowrap"
            >
              {label}
            </button>
          ))}
          <button
            type="button"
            className="flex items-center gap-0.5 text-[14px] font-medium text-[#232a31] hover:underline whitespace-nowrap"
          >
            More
            <Icon name={ChevronDown} size="xs" color="primary" aria-hidden="true" />
          </button>
        </nav>

        <div className="shrink-0">
          {signedOut ? (
            <div className="border border-[#e0e4e9] rounded-full px-[18px] py-2">
              <span className="text-[14px] font-medium text-[#232a31]">Sign in</span>
            </div>
          ) : (
            <UserAvatar size={40} />
          )}
        </div>
      </div>
    </header>
  );
}

function SubNav() {
  return (
    <nav className="bg-white border-b border-[#e8e8e8] w-full" aria-label="Account settings">
      <div className="flex items-center gap-8 px-6 max-w-[1440px] mx-auto overflow-x-auto no-scrollbar">
        {SUB_NAV_TABS.map((tab) => {
          const isActive = tab === 'Privacy controls';
          return (
            <button
              key={tab}
              type="button"
              className={`shrink-0 py-4 text-[14px] leading-[20px] border-b-2 bg-transparent ${
                isActive
                  ? 'font-bold text-[#1d2228] border-[#1d2228]'
                  : 'font-medium text-[#5b636a] border-transparent hover:text-[#232a31]'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              {tab}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

function MobilePageHeader({ signedOut }: { signedOut?: boolean }) {
  return (
    <header className="bg-white flex items-center px-4 py-2 w-full h-12 border-b border-[#e8e8e8]">
      <div className="flex items-center gap-3 flex-1">
        <button type="button" aria-label="Menu" className="flex items-center justify-center size-8">
          <Icon name={ThreeLinesSpread} size="sm" color="primary" aria-hidden="true" />
        </button>
        <img alt="Yahoo" src={yahooLogo} className="h-5 w-auto shrink-0" />
      </div>
      <div className="flex items-center gap-4">
        <button type="button" aria-label="Search" className="flex items-center justify-center">
          <Icon name={MagnifyingGlass} size="sm" color="primary" aria-hidden="true" />
        </button>
        {signedOut ? (
          <div className="border border-[#e0e4e9] rounded-full px-3 py-1.5">
            <span className="text-xs font-medium text-[#232a31]">Sign in</span>
          </div>
        ) : (
          <UserAvatar size={32} />
        )}
      </div>
    </header>
  );
}

export function AccountPageShell({
  signedOut,
  isMobile = false,
  children,
}: {
  signedOut?: boolean;
  isMobile?: boolean;
  children: ReactNode;
}) {
  if (isMobile) {
    return (
      <div className="bg-white flex flex-col min-h-full">
        <MobilePageHeader signedOut={signedOut} />
        <SubNav />
        <div className="flex-1 px-4 py-5">{children}</div>
        <PageFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex flex-col">
      <GlobalHeader signedOut={signedOut} />
      <SubNav />
      <div className="flex-1 bg-white w-full">
        <div className="max-w-[1440px] mx-auto w-full px-6 py-10">{children}</div>
      </div>
      <PageFooter />
    </div>
  );
}
