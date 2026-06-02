type ActivePage = 'overview' | 'personal' | 'security' | 'wallet' | 'subscriptions' | 'privacy' | 'pay-or-ok' | 'following';

const NAV_ITEMS: { label: string; key: ActivePage }[] = [
  { label: 'Overview', key: 'overview' },
  { label: 'Personal settings', key: 'personal' },
  { label: 'Security', key: 'security' },
  { label: 'Wallet', key: 'wallet' },
  { label: 'Subscriptions', key: 'subscriptions' },
  { label: 'Privacy controls', key: 'privacy' },
  { label: 'Pay or OK', key: 'pay-or-ok' },
  { label: 'Following', key: 'following' },
];

interface MobileSettingsNavProps {
  activePage: ActivePage;
}

export function MobileSettingsNav({ activePage }: MobileSettingsNavProps) {
  return (
    <div className="flex items-center gap-[20px] overflow-x-auto no-scrollbar px-[16px] py-[8px] border-b border-[#e0e4e9]">
      {NAV_ITEMS.map((item) => {
        const isActive = item.key === activePage;
        return (
          <button
            key={item.key}
            className={`shrink-0 py-[4px] text-[14px] leading-[18px] whitespace-nowrap bg-transparent border-none p-0 cursor-pointer ${
              isActive
                ? 'font-bold text-[#232a31]'
                : 'text-[#5b636a]'
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
