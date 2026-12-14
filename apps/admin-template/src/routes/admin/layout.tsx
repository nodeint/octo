import { AppShell } from '@workspace/ds/app-shell';
import { Icon } from '@workspace/ds/icon';
import { ScrollArea } from '@workspace/ds/scroll-area';
import { Sidebar } from '@workspace/ds/sidebar';
import { Stack } from '@workspace/ds/stack';
import { Outlet } from 'react-router';

export default function AdminLayout(): React.ReactElement {
  return (
    <Sidebar.Provider>
      <AppShell.Root>
        <AppShell.Body>
          <Sidebar.Root label="Admin" collapsedSize="lg">
            <Sidebar.Header>
              <Sidebar.HeaderMedia><Icon name="box" tone="primary" /></Sidebar.HeaderMedia>
              <Sidebar.HeaderContent><Sidebar.HeaderTitle>Acme Inc.</Sidebar.HeaderTitle></Sidebar.HeaderContent>
            </Sidebar.Header>
            <Sidebar.Content>
              <ScrollArea.Viewport>
                <Stack gap="md">
                  <Sidebar.Group aria-labelledby="admin-nav-platform">
                    <Sidebar.GroupHeader>
                      <Sidebar.GroupLabel id="admin-nav-platform">Platform</Sidebar.GroupLabel>
                    </Sidebar.GroupHeader>
                    <Sidebar.Menu aria-label="Platform">
                      <Sidebar.MenuItem selected>
                        <Sidebar.Button>
                          <Sidebar.MenuIcon name="home" />
                          <Sidebar.ButtonTrigger iconLabel="Dashboard" aria-current="page">
                            <Sidebar.ButtonLabel>Dashboard</Sidebar.ButtonLabel>
                          </Sidebar.ButtonTrigger>
                        </Sidebar.Button>
                      </Sidebar.MenuItem>
                    </Sidebar.Menu>
                  </Sidebar.Group>
                </Stack>
              </ScrollArea.Viewport>
              <ScrollArea.Scrollbar>
                <ScrollArea.Thumb />
              </ScrollArea.Scrollbar>
              <ScrollArea.Corner />
            </Sidebar.Content>
            <Sidebar.Rail />
          </Sidebar.Root>
          <AppShell.Page>
            <AppShell.Header>
              <Sidebar.Trigger>
                <Icon name="panel-left" />
              </Sidebar.Trigger>
            </AppShell.Header>
            <AppShell.Main padding="lg">
              <Outlet />
            </AppShell.Main>
          </AppShell.Page>
        </AppShell.Body>
      </AppShell.Root>
    </Sidebar.Provider>
  );
}
