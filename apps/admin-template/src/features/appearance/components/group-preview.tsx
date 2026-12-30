import { Banner } from '@workspace/ds/banner';
import { Box } from '@workspace/ds/box';
import { Button } from '@workspace/ds/button';
import { Icon } from '@workspace/ds/icon';
import { Input } from '@workspace/ds/input';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import { useTheme } from '@workspace/ds/theme-provider';

import { type GroupId, hasWeakFocusRing } from '../model/settings';

/** A sample of what a group changes that the page behind the panel may not show. */
export function GroupPreview({ group }: Readonly<{ group: GroupId }>): React.JSX.Element | null {
  const { appearance } = useTheme();

  if (group === 'type') {
    return (
      <Box bordered radius="md" p="md">
        <Stack gap="xs">
          <Text variant="title-sm">Heading sample</Text>
          <Text variant="body">Content sample 0123</Text>
          <Text variant="code">const total = 0;</Text>
        </Stack>
      </Box>
    );
  }
  if (group === 'effects') {
    return (
      <Stack gap="md">
        <Box variant="primary" radius="md" p="md">
          <Box tone="base" emphasis="surface-elevate" shadow="floating" bordered radius="md" p="md"><Text variant="body">Elevated surface</Text></Box>
        </Box>
        <Box variant="outline" bordered radius="md" shadow="raised" p="md">
          <Text variant="body">Raised surface</Text>
        </Box>
      </Stack>
    );
  }
  if (group === 'focus') {
    return (
      <Stack gap="sm">
        {hasWeakFocusRing(appearance) && (
          <Banner.Root variant="warning" size="sm">
            <Banner.Icon><Icon name="triangle-alert" /></Banner.Icon>
            <Banner.Content>
              <Banner.Title>Focus is hard to see</Banner.Title>
              <Banner.Description>Pick a halo, or set the offset to Gap.</Banner.Description>
            </Banner.Content>
          </Banner.Root>
        )}
        <Text variant="description">Press Tab to see the ring.</Text>
        <Input aria-label="Sample field" placeholder="Sample field" />
        <Input aria-label="Invalid sample field" aria-invalid defaultValue="Invalid value" />
        <Button>Sample button</Button>
      </Stack>
    );
  }
  return null;
}
