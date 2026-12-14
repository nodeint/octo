import { Pagination } from '@workspace/ds/pagination';
import { Stack } from '@workspace/ds/stack';

import type { UsersList } from '../../hooks/use-users-list';
import type { User } from '../../model/user';
import { formatUserCount } from '../../model/user-count';
import { PAGE_SIZE_OPTIONS, type UserCounts, type UserPage } from '../../model/user-query';
import type { UserCommand } from '../../shared/user-actions';
import { UsersBulkActions } from './users-bulk-actions';
import { UsersCards } from './users-cards';
import { NoMatchingUsers, NoUsers } from './users-empty';
import { UsersSkeleton } from './users-skeleton';
import { UsersTable } from './users-table';

type UsersContentProps = Readonly<{
  list: UsersList
  page: UserPage
  counts: UserCounts
  now: number
  isLoading: boolean
  onCommand: (command: UserCommand, user: User) => void
  onAdd: () => void
  onDisableSelected: (ids: readonly string[]) => void
  onDeleteSelected: (ids: readonly string[], subject: string) => void
}>;

function CardsView({ list, page, now, onCommand }: UsersContentProps): React.JSX.Element {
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

function TableView(props: UsersContentProps): React.JSX.Element {
  const { list, page, now, onCommand, onDisableSelected, onDeleteSelected } = props;
  const { query, selection, setSelection, clearSelection, updateQuery } = list;
  const selectedIds = Object.keys(selection);
  return (
    <UsersTable
      rows={page.rows}
      total={page.total}
      page={page.page}
      query={query}
      now={now}
      selection={selection}
      onSelectionChange={setSelection}
      onSortChange={(field, direction) => updateQuery({ sort: { field, direction } })}
      onPageChange={(next, pageSize) => updateQuery({ page: pageSize === query.pageSize ? next : 1, pageSize })}
      onCommand={onCommand}
      bulkActions={(
        <UsersBulkActions
          onDisable={() => onDisableSelected(selectedIds)}
          onDelete={() => onDeleteSelected(selectedIds, formatUserCount(selectedIds.length))}
          onClear={clearSelection}
        />
      )}
    />
  );
}

/** The list in whichever state it is in: loading, empty, nothing matching, a table, or cards. */
export function UsersContent(props: UsersContentProps): React.JSX.Element {
  if (props.isLoading) {
    return <UsersSkeleton />;
  }
  if (props.counts.all === 0) {
    return <NoUsers onAdd={props.onAdd} />;
  }
  if (props.page.total === 0) {
    return <NoMatchingUsers onClear={props.list.clearFilters} />;
  }
  return props.list.view === 'table' ? <TableView {...props} /> : <CardsView {...props} />;
}
