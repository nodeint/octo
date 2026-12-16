import { AppShell } from '@workspace/ds/app-shell';
import { Icon } from '@workspace/ds/icon';
import { LightModeMenu } from '@workspace/ds/light-mode-menu';
import { Sidebar } from '@workspace/ds/sidebar';
import { Stack } from '@workspace/ds/stack';
import { useTheme } from '@workspace/ds/theme-provider';
import { Toast } from '@workspace/ds/toast';
import { NavLink, Outlet, type ShouldRevalidateFunctionArgs, useLocation } from 'react-router';

import { type BreadcrumbHandle, RouteBreadcrumb } from '../../components/route-breadcrumb';
import { SettingsDialog } from '../../features/account/components/settings-dialog/settings-dialog';
import { UserMenu } from '../../features/account/components/user-menu';
import { isSettingsNavigation } from '../../features/account/model/settings-location';
import type { User } from '../../features/users/model/user';
import { findCurrentUser } from '../../features/users/server/user-store.server';
import type { Route } from './+types/layout';

export const handle = { breadcrumb: 'Admin' } satisfies BreadcrumbHandle;

export function loader(): { currentUser: User } {
  return { currentUser: findCurrentUser() };
}

export function shouldRevalidate(args: ShouldRevalidateFunctionArgs): boolean {
  const { currentUrl, nextUrl, defaultShouldRevalidate } = args;
  return !isSettingsNavigation(currentUrl, nextUrl) && defaultShouldRevalidate;
}

export default function AdminLayout({ loaderData }: Route.ComponentProps): React.ReactElement {
  const { mode, setMode } = useTheme();
  const { pathname } = useLocation();
  const isUsersPage = pathname.startsWith('/admin/users');

  return (
    <Toast.Provider>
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
                    <Sidebar.MenuItem selected={!isUsersPage}>
                      <Sidebar.Button>
                        <Sidebar.MenuIcon name="home" />
                        <Sidebar.ButtonTrigger
                          iconLabel="Dashboard"
                          aria-current={isUsersPage ? undefined : 'page'}
                          render={<NavLink to="/admin" end />}
                        >
                          <Sidebar.ButtonLabel>Dashboard</Sidebar.ButtonLabel>
                        </Sidebar.ButtonTrigger>
                      </Sidebar.Button>
                    </Sidebar.MenuItem>
                    <Sidebar.MenuItem selected={isUsersPage}>
                      <Sidebar.Button>
                        <Sidebar.MenuIcon name="users" />
                        <Sidebar.ButtonTrigger
                          iconLabel="Users"
                          aria-current={isUsersPage ? 'page' : undefined}
                          render={<NavLink to="/admin/users" />}
                        >
                          <Sidebar.ButtonLabel>Users</Sidebar.ButtonLabel>
                        </Sidebar.ButtonTrigger>
                      </Sidebar.Button>
                    </Sidebar.MenuItem>
                  </Sidebar.Menu>
                </Sidebar.Group>
              </Stack>
            </Sidebar.Content>
            <Sidebar.Footer>
              <UserMenu user={loaderData.currentUser} />
            </Sidebar.Footer>
            <Sidebar.Rail />
          </Sidebar.Root>
          <AppShell.Page>
            <AppShell.Header ps="md" justify='space-between'>
              <Stack orientation="horizontal" gap="md">
                <Sidebar.Trigger>
                  <Icon name="panel-left" />
                </Sidebar.Trigger>
                <RouteBreadcrumb />
              </Stack>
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
    <SettingsDialog user={loaderData.currentUser} />
    <Toast.Toaster />
    </Toast.Provider>
  );
}
