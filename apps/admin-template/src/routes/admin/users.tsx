import { DataTable } from '@workspace/ds/data-table';
import { Stack } from '@workspace/ds/stack';
import { type ShouldRevalidateFunctionArgs, useRevalidator } from 'react-router';

import type { BreadcrumbHandle } from '../../components/route-breadcrumb';
import { isSettingsNavigation } from '../../features/account/model/settings-location';
import { UsersDialogs } from '../../features/users/components/dialogs/users-dialogs';
import { UsersHeader } from '../../features/users/components/filters/users-header';
import { UsersStats } from '../../features/users/components/filters/users-stats';
import { UsersToolbar } from '../../features/users/components/filters/users-toolbar';
import { UsersContent } from '../../features/users/components/list/users-content';
import { LoadFailed } from '../../features/users/components/list/users-empty';
import { useUsersTable } from '../../features/users/components/list/users-table';
import { useUserCommands } from '../../features/users/hooks/use-user-commands';
import { useUserDialogs } from '../../features/users/hooks/use-user-dialogs';
import { useUserMutations } from '../../features/users/hooks/use-user-mutations';
import { type UsersData, useUsersData } from '../../features/users/hooks/use-users-data';
import { useUsersList } from '../../features/users/hooks/use-users-list';
import type { UserActionResult } from '../../features/users/model/user-action';
import { parseUserQuery, type UserPage } from '../../features/users/model/user-query';
import { isViewNavigation } from '../../features/users/model/user-view';
import { handleUserAction } from '../../features/users/server/user-action.server';
import { listUsers } from '../../features/users/server/user-store.server';
import type { Route } from './+types/users';

export const handle = { breadcrumb: 'Users' } satisfies BreadcrumbHandle;

export function meta(): Route.MetaDescriptors {
  return [{ title: 'Users' }];
}

const EMPTY_PAGE: UserPage = { rows: [], total: 0, page: 1, pageCount: 1 };

/** `?demo=error` makes the list fail, so the error state can be seen. */
async function loadUsers(searchParams: URLSearchParams): Promise<UsersData> {
  if (searchParams.get('demo') === 'error') {
    throw new Error('The user service did not respond.');
  }
  const { page, counts } = await listUsers(parseUserQuery(searchParams));
  return { page, counts, now: Date.now() };
}

/** Returns the promise unawaited: the route renders at once and the users stream in behind it. */
export function loader({ request }: Route.LoaderArgs): { users: Promise<UsersData> } {
  return { users: loadUsers(new URL(request.url).searchParams) };
}

export function shouldRevalidate(args: ShouldRevalidateFunctionArgs): boolean {
  const { currentUrl, nextUrl, defaultShouldRevalidate } = args;
  const isFree = isSettingsNavigation(currentUrl, nextUrl) || isViewNavigation(currentUrl, nextUrl);
  return !isFree && defaultShouldRevalidate;
}

export async function action({ request }: Route.ActionArgs): Promise<UserActionResult> {
  return handleUserAction(await request.formData());
}

export default function UsersPage({ loaderData }: Route.ComponentProps): React.ReactElement {
  const result = useUsersData(loaderData.users);
  const { revalidate } = useRevalidator();
  const list = useUsersList();
  const dialogs = useUserDialogs();
  const { closeAfterChange } = dialogs;
  const { clearSelection } = list;
  const mutations = useUserMutations({
    onSucceeded: () => {
      closeAfterChange();
      clearSelection();
    },
  });
  const { handleCommand, startForm, submitForm } = useUserCommands(dialogs, mutations);
  const { query, updateQuery } = list;
  const table = useUsersTable({
    list,
    page: result.data?.page ?? EMPTY_PAGE,
    now: result.data?.now ?? 0,
    onCommand: handleCommand,
  });

  return (
    <Stack gap="xl">
      <UsersHeader onAdd={() => startForm(null)} />
      {result.status === 'failed' ? null : <UsersStats counts={result.data?.counts ?? null} />}
      <DataTable.Root
        table={table}
        loading={result.status === 'loading' || result.status === 'refreshing'}
      >
        <UsersToolbar
          query={query}
          view={list.view}
          table={table}
          onViewChange={list.setView}
          onSearchChange={(search) => updateQuery({ search })}
          onRoleChange={(role) => updateQuery({ role })}
          onStatusChange={(status) => updateQuery({ status })}
          onClear={list.clearFilters}
        />
        <UsersContent
          list={list}
          result={result}
          onRetry={() => void revalidate()}
          onCommand={handleCommand}
          onAdd={() => startForm(null)}
          onDisableSelected={(ids) => mutations.setStatuses(ids.map((id) => ({ id, status: 'disabled' })))}
          onDeleteSelected={dialogs.openRemoval}
        />
      </DataTable.Root>
      <UsersDialogs dialogs={dialogs} mutations={mutations} onCommand={handleCommand} onSubmitForm={submitForm} />
    </Stack>
  );
}

export function ErrorBoundary(): React.ReactElement {
  const { revalidate } = useRevalidator();
  return (
    <Stack gap="lg">
      <UsersHeader />
      <LoadFailed onRetry={() => void revalidate()} />
    </Stack>
  );
}
