import { AppShell } from '@workspace/ds/app-shell';
import { Flex } from '@workspace/ds/flex';
import { Icon } from '@workspace/ds/icon';
import { Text } from '@workspace/ds/text';
import { Outlet } from 'react-router';

export default function AuthLayout(): React.ReactElement {
  return (
    <AppShell.Root>
      <AppShell.Main align="center" padding="md" gap="xl" maxWidth="xl">
        <Flex align="center" gap="sm">
          <Icon name="box" />
          <Text variant="title-sm">Acme Inc.</Text>
        </Flex>
        <Outlet />
      </AppShell.Main>
    </AppShell.Root>
  );
}
