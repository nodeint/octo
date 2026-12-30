import { LightModeToggle, Stack } from '@workspace/ds';
import { AppShell } from '@workspace/ds/app-shell';
import { Flex } from '@workspace/ds/flex';
import { Icon } from '@workspace/ds/icon';
import { LinkButton } from '@workspace/ds/link-button';
import { Media } from '@workspace/ds/media';
import { Text } from '@workspace/ds/text';
import { useTheme } from '@workspace/ds/theme-provider';
import { Link, Outlet } from 'react-router';

export default function AuthLayout(): React.ReactElement {
  const { resolved, setMode } = useTheme();

  return (
    <AppShell.Root>
      <AppShell.Header emphasis='ghost' bordered={false}>
        <Media tone="primary" emphasis="solid-subtle">
          <Icon name="sparkles" />
        </Media>
        <Text variant="title-sm">Octo UI</Text>
        <Stack ms="auto">
          <LightModeToggle value={resolved} onValueChange={setMode} />
        </Stack>
      </AppShell.Header>
      <AppShell.Main align="center" padding="md" gap="xl">
        <Outlet />
        <Flex align="center" justify="center" gap="md" width="full" wrap="wrap">
          <LinkButton render={<Link to="/terms" />}>Terms</LinkButton>
          <LinkButton render={<Link to="/privacy" />}>Privacy</LinkButton>
          <LinkButton render={<Link to="/help" />}>Help</LinkButton>
          <LinkButton>
            <Icon name="languages" />
            English
          </LinkButton>
        </Flex>
      </AppShell.Main>
    </AppShell.Root>
  );
}
