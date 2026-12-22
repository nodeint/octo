import { AppShell } from '@workspace/ds/app-shell';
import { Icon } from '@workspace/ds/icon';
import { LightModeMenu } from '@workspace/ds/light-mode-menu';
import { Sidebar } from '@workspace/ds/sidebar';
import { Stack } from '@workspace/ds/stack';
import { useTheme } from '@workspace/ds/theme-provider';
import { Toast } from '@workspace/ds/toast';
import { Outlet, type ShouldRevalidateFunctionArgs } from 'react-router';

import { AdminNav } from '../../components/admin-nav';
import { type BreadcrumbHandle, RouteBreadcrumb } from '../../components/route-breadcrumb';
import { useRouteShell } from '../../components/route-shell';
import { SettingsDialog } from '../../features/account/components/settings-dialog/settings-dialog';
import { UserMenu } from '../../features/account/components/user-menu';
import { isSettingsNavigation } from '../../features/account/model/settings-location';
import { isMetricOnlyChange } from '../../features/dashboard/model/metric';
import { NotificationsPopover } from '../../features/notifications/components/notifications-popover';
import type { Notification } from '../../features/notifications/model/notification';
import { listNotifications } from '../../features/notifications/server/notification-store.server';
import { isOrganizationTabChange } from '../../features/organizations/model/organization-location';
import type { User } from '../../features/users/model/user';
import { findCurrentUser } from '../../features/users/server/user-store.server';
import { useScrollRestoration } from '../../lib/use-scroll-restoration';
import type { Route } from './+types/layout';

export const handle = { breadcrumb: 'Admin' } satisfies BreadcrumbHandle;

export function loader(): { currentUser: User, notifications: readonly Notification[], now: number } {
  return { currentUser: findCurrentUser(), notifications: listNotifications(), now: Date.now() };
}

export function shouldRevalidate(args: ShouldRevalidateFunctionArgs): boolean {
  const { currentUrl, nextUrl, defaultShouldRevalidate } = args;
  const isFree = isSettingsNavigation(currentUrl, nextUrl)
    || isOrganizationTabChange(currentUrl, nextUrl)
    || isMetricOnlyChange(currentUrl, nextUrl);
  return !isFree && defaultShouldRevalidate;
}

export default function AdminLayout({ loaderData }: Route.ComponentProps): React.ReactElement {
  const { mode, setMode } = useTheme();
  const viewportRef = useScrollRestoration();
  const isFrame = useRouteShell() === 'frame';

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
                <AdminNav />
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
              <Stack orientation="horizontal" gap="xs" alignSelf="end">
                <NotificationsPopover notifications={loaderData.notifications} now={loaderData.now} />
                <LightModeMenu value={mode} onValueChange={setMode} />
              </Stack>
            </AppShell.Header>
            <AppShell.Main
              scroll={isFrame ? 'none' : 'auto'}
              padding={isFrame ? undefined : 'lg'}
              viewportRef={viewportRef}
            >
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
