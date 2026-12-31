import { LinkButton } from '@workspace/ds/link-button';
import { Text } from '@workspace/ds/text';

/** The consent notice shown under a panel whose action creates or opens an account. */
export function AuthTerms(): React.ReactElement {
  return (
    <Text variant="body-sm" emphasis="subtle" align="center">
      {'By clicking continue, you agree to our '}
      <LinkButton href="#" tone="base" emphasis="control-subtle" underline="always">Terms of Service</LinkButton>
      {' and '}
      <LinkButton href="#" tone="base" emphasis="control-subtle" underline="always">Privacy Policy</LinkButton>
      .
    </Text>
  );
}
