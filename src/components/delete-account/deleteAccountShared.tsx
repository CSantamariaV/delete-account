import type { ReactNode } from 'react';
import { Button, Icon, Input } from '@yahoo/uds';
import { ArrowLeft, Cross } from '@yahoo/uds-icons';

export const DELETE_CTA_COLOR = '#d30d2e';
export const MODAL_ACCOUNT_USERNAME = 'janedoe123@yahoo.com';

const linkClass = 'text-[#6001d2] underline font-medium';
const bodyClass = 'text-[14px] leading-5 text-[#1d2228]';

export type ChecklistRow = {
  emoji: string;
  body: ReactNode;
};

/** Full “before you continue” list — delete-data DeleteAccountPrototype. */
export const beforeYouContinueRows: ChecklistRow[] = [
  {
    emoji: '💳',
    body: (
      <p className={bodyClass}>
        View and manage any active paid services in{' '}
        <a href="#" className={linkClass}>
          Subscriptions
        </a>
        . Note that you can only delete your account if it has no remaining balance and it has
        been 90 days since the end of the paid term for any canceled subscriptions.
      </p>
    ),
  },
  {
    emoji: '✨',
    body: (
      <p className={bodyClass}>
        Withdraw $12.34 from your{' '}
        <a
          href="https://sports.yahoo.com/dailyfantasy/account/profile"
          className={linkClass}
        >
          Fantasy Sports wallet
        </a>
        . After deletion, you won&apos;t be able to access these funds.
      </p>
    ),
  },
  {
    emoji: '📧',
    body: (
      <p className={bodyClass}>
        Check for important messages or information in Mail that you want to keep. You may want to
        forward some messages to another email address or save certain attachments to your computer.
        If you want, you can download your emails by following the instructions in this{' '}
        <a
          href="https://help.yahoo.com/kb/download-email-yahoo-mail-third-party-sln28681.html"
          className={linkClass}
        >
          help article
        </a>
        .
      </p>
    ),
  },
  {
    emoji: '📁',
    body: (
      <p className={bodyClass}>
        You can request a copy of the personal data we have for your account in your{' '}
        <a href="#" className={linkClass}>
          privacy controls
        </a>
        . You will need to wait until you receive your file before deleting your account.
      </p>
    ),
  },
];

/** Subscription blocked — hide subscriptions row. */
export const subscriptionBlockedRows = beforeYouContinueRows.slice(1);

/** Wallet soft-block — mail + privacy rows only. */
export const walletBlockedRows = beforeYouContinueRows.slice(2);

/**
 * Active sub + wallet variant — subscriptions row without the 90-day blocking note,
 * since deletion is not blocked in this state.
 */
export const beforeYouContinueRowsActive: ChecklistRow[] = [
  {
    emoji: '💳',
    body: (
      <p className="text-[14px] leading-5 text-[#1d2228]">
        View and manage any active paid services in{' '}
        <a href="#" className="text-[#6001d2] underline font-medium">
          Subscriptions
        </a>
        . Your subscription will be cancelled when your account is deleted.
      </p>
    ),
  },
  ...beforeYouContinueRows.slice(1),
];

const WHAT_HAPPENS_NEXT = [
  {
    title: 'Your account is immediately deactivated.',
    description:
      'You stop receiving emails to your Yahoo Mail mailbox. People who email you may receive a bounce-back message.',
  },
  {
    title: 'We schedule your account for deletion.',
    description:
      'We wait [30] days for security purposes in case the request wasn\u2019t made by you.',
  },
  {
    title: 'We notify you.',
    description: (
      <p className="text-[13px] leading-[18px] text-[#5b636a]">
        We&apos;ll send a confirmation email to your backup email{' '}
        <span className="font-semibold text-[#464e56]">[email@emailaddress.com]</span> when your
        account is scheduled for deletion. To change this address, go to{' '}
        <a href="https://login.yahoo.com/myaccount/security" className={linkClass}>
          Ways of signing in
        </a>
        .
      </p>
    ),
  },
  {
    title: 'After [30] days, your account is permanently deleted.',
    description: (
      <p className="text-[13px] leading-[18px] text-[#5b636a]">
        We delete or anonymize your account data and settings. View details in our{' '}
        <a href="#" className={linkClass}>
          Privacy Policy
        </a>
        .
      </p>
    ),
  },
];

