import type { RowSelectionState } from '@tanstack/react-table';
import { Box } from '@workspace/ds/box';
import { Dock } from '@workspace/ds/dock';
import { Float } from '@workspace/ds/float';
import { Pagination } from '@workspace/ds/pagination';
import { Spinner } from '@workspace/ds/spinner';
import { Stack } from '@workspace/ds/stack';

import type { UsersData, UsersDataState } from '../../hooks/use-users-data';
import type { UsersList } from '../../hooks/use-users-list';
import type { User } from '../../model/user';
import { formatUserCount } from '../../model/user-count';
import { PAGE_SIZE_OPTIONS } from '../../model/user-query';
import type { UserCommand } from '../../shared/user-actions';
import { UsersCards } from './users-cards';
import { LoadFailed, NoMatchingUsers, NoUsers } from './users-empty';
import { UsersSelectionBar } from './users-selection-bar';
import { UsersSkeleton } from './users-skeleton';
import { UsersTable } from './users-table';

type UsersContentProps = Readonly<{
  list: UsersList
  result: UsersDataState
  onRetry: () => void
  onCommand: (command: UserCommand, user: User) => void
  onAdd: () => void
  onDisableSelected: (ids: readonly string[]) => void
  onDeleteSelected: (ids: readonly string[], subject: string) => void
}>;

type LoadedProps = UsersContentProps & Readonly<{ data: UsersData }>;

function CardsView({ list, data: { page, now }, onCommand }: LoadedProps): React.JSX.Element {
  const { query, selection, toggleSelected, updateQuery } = list;
  return (
    <Stack gap="md">
      <UsersCards
        rows={page.rows}
        search={query.search}
        now={now}
        selectedIds={new Set(Object.keys(selection))}
        onToggleSelected={toggleSelected}
        onCommand={onCommand}
      />
      <Pagination.Root
        page={page.page}
        setPage={(next) => updateQuery({ page: next })}
        perPage={query.pageSize}
        totalCount={page.total}
      >
        <Pagination.Info />
        <Pagination.Separator />
        <Pagination.PageSize
          value={query.pageSize}
          options={PAGE_SIZE_OPTIONS}
          onChange={(pageSize) => updateQuery({ page: 1, pageSize })}
        />
        <Pagination.Controls />
      </Pagination.Root>
    </Stack>
  );
}

/** The bar over the list, the same for the table and the cards. */
function SelectionBar({ list, data: { page }, onDisableSelected, onDeleteSelected }: LoadedProps): React.JSX.Element {
  const { selection, setSelection, clearSelection } = list;
  const selectedIds = Object.keys(selection);
  const pageRows: RowSelectionState = Object.fromEntries(page.rows.map((user) => [user.id, true as const]));
  const selectPage = () => setSelection({ ...selection, ...pageRows });
  return (
    <UsersSelectionBar
      selectedCount={selectedIds.length}
      onSelectAll={selectPage}
      onDisable={() => onDisableSelected(selectedIds)}
      onDelete={() => onDeleteSelected(selectedIds, formatUserCount(selectedIds.length))}
      onClear={clearSelection}
    />
  );
}

function LoadedUsers(props: LoadedProps): React.JSX.Element {
  if (props.data.counts.all === 0) {
    return <NoUsers onAdd={props.onAdd} />;
  }
  if (props.data.page.total === 0) {
    return <NoMatchingUsers onClear={props.list.clearFilters} />;
  }
  return (
    <>
      <Dock.Anchor>
        {props.list.view === 'table' ? <UsersTable /> : <CardsView {...props} />}
      </Dock.Anchor>
      <SelectionBar {...props} />
    </>
  );
}

/**
 * The list in whichever state it is in: loading for the first time, failed, or loaded. While the next result loads,
 * the loaded list stays, dimmed under a spinner.
 */
export function UsersContent(props: UsersContentProps): React.JSX.Element {
  const { result } = props;
  if (result.status === 'loading') {
    return <UsersSkeleton />;
  }
  if (result.status === 'failed') {
    return <LoadFailed onRetry={props.onRetry} />;
  }
  const isRefreshing = result.status === 'refreshing';
  return (
    <Box position="relative" aria-busy={isRefreshing}>
      <Box style={{ opacity: isRefreshing ? 'var(--opacity-dim)' : undefined }}>
        <LoadedUsers {...props} data={result.data} />
      </Box>
      {isRefreshing
        ? (
            <Float placement="top-center" inside offsetY="lg">
              <Spinner size="lg" aria-label="Loading users" />
            </Float>
          )
        : null}
    </Box>
  );
}
