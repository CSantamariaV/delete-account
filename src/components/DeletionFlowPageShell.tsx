import type { ReactNode } from 'react';

import { DeletionFlowHeader } from './DeletionFlowHeader';
import { PageFooter } from './PageFooter';

/**
 * Layer-2 deletion flow chrome: full-width Figma masthead (3688:9177) + page body + footer.
 * Does not include account-settings sub-nav or web search header.
 */
export function DeletionFlowPageShell({
  children,
  userInitials = 'J',
  isMobile = false,
}: {
  children: ReactNode;
  userInitials?: string;
  isMobile?: boolean;
}) {
  if (isMobile) {
    return (
      <div className="bg-white flex flex-col min-h-full">
        <DeletionFlowHeader userInitials={userInitials} />
        <div className="flex-1 px-4 py-5">{children}</div>
        <PageFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex flex-col">
      <DeletionFlowHeader userInitials={userInitials} />
      <div className="flex-1 bg-white w-full">
        <div className="max-w-[1440px] mx-auto w-full px-6 py-10">{children}</div>
      </div>
      <PageFooter />
    </div>
  );
}
