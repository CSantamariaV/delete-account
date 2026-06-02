import { useRef, useState, type RefObject } from 'react';
import { Icon } from '@yahoo/uds';
import {
  Article,
  Bullseye,
  ChevronDown,
  ChevronRight,
  Cog,
  Cookies,
  DataBook,
  EmailVerification,
  Folder,
  Help,
  History,
  LocationMap,
  MagnifyingGlass,
  Microphone,
  PersonShield,
  SearchEnvelope,
  Shield,
  ThreeLinesSpread,
  Trash,
  Web,
} from '@yahoo/uds-icons';
import type { SvgIcon } from '@yahoo/uds-icons/types';

import yahooLogo from '../assets/yahoo-logo.svg';
import { PageFooter } from './PageFooter';
import { UserAvatar } from './UserAvatar';

type SectionKey = 'personalize' | 'manage' | 'activity';

const SUB_NAV_TABS = [
  'Overview',
  'Personal info',
  'Account security',
  'Privacy controls',
  'Recent activity',
  'Wallet',
  'Subscriptions',
] as const;

const SECTION_NAV: { key: SectionKey; label: string; icon: SvgIcon }[] = [
  { key: 'personalize', label: 'Personalize your experience', icon: Cog },
  { key: 'manage', label: 'Manage your information', icon: Folder },
  { key: 'activity', label: 'View your activity', icon: Web },
];

const PERSONALIZE_ITEMS: {
  icon: SvgIcon;
  title: string;
  desc: string;
  status: string;
}[] = [
  {
    icon: Shield,
    title: 'California privacy controls',
    desc: 'Controls and protected rights for residents of California.',
    status: 'Off',
  },
  {
    icon: SearchEnvelope,
    title: 'Automated email analysis',
    desc: 'Get smart features, personalized content and ads, and allow us to aggregate and share statistics about how our services are used.',
    status: 'Off',
  },
  {
    icon: LocationMap,
    title: 'Precise location information',
    desc: 'View more relevant articles, media, ads and other content across our services based on your location.',
    status: 'Off',
  },
  {
    icon: Article,
    title: 'Content based on your activity',
    desc: 'Get articles and media determined by your activity across our sites, apps and services.',
    status: 'Off',
  },
  {
    icon: Bullseye,
    title: 'Personalized ads',
    desc: 'Get relevant ads based on audience information from advertisers and your activity across our sites and other sites you visit and the apps and devices you use.',
    status: 'Off',
  },
];

const PERSONALIZE_ITEMS_SIGNED_OUT: {
  icon: SvgIcon;
  title: string;
  desc: string;
  status?: string;
}[] = [
  {
    icon: Cookies,
    title: 'Control how we and our partners use your personal data',
    desc: 'We provide you with controls to manage how we collect, use and share your personal data.',
  },
  {
    icon: History,
    title: 'Search and chat information',
    desc: 'Get more relevant experiences across our products and services based on what you search for, including in chat.',
    status: 'On',
  },
];

const MANAGE_ITEMS_SIGNED_IN = [
  {
    icon: EmailVerification,
    title: 'Manage your Yahoo marketing communications',
    desc: 'Decide which Yahoo marketing emails to receive in your inbox.',
  },
  {
    icon: PersonShield,
    title: 'Your privacy rights',
    desc: 'Learn more about your privacy rights in our (EU) Privacy Center.',
  },
  {
    icon: DataBook,
    title: 'Download and view your Yahoo data',
    desc: 'Request a download of the personal data we have collected about you.',
  },
  {
    icon: Trash,
    title: 'Delete your Yahoo account',
    desc: 'Request a deletion of your Yahoo data.',
  },
];

const MANAGE_ITEMS_SIGNED_OUT = [
  {
    icon: PersonShield,
    title: 'Your privacy rights',
    desc: 'Learn more about your privacy rights in our (EU) Privacy Center.',
  },
];

const ACTIVITY_ITEMS = [
  'Your account',
  'Subscriptions',
  'Interest categories',
  'Newsroom',
  'My Yahoo',
  'Yahoo Finance',
  'Yahoo Mail',
  'Yahoo Search',
  'Yahoo Sports',
];

interface PrivacyControlsPageProps {
  onControlCardClick?: () => void;
  onDeleteAccountClick?: () => void;
  signedOut?: boolean;
  isMobile?: boolean;
}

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
    <nav
      className="bg-white border-b border-[#e8e8e8] w-full"
      aria-label="Account settings"
    >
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

