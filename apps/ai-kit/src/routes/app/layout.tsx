import { AppShell } from '@workspace/ds/app-shell';
import { Avatar } from '@workspace/ds/avatar';
import { Icon } from '@workspace/ds/icon';
import { Sidebar } from '@workspace/ds/sidebar';
import { Stack } from '@workspace/ds/stack';
import { Toolbar } from '@workspace/ds/toolbar';
import { Outlet } from 'react-router';

import { ChatHistorySidebar } from '../../features/chat-history';

function SideColumn(): React.ReactElement {
  // The chat history sidebar shares this provider, so its History toggle opens and closes it.
  const history = Sidebar.useSidebar();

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
          <Toolbar.Toggle pressed={!history.isOpen} aria-label="Home">
            <Icon name="house" />
          </Toolbar.Toggle>
          <Toolbar.Toggle
            pressed={history.isOpen}
            aria-label="History"
            aria-expanded={history.isOpen}
            onClick={history.toggle}
          >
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

function PageHeader(): React.ReactElement {
  const customizer = Sidebar.useSidebar();

  return (
    <AppShell.Header bordered={false} justify="flex-end" p="md">
      <Toolbar.Root aria-label="Account" tone="base" layout="separated">
        <Toolbar.Group>
          <Toolbar.Button variant="outline">
            <Icon name="sparkles" />
            0 credits
          </Toolbar.Button>
          <Toolbar.Button
            variant="outline"
            shape="icon"
            aria-label="Customize appearance"
            aria-expanded={customizer.isOpen}
            onClick={customizer.toggle}
          >
            <Icon name="palette" />
          </Toolbar.Button>
        </Toolbar.Group>
      </Toolbar.Root>
    </AppShell.Header>
  );
}

export default function AppLayout(): React.ReactElement {
  return (
    <AppShell.Root fit="parent">
      <AppShell.Body>
        <Sidebar.Provider defaultMode="hidden" collapsedMode="hidden" mobileBelow="lg">
          <SideColumn />
          <ChatHistorySidebar />
        </Sidebar.Provider>
        <AppShell.Page>
          <PageHeader />
          <AppShell.Main align="center" padding="lg">
            <Outlet />
          </AppShell.Main>
        </AppShell.Page>
      </AppShell.Body>
    </AppShell.Root>
  );
}
