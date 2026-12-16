import { DataTable } from '@workspace/ds/data-table';
import { Stack } from '@workspace/ds/stack';
import { useNavigation, useRevalidator } from 'react-router';

import type { BreadcrumbHandle } from '../../components/route-breadcrumb';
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
import { useUsersList } from '../../features/users/hooks/use-users-list';
import type { UserActionResult } from '../../features/users/model/user-action';
import { parseUserQuery, type UserCounts, type UserPage } from '../../features/users/model/user-query';
import { handleUserAction } from '../../features/users/server/user-action.server';
import { listUsers } from '../../features/users/server/user-store.server';
import type { Route } from './+types/users';

export const handle = { breadcrumb: 'Users' } satisfies BreadcrumbHandle;

export function meta(): Route.MetaDescriptors {
  return [{ title: 'Users' }];
}

type UsersLoaderData = { page: UserPage, counts: UserCounts, now: number };

/** `?demo=error` makes the list fail, so the error state can be seen. */
export async function loader({ request }: Route.LoaderArgs): Promise<UsersLoaderData> {
  const { searchParams } = new URL(request.url);
  if (searchParams.get('demo') === 'error') {
    throw new Error('The user service did not respond.');
  }
  const { page, counts } = await listUsers(parseUserQuery(searchParams));
  return { page, counts, now: Date.now() };
}

export async function action({ request }: Route.ActionArgs): Promise<UserActionResult> {
  return handleUserAction(await request.formData());
}

export default function UsersPage({ loaderData }: Route.ComponentProps): React.ReactElement {
  const { page, counts, now } = loaderData;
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
  const table = useUsersTable({ list, page, now, onCommand: handleCommand });
  const isLoading = useNavigation().state === 'loading';

  return (
    <Stack gap="xl">
      <UsersHeader onAdd={() => startForm(null)} />
      <UsersStats counts={counts} isNarrow={list.isNarrow} />
      <DataTable.Root table={table}>
        <UsersToolbar
          query={query}
          view={list.view}
          isViewFixed={list.isNarrow}
          onViewChange={list.setView}
          onSearchChange={(search) => updateQuery({ search })}
          onRoleChange={(role) => updateQuery({ role })}
          onStatusChange={(status) => updateQuery({ status })}
          onClear={list.clearFilters}
        />
        <UsersContent
          list={list}
          page={page}
          counts={counts}
          now={now}
          isLoading={isLoading}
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
      <LoadFailed message="The user service did not respond. Try again in a moment." onRetry={() => void revalidate()} />
    </Stack>
  );
}