function SettingsRowList({
  items,
  onItemClick,
}: {
  items: { icon: SvgIcon; title: string; desc: string; status?: string }[];
  onItemClick?: (index: number) => void;
}) {
  return (
    <div className="border border-[#e0e4e9] rounded-lg overflow-hidden bg-white">
      {items.map((item, i) => (
        <button
          key={item.title}
          type="button"
          onClick={() => onItemClick?.(i)}
          className={`flex items-center w-full text-left px-6 py-6 gap-6 ${
            i > 0 ? 'border-t border-[#e0e4e9]' : ''
          }`}
        >
          <div className="size-10 rounded-full bg-[#f0f3f5] flex items-center justify-center shrink-0">
            <Icon name={item.icon} size="md" color="primary" aria-hidden="true" />
          </div>
          <div className="flex-1 min-w-0 flex flex-col gap-1">
            <p className="font-bold text-[16px] leading-6 text-[#1d2228]">{item.title}</p>
            <p className="text-[14px] leading-5 text-[#464e56]">{item.desc}</p>
          </div>
          <div className="flex items-center gap-6 shrink-0">
            {item.status && (
              <span
                className={`text-[12px] font-medium leading-4 rounded-sm px-1 py-0.5 ${
                  item.status === 'On'
                    ? 'bg-[#e1fddc] text-[#045e34]'
                    : 'text-[#5b636a]'
                }`}
              >
                {item.status}
              </span>
            )}
            <Icon name={ChevronRight} size="sm" color="secondary" aria-hidden="true" />
          </div>
        </button>
      ))}
    </div>
  );
}

function SectionHeading({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2 mb-6">
      <h2 className="text-[24px] font-bold text-[#1d2228] leading-7">{title}</h2>
      <Icon name={Help} size="sm" color="secondary" aria-hidden="true" />
    </div>
  );
}

