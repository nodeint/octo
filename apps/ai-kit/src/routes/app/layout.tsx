import { Avatar } from '@workspace/ds/avatar';
import { Flex } from '@workspace/ds/flex';
import { Icon } from '@workspace/ds/icon';
import { Stack } from '@workspace/ds/stack';
import { Toolbar } from '@workspace/ds/toolbar';
import { Link, Outlet, useLocation } from 'react-router';

function SideColumn(): React.ReactElement {
  const { pathname } = useLocation();
  const isChat = pathname === '/chat';

  return (
    <Stack width="hug" height="full" gap="sm" p="md">
      <Toolbar.Root orientation="vertical" layout="separated" gap="lg" aria-label="Brand">
        <Toolbar.Group>
          <Toolbar.Button variant="gradient" shape="icon" aria-label="Home">
            <Icon name="sparkles" />
          </Toolbar.Button>
          <Toolbar.Button shape="icon" aria-label="New chat" variant="outline">
            <Icon name="square-pen" />
          </Toolbar.Button>
        </Toolbar.Group>
      </Toolbar.Root>

      <Toolbar.Root
        orientation="vertical"
        tone="base"
        emphasis="surface-card"
        aria-label="Navigation"
        mt="auto"
        layout="inset"
        size="lg"
      >
        <Toolbar.Group>
          <Toolbar.Toggle pressed={!isChat} aria-label="Home" render={<Link to="/" />}>
            <Icon name="house" />
          </Toolbar.Toggle>
          <Toolbar.Toggle pressed={isChat} aria-label="History" render={<Link to="/chat" />}>
            <Icon name="history" />
          </Toolbar.Toggle>
          <Toolbar.Toggle aria-label="Images">
            <Icon name="image" />
          </Toolbar.Toggle>
          <Toolbar.Toggle aria-label="Voice">
            <Icon name="mic" />
          </Toolbar.Toggle>
          <Toolbar.Toggle aria-label="Files">
            <Icon name="folder" />
          </Toolbar.Toggle>
          <Toolbar.Toggle aria-label="Apps">
            <Icon name="layout-grid" />
          </Toolbar.Toggle>
        </Toolbar.Group>
      </Toolbar.Root>

      <Toolbar.Root
        orientation="vertical"
        tone="base"
        emphasis="surface-card"
        aria-label="Account"
        mt="auto"
        layout="inset"
        size="lg"
      >
        <Toolbar.Group>
          <Toolbar.Button shape="icon" aria-label="Settings">
            <Icon name="settings" />
          </Toolbar.Button>
          <Toolbar.Button shape="icon" aria-label="Account menu">
            <Avatar.Root size="sm">
              <Avatar.Fallback>U</Avatar.Fallback>
            </Avatar.Root>
          </Toolbar.Button>
        </Toolbar.Group>
      </Toolbar.Root>
    </Stack>
  );
}

export default function AppLayout(): React.ReactElement {
  return (
    <Stack orientation="horizontal" width="full" height="full">
      <SideColumn />
      <Flex flex="1" height="full" overflow="hidden">
        <Outlet />
      </Flex>
    </Stack>
  );
}
