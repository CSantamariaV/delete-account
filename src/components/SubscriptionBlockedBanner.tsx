/**
 * Inline subscription alert — spectrum sunset/2 background, orange/12 text (from delete-data).
 */
export function SubscriptionBlockedBanner() {
  return (
    <div className="w-full rounded-lg p-4 bg-sunset-2">
      <p className="text-[14px] font-bold leading-5 text-orange-12">
        You can&apos;t delete this account yet
      </p>
      <p className="mt-1 text-[13px] leading-[18px] text-orange-12">
        This account has an active subscription. Cancel it in{' '}
        <a href="#" className="font-medium underline text-orange-12 hover:opacity-90">
          Subscriptions
        </a>{' '}
        first. You can request account deletion 90 days after the paid term ends.
      </p>
    </div>
  );
}

/**
 * Non-blocking subscription notice — user has an active subscription but deletion is still allowed.
 */
export function SubscriptionInfoBanner() {
  return (
    <div className="w-full rounded-lg p-4 bg-brown-3">
      <p className="text-[14px] font-bold leading-5 text-orange-12">
        You have an active subscription.
      </p>
      <p className="mt-1 text-[13px] leading-[18px] text-orange-12">
        Your subscription will be cancelled when your account is deleted. You can still manage it
        in{' '}
        <a href="#" className="font-medium underline text-orange-12 hover:opacity-90">
          Subscriptions
        </a>
        .
      </p>
    </div>
  );
}
