import type { RowSelectionState } from '@tanstack/react-table';
import { Box } from '@workspace/ds/box';
import { DataGrid } from '@workspace/ds/data-grid';
import { DataTable } from '@workspace/ds/data-table';
import { Dock } from '@workspace/ds/dock';
import { Stack } from '@workspace/ds/stack';

import { PAGE_SIZE_OPTIONS } from '../../../../lib/list-query';
import type { UsersData, UsersDataState } from '../../hooks/use-users-data';
import type { UsersList } from '../../hooks/use-users-list';
import type { User } from '../../model/user';
import { formatUserCount } from '../../model/user-count';
import type { UserCommand } from '../../shared/user-actions';
import { UserCard } from './users-cards';
import { LoadFailed, NoMatchingUsers, NoUsers } from './users-empty';
import { UsersSelectionBar } from './users-selection-bar';
import { UserCardSkeleton } from './users-skeleton';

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

function UsersEmpty({ data, framed, ...props }: LoadedProps & { framed: boolean }): React.JSX.Element {
  return data.counts.all === 0
    ? <NoUsers framed={framed} onAdd={props.onAdd} />
    : <NoMatchingUsers onClear={props.list.clearFilters} />;
}

/**
 * The list as a table or as cards, whichever `list.view` is, or the error if the first load failed.
 * `DataTable.Content` and `DataGrid.Content` pick between placeholders, `empty` and the rows themselves.
 */
export function UsersContent(props: UsersContentProps): React.JSX.Element {
  if (props.result.status === 'failed') {
    return <LoadFailed onRetry={props.onRetry} />;
  }
  const { data } = props.result;
  const renderEmpty = (isFramed: boolean): React.ReactNode =>
    data === null ? null : <UsersEmpty {...props} data={data} framed={isFramed} />;
  return (
    <Box>
      <Dock.Anchor>
        <Stack gap="lg">
          {props.list.view === 'table'
            ? <DataTable.Content empty={renderEmpty(false)} />
            : (
                <DataGrid.Content<User>
                  columns={{ base: 1, sm: 2, lg: 3 }}
                  gap="md"
                  skeleton={<UserCardSkeleton />}
                  empty={renderEmpty(true)}
                >
                  {(row) => (
                    <UserCard
                      row={row}
                      search={props.list.query.search}
                      now={data?.now ?? 0}
                      onCommand={props.onCommand}
                    />
                  )}
                </DataGrid.Content>
              )}
          <DataTable.Pagination pageSizeOptions={PAGE_SIZE_OPTIONS} />
        </Stack>
      </Dock.Anchor>
      {data !== null && data.page.total > 0 ? <SelectionBar {...props} data={data} /> : null}
    </Box>
  );
}
