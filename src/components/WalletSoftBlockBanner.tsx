/**
 * Fantasy wallet soft-block — Figma 3564:18742 (brown/3 background, orange/12 text).
 * From delete-data BlockedSubscriptionPrototype.
 */
export function WalletSoftBlockBanner() {
  return (
    <div className="w-full rounded-lg p-4 bg-brown-3">
      <p className="text-[14px] font-bold leading-5 text-orange-12">
        You have funds in your Fantasy Sports wallet.
      </p>
      <p className="mt-1 text-[13px] leading-[18px] text-orange-12">
        After deletion, you won&apos;t be able to access these funds.{' '}
        <a
          href="https://sports.yahoo.com/dailyfantasy/account/profile"
          className="font-medium underline text-orange-12 hover:opacity-90 shrink-0"
        >
          Withdraw funds
        </a>
      </p>
    </div>
  );
}