function ChecklistRowItem({
  row,
  indentStart,
}: {
  row: ChecklistRow;
  indentStart?: boolean;
}) {
  return (
    <li
      className={`flex flex-row items-center min-h-20 gap-11 list-none ${
        indentStart ? 'pl-8' : ''
      }`}
    >
      <span className="text-[2rem] leading-none shrink-0" aria-hidden="true">
        {row.emoji}
      </span>
      <div className="flex-1 min-w-0">{row.body}</div>
    </li>
  );
}

export function ChecklistSection({
  rows,
  dividerAfterIndex,
}: {
  rows: ChecklistRow[];
  /** Insert a divider after this many rows (delete-data full-flow pattern). */
  dividerAfterIndex?: number;
}) {
  const showDivider =
    dividerAfterIndex !== undefined &&
    rows.length > dividerAfterIndex &&
    dividerAfterIndex > 0;

  if (!showDivider) {
    return (
      <ul className="flex flex-col gap-3 list-none m-0 p-0">
        {rows.map((row, index) => (
          <ChecklistRowItem key={`${row.emoji}-${index}`} row={row} />
        ))}
      </ul>
    );
  }

  const topRows = rows.slice(0, dividerAfterIndex);
  const bottomRows = rows.slice(dividerAfterIndex);

  return (
    <ul className="flex flex-col gap-3 list-none m-0 p-0">
      {topRows.map((row, index) => (
        <ChecklistRowItem key={`${row.emoji}-${index}`} row={row} />
      ))}
      <li className="list-none py-0" aria-hidden="true">
        <hr className="border-0 border-t border-[#e0e4e9] m-0" />
      </li>
      {bottomRows.map((row, index) => (
        <ChecklistRowItem
          key={`${row.emoji}-${index + dividerAfterIndex}`}
          row={row}
        />
      ))}
    </ul>
  );
}

export function BeforeYouContinueSection({
  rows,
  dividerAfterIndex,
}: {
  rows: ChecklistRow[];
  dividerAfterIndex?: number;
}) {
  return (
    <section className="flex flex-col gap-6">
      <h2 className="text-[24px] font-bold leading-7 text-[#1d2228]">Before you continue</h2>
      <ChecklistSection rows={rows} dividerAfterIndex={dividerAfterIndex} />
    </section>
  );
}

