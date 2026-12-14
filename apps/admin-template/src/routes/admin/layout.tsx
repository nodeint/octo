import { AppShell } from '@workspace/ds/app-shell';
import { Icon } from '@workspace/ds/icon';
import { LightModeMenu } from '@workspace/ds/light-mode-menu';
import { Sidebar } from '@workspace/ds/sidebar';
import { Stack } from '@workspace/ds/stack';
import { useTheme } from '@workspace/ds/theme-provider';
import { Outlet } from 'react-router';

export default function AdminLayout(): React.ReactElement {
  const { mode, setMode } = useTheme();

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
            </Sidebar.Content>
            <Sidebar.Rail />
          </Sidebar.Root>
          <AppShell.Page>
            <AppShell.Header ps="md" justify='space-between'>
              <Sidebar.Trigger>
                <Icon name="panel-left" />
              </Sidebar.Trigger>
              <Stack alignSelf="end">
                <LightModeMenu value={mode} onValueChange={setMode} />
              </Stack>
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
