import { Box, HStack, Icon, Link, Text } from '@yahoo/uds';
import { QuestionBubble, StatePrivacyControls } from '@yahoo/uds-icons';

/**
 * Full-width footer matching data-download browsing / delete flows.
 */
export function PageFooter() {
  return (
    <Box
      as="footer"
      display="block"
      width="full"
      backgroundColor="secondary"
      spacingVertical="6"
      spacingHorizontal="6"
      borderTopWidth="thin"
      borderTopColor="secondary"
      className="shrink-0 mt-auto"
    >
      <HStack
        width="full"
        alignItems="center"
        justifyContent="space-between"
        flexWrap="wrap"
        columnGap="4"
        rowGap="4"
        className="mx-auto w-full max-w-[80rem]"
      >
        <HStack
          gap="5"
          alignItems="center"
          justifyContent="flex-start"
          flexWrap="wrap"
        >
          <HStack gap="1" alignItems="center" flexWrap="wrap">
            <Link href="#" variant="secondary" textVariant="ui5">
              Terms
            </Link>
            <Text as="span" variant="ui5" color="secondary">
              {' '}
              and{' '}
            </Text>
            <Link href="#" variant="secondary" textVariant="ui5">
              Privacy Policy
            </Link>
          </HStack>
          <HStack gap="1" alignItems="center" justifyContent="flex-start">
            <Link href="#" variant="secondary" textVariant="ui5">
              Your Privacy Choices
            </Link>
            <Icon
              name={StatePrivacyControls}
              variant="outline"
              size="xs"
              color="info"
              aria-hidden
            />
          </HStack>
          <Link href="#" variant="secondary" textVariant="ui5">
            CA Privacy Notice
          </Link>
        </HStack>
        <HStack gap="2" alignItems="center" justifyContent="flex-end">
          <Link href="#" variant="secondary" textVariant="ui5">
            Help
          </Link>
          <Icon
            name={QuestionBubble}
            variant="outline"
            size="sm"
            color="secondary"
            aria-hidden
          />
        </HStack>
      </HStack>
    </Box>
  );
}
