import { Box } from '@workspace/ds/box';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

type AuthPanelProps = {
  title: string;
  description: string;
  children: React.ReactNode;
  /** Links to the neighbouring auth pages, shown under the form. */
  footer?: React.ReactNode;
};

/** The frame every auth page shares: a bordered surface with a centered heading, the form and an optional footer. */
export function AuthPanel({ title, description, children, footer }: AuthPanelProps): React.ReactElement {
  return (
    <Box tone="base" emphasis="surface" bordered radius="lg" p="xl" shadow="resting" width="full" maxWidth="xl">
      <Stack gap="xl">
        <Stack gap="xs" align="center">
          <Text render={<h1 />} variant="title-md" align="center">{title}</Text>
          <Text variant="body" emphasis="subtle" align="center">{description}</Text>
        </Stack>
        {children}
        {footer && (
          <Text variant="body-sm" emphasis="subtle" align="center">{footer}</Text>
        )}
      </Stack>
    </Box>
  );
}
