/**
 * A06 — Account scheduled for deletion (Figma 3640:24404).
 * Shown after the user completes the confirm-deletion modal.
 */
export function AccountDeletionScheduledConfirmation() {
  return (
    <div className="max-w-[48rem] w-full flex flex-col gap-11">
      <div className="flex flex-col gap-4">
        <h1 className="text-[40px] font-bold leading-[44px] text-[#141414]">
          Account scheduled for deletion
        </h1>

        <div className="flex flex-col gap-6">
          <p className="text-[16px] leading-5 text-[#141414]">
            Your account has been deactivated and will be permanently deleted in 30 days.
          </p>

          <div className="w-full rounded-lg p-4 bg-orange-1">
            <p className="text-[14px] leading-5 text-orange-10">
              If you sign in to this account while it&apos;s deactivated, your deletion request
              will be canceled.
            </p>
          </div>
        </div>
      </div>

      <p className="text-[16px] leading-5 text-[#141414]">
        You can sign in with a different account or{' '}
        <a href="#" className="underline text-[#141414] hover:text-[#6001d2]">
          create a new one
        </a>
        .
      </p>
    </div>
  );
}