export function WhatHappensNextSection() {
  return (
    <section className="flex flex-col gap-6">
      <h2 className="text-[24px] font-bold leading-7 text-[#1d2228]">What happens next</h2>
      <div className="flex flex-col gap-6">
        {WHAT_HAPPENS_NEXT.map((row, index) => (
          <div key={row.title} className="flex flex-col gap-2">
            <div className="flex gap-1 items-start">
              <span className="text-[20px] font-bold leading-6 text-[#1d2228] shrink-0 whitespace-nowrap">
                {index + 1}.
              </span>
              <span className="text-[20px] font-bold leading-6 text-[#1d2228] flex-1 min-w-0">
                {row.title}
              </span>
            </div>
            <div className="pl-8">
              {typeof row.description === 'string' ? (
                <p className="text-[13px] leading-[18px] text-[#5b636a]">{row.description}</p>
              ) : (
                row.description
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const TIMELINE_STEPS = [
  {
    timeLabel: 'TODAY',
    title: 'Account deactivated',
    description:
      'You stop receiving emails. People who email you may get a bounce-back message.',
  },
  {
    timeLabel: '30 DAYS',
    title: 'Scheduled for deletion',
    description: "We wait 30 days in case this request wasn't made by you.",
  },
  {
    timeLabel: 'AFTER 30 DAYS',
    title: 'Permanently deleted',
    description: (
      <>
        We delete or anonymize your data. See our{' '}
        <a href="#" className={linkClass}>
          Privacy Policy
        </a>
        .
      </>
    ),
  },
];

export function WhatHappensNextTimeline() {
  return (
    <section>
      <div className="border border-[#e0e4e9] rounded-2xl bg-white px-8 pt-8 pb-10">
        <h2 className="text-[24px] font-bold leading-7 text-[#1d2228] mb-8">
          What happens next
        </h2>

        <div className="relative flex">
          {/* Connecting line between first and last dot */}
          <div
            className="absolute h-px bg-[#d4d8dc]"
            style={{ top: 'calc(1.5rem + 6px)', left: '16.67%', right: '16.67%' }}
            aria-hidden="true"
          />

          {TIMELINE_STEPS.map((step) => (
            <div key={step.timeLabel} className="flex-1 flex flex-col items-center gap-3 px-4">
              <span className="text-[11px] font-semibold tracking-widest uppercase text-[#5b636a]">
                {step.timeLabel}
              </span>
              <div className="relative z-10 w-3 h-3 rounded-full bg-[#1d2228] shrink-0" />
              <p className="text-[18px] font-bold leading-6 text-[#1d2228] text-center">
                {step.title}
              </p>
              <p className="text-[13px] leading-5 text-[#5b636a] text-center">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BackToPrivacyControlsButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#232a31] hover:text-[#6001d2] transition-colors"
    >
      <Icon name={ArrowLeft} size="sm" color="primary" aria-hidden="true" />
      Back to Privacy controls
    </button>
  );
}

export function DeleteAccountPageTitle() {
  return (
    <div className="mt-6 flex flex-col gap-2">
      <h1
        id="delete-account-modal-title"
        className="text-[32px] font-bold leading-9 text-[#1d2228]"
      >
        Request to delete your account data
      </h1>
      <p className="text-[14px] leading-5 text-[#1d2228]">
        Deleting your account is permanent. Review this information before you continue.
      </p>
    </div>
  );
}

export function DisabledDeleteAccountButton({
  title = 'Resolve your subscription before you can delete your account.',
}: {
  title?: string;
}) {
  return (
    <div className="flex justify-center pt-10">
      <button
        type="button"
        disabled
        title={title}
        className="min-w-[28rem] max-w-full h-14 px-8 rounded-full text-[18px] font-semibold text-white opacity-20 cursor-not-allowed"
        style={{ backgroundColor: DELETE_CTA_COLOR }}
      >
        Delete account
      </button>
    </div>
  );
}

export function DeleteAccountButton({ onClick }: { onClick: () => void }) {
  return (
    <div className="flex justify-center pt-10">
      <button
        type="button"
        onClick={onClick}
        className="w-full max-w-[25rem] h-14 px-8 rounded-full text-[18px] font-semibold text-white hover:opacity-90 transition-opacity"
        style={{ backgroundColor: DELETE_CTA_COLOR }}
      >
        Delete account
      </button>
    </div>
  );
}

export function DeleteAccountConfirmModal({
  open,
  deleteConfirmInput,
  onDeleteConfirmInputChange,
  onCancel,
  onConfirm,
  warningContent,
}: {
  open: boolean;
  deleteConfirmInput: string;
  onDeleteConfirmInputChange: (value: string) => void;
  onCancel: () => void;
  onConfirm: () => void;
  warningContent?: ReactNode;
}) {
  if (!open) return null;

  const isConfirmEnabled =
    deleteConfirmInput.trim().toLowerCase() === MODAL_ACCOUNT_USERNAME.toLowerCase();

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[max(2rem,min(15vh,120px))] px-4"
      role="presentation"
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/40"
        aria-label="Close dialog"
        onClick={onCancel}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-deletion-title"
        className="relative w-full max-w-[600px] bg-white rounded-xl border border-[#e0e4e9] shadow-xl overflow-hidden"
      >
        <div className="flex justify-end p-2">
          <button
            type="button"
            onClick={onCancel}
            className="flex items-center justify-center size-10 rounded-full hover:bg-[#f5f8fa]"
            aria-label="Close"
          >
            <Icon name={Cross} size="sm" color="primary" aria-hidden="true" />
          </button>
        </div>
        <div className="px-9 pb-14 flex flex-col gap-8">
          <h2
            id="confirm-deletion-title"
            className="text-[32px] font-bold leading-9 text-[#1d2228]"
          >
            Confirm your Request
          </h2>
          <div className="flex flex-col gap-3">
            {warningContent ?? (
              <p className="text-[18px] leading-7 text-[#1d2228]">
                Before you go, make sure your subscriptions are canceled and the (grace period) has
                expired.
              </p>
            )}
            <p className="text-[18px] leading-7 text-[#1d2228]">
              Once you&apos;re ready — you&apos;re about to delete the account with the username{' '}
              <span className="font-bold">{MODAL_ACCOUNT_USERNAME}</span>. To complete your
              request, type this username in the provided field.
            </p>
            <Input
              width="full"
              size="md"
              value={deleteConfirmInput}
              onChange={(e) => onDeleteConfirmInputChange(e.target.value)}
              placeholder="Enter the account you're requesting to delete."
              aria-label="Enter the account you are requesting to delete"
            />
          </div>
          <div className="flex flex-wrap justify-end gap-4">
            <Button
              type="button"
              variant="tertiary"
              size="md"
              onClick={onCancel}
              className="shrink-0 rounded-full"
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="primary"
              size="md"
              disabled={!isConfirmEnabled}
              onClick={onConfirm}
              className="shrink-0 rounded-full"
            >
              Continue
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
