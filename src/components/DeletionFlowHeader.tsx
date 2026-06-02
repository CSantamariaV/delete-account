import { AvatarText, Box, Link, Pressable } from '@yahoo/uds';

import yahooLogo from '../assets/yahoo-logo.svg';

export type DeletionFlowHeaderProps = {
  /** Initials on the signed-in avatar (Figma 3688:9177). */
  userInitials?: string;
};

/**
 * Full-width WCS masthead — Figma node 3688:9177 (Desktop 1440 – 1024).
 * Yahoo logo left, signed-in profile right. Used on layer-2 deletion flow pages.
 */
export function DeletionFlowHeader({ userInitials = 'J' }: DeletionFlowHeaderProps) {
  return (
    <Box
      as="header"
      display="flex"
      flexDirection="row"
      alignItems="center"
      justifyContent="space-between"
      width="full"
      backgroundColor="primary"
      borderBottomWidth="thin"
      borderBottomColor="secondary"
      className="w-full px-14 py-3 min-h-16"
    >
      <Link
        href="https://www.yahoo.com"
        variant="primary"
        className="block shrink-0"
        aria-label="Yahoo home"
      >
        <img
          src={yahooLogo}
          alt="Yahoo"
          width={143}
          height={40}
          className="block h-10 w-auto"
        />
      </Link>

      <Pressable
        type="button"
        aria-label="Account menu"
        display="flex"
        alignItems="center"
        justifyContent="center"
        borderRadius="full"
        className="shrink-0 size-10 rounded-full border-2 border-[#a981e9] bg-[#ebe5ff]"
      >
        <AvatarText initials={userInitials} size="sm" variant="secondary" alt="" />
      </Pressable>
    </Box>
  );
}