function ActivityRowList({ items }: { items: string[] }) {
  return (
    <div className="border border-[#e0e4e9] rounded-lg overflow-hidden bg-white">
      {items.map((label, i) => (
        <button
          key={label}
          type="button"
          className={`flex items-center w-full text-left px-6 py-[15px] gap-6 ${
            i > 0 ? 'border-t border-[#e0e4e9]' : ''
          }`}
        >
          <span className="flex-1 text-[16px] font-normal text-[#232a31] leading-6">{label}</span>
          <Icon name={ChevronRight} size="sm" color="secondary" aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}

function PrivacySections({
  signedOut,
  personalizeRef,
  manageRef,
  activityRef,
  onControlCardClick,
  onDeleteAccountClick,
}: {
  signedOut?: boolean;
  personalizeRef: RefObject<HTMLElement | null>;
  manageRef: RefObject<HTMLElement | null>;
  activityRef: RefObject<HTMLElement | null>;
  onControlCardClick?: () => void;
  onDeleteAccountClick?: () => void;
}) {
  const personalizeItems = signedOut ? PERSONALIZE_ITEMS_SIGNED_OUT : PERSONALIZE_ITEMS;
  const manageItems = signedOut ? MANAGE_ITEMS_SIGNED_OUT : MANAGE_ITEMS_SIGNED_IN;

  return (
    <div className="flex flex-col gap-16">
      <section ref={personalizeRef} id="privacy-personalize" className="scroll-mt-8">
        <SectionHeading title="Personalize your experience" />
        <SettingsRowList
          items={personalizeItems}
          onItemClick={(i) => {
            if (i === 0) onControlCardClick?.();
          }}
        />
      </section>

      <section ref={manageRef} id="privacy-manage" className="scroll-mt-8">
        <SectionHeading title="Manage your information" />
        <SettingsRowList
          items={manageItems}
          onItemClick={(i) => {
            if (!signedOut && i === manageItems.length - 1) onDeleteAccountClick?.();
          }}
        />
      </section>

      {!signedOut && (
        <section ref={activityRef} id="privacy-activity" className="scroll-mt-8">
          <SectionHeading title="View your activity" />
          <ActivityRowList items={ACTIVITY_ITEMS} />
        </section>
      )}
    </div>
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

export function PrivacyControlsPage({
  onControlCardClick,
  onDeleteAccountClick,
  signedOut,
  isMobile = false,
}: PrivacyControlsPageProps) {
  const [activeSection, setActiveSection] = useState<SectionKey>('personalize');
  const personalizeRef = useRef<HTMLElement>(null);
  const manageRef = useRef<HTMLElement>(null);
  const activityRef = useRef<HTMLElement>(null);
  const sectionNav = signedOut
    ? SECTION_NAV.filter((item) => item.key !== 'activity')
    : SECTION_NAV;

  const scrollToSection = (key: SectionKey) => {
    setActiveSection(key);
    const target =
      key === 'personalize'
        ? personalizeRef.current
        : key === 'manage'
          ? manageRef.current
          : activityRef.current;
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (isMobile) {
    return (
      <div className="bg-white flex flex-col min-h-full">
        <MobilePageHeader signedOut={signedOut} />
        <SubNav />

        <div className="px-4 py-5 flex flex-col gap-5">
          <div>
            <h1 className="text-[22px] font-bold text-[#1d2228] leading-7">Privacy controls</h1>
            <p className="mt-2 text-[14px] leading-5 text-[#5b636a]">
              Understand how your information is collected and used, and choose what you&apos;d
              like to share.
            </p>
          </div>

          {signedOut && (
            <div className="bg-[#f0f3f5] rounded-lg p-3">
              <p className="text-[12px] leading-4 text-[#5b636a]">
                Privacy settings will only apply to this browser or app.{' '}
                <a href="#" className="text-[#6001d2] underline">
                  Sign in
                </a>{' '}
                to apply them to your account.
              </p>
            </div>
          )}

          <div className="flex flex-col gap-1 border-b border-[#e0e4e9] pb-3">
            {sectionNav.map((item) => {
              const isActive = item.key === activeSection;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => scrollToSection(item.key)}
                  className={`flex items-center gap-3 py-2.5 text-left rounded-md ${
                    isActive ? 'font-bold text-[#1d2228]' : 'font-medium text-[#5b636a]'
                  }`}
                >
                  {isActive && (
                    <span className="w-0.5 h-5 bg-[#6001d2] rounded-full shrink-0 -ml-1" />
                  )}
                  <Icon name={item.icon} size="sm" color="primary" aria-hidden="true" />
                  <span className="text-[14px] leading-5">{item.label}</span>
                </button>
              );
            })}
          </div>

          <PrivacySections
            signedOut={signedOut}
            personalizeRef={personalizeRef}
            manageRef={manageRef}
            activityRef={activityRef}
            onControlCardClick={onControlCardClick}
            onDeleteAccountClick={onDeleteAccountClick}
          />
        </div>

        <PageFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex flex-col">
      <GlobalHeader signedOut={signedOut} />
      <SubNav />

      <div className="flex-1 bg-white w-full">
        <div className="max-w-[1440px] mx-auto w-full px-6 py-10">
        <div className="flex gap-16">
          <aside className="w-[280px] shrink-0">
            <h1 className="text-[32px] font-bold text-[#1d2228] leading-9">Privacy controls</h1>
            <p className="mt-3 text-[14px] leading-5 text-[#5b636a]">
              Understand how your information is collected and used, and choose what you&apos;d
              like to share.
            </p>

            {signedOut && (
              <div className="mt-6 bg-[#f0f3f5] rounded-lg p-4">
                <p className="text-[14px] leading-[18px] text-[#5b636a]">
                  Privacy settings will only apply to this browser or app.{' '}
                  <a href="#" className="text-[#6001d2] underline">
                    Sign in
                  </a>{' '}
                  to apply them to your account.
                </p>
              </div>
            )}

            <nav className="mt-8 flex flex-col gap-1" aria-label="Privacy sections">
              {sectionNav.map((item) => {
                const isActive = item.key === activeSection;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => scrollToSection(item.key)}
                    className={`relative flex items-center gap-3 py-3 pr-3 text-left rounded-md w-full ${
                      isActive ? 'font-bold text-[#1d2228]' : 'font-medium text-[#5b636a] hover:text-[#232a31]'
                    }`}
                  >
                    {isActive && (
                      <span
                        className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-[#6001d2] rounded-full"
                        aria-hidden="true"
                      />
                    )}
                    <Icon
                      name={item.icon}
                      size="sm"
                      className={`ml-4 shrink-0 ${isActive ? '!text-[#1d2228]' : ''}`}
                      color={isActive ? undefined : 'secondary'}
                      aria-hidden="true"
                    />
                    <span className="text-[16px] leading-6">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          <main className="flex-1 min-w-0 max-w-[760px] pt-1">
            <PrivacySections
              signedOut={signedOut}
              personalizeRef={personalizeRef}
              manageRef={manageRef}
              activityRef={activityRef}
              onControlCardClick={onControlCardClick}
              onDeleteAccountClick={onDeleteAccountClick}
            />
          </main>
        </div>
        </div>
      </div>

      <PageFooter />
    </div>
  );
}
