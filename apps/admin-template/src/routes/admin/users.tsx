import { Panel } from '@workspace/ds/panel';
import { Stack } from '@workspace/ds/stack';
import { useNavigation, useRevalidator } from 'react-router';

import { useUserCommands } from '../../features/users/use-user-commands';
import { useUserDialogs } from '../../features/users/use-user-dialogs';
import { useUserMutations } from '../../features/users/use-user-mutations';
import { useUsersList } from '../../features/users/use-users-list';
import type { UserActionResult } from '../../features/users/user-action';
import { handleUserAction } from '../../features/users/user-action.server';
import { parseUserQuery, type UserCounts, type UserPage } from '../../features/users/user-query';
import { listUsers } from '../../features/users/user-store.server';
import { UsersContent } from '../../features/users/users-content';
import { UsersDialogs } from '../../features/users/users-dialogs';
import { LoadFailed } from '../../features/users/users-empty';
import { UsersHeader } from '../../features/users/users-header';
import { UsersStats } from '../../features/users/users-stats';
import { UsersToolbar } from '../../features/users/users-toolbar';
import type { Route } from './+types/users';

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
  const isLoading = useNavigation().state === 'loading';

  return (
    <Stack gap="2xl">
      <UsersHeader onAdd={() => startForm(null)} />
      <UsersStats counts={counts} selected={query.status} onSelect={(status) => updateQuery({ status })} />
      <Stack gap="md">
        <UsersToolbar
          query={query}
          counts={counts}
          view={list.view}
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
      </Stack>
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
