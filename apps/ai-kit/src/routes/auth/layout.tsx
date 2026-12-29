import { AppShell } from '@workspace/ds/app-shell';
import { Box } from '@workspace/ds/box';
import { Dot } from '@workspace/ds/dot';
import { Flex } from '@workspace/ds/flex';
import { Icon } from '@workspace/ds/icon';
import { LinkButton } from '@workspace/ds/link-button';
import { Text } from '@workspace/ds/text';
import { Link, Outlet } from 'react-router';

export default function AuthLayout(): React.ReactElement {
  return (
    <AppShell.Root>
      <AppShell.Main align="center" padding="md" gap="xl">
        <Flex align="center" gap="sm" width="full">
          <Box variant="contrast" radius="md" p="xs">
            <Icon name="sparkles" />
          </Box>
          <Text variant="title-sm">Mo AI</Text>
        </Flex>
        <Outlet />
        <Flex align="center" justify="space-between" gap="md" width="full" wrap="wrap">
          <Flex align="center" gap="sm">
            <Dot tone="success" size="sm" />
            <Text variant="body-sm" emphasis="subtle">All systems normal</Text>
          </Flex>
          <Flex align="center" gap="md">
            <LinkButton render={<Link to="/terms" />}>Terms</LinkButton>
            <LinkButton render={<Link to="/privacy" />}>Privacy</LinkButton>
            <LinkButton render={<Link to="/help" />}>Help</LinkButton>
            <LinkButton>
              <Icon name="languages" />
              English
            </LinkButton>
          </Flex>
        </Flex>
      </AppShell.Main>
    </AppShell.Root>
  );
}
