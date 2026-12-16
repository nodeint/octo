import {
  functionalUpdate,
  type PaginationState,
  type ReactTable,
  type SortingState,
  useTable,
} from '@tanstack/react-table';
import { DataTable, type DataTableFeatures, dataTableFeatures } from '@workspace/ds/data-table';
import { Stack } from '@workspace/ds/stack';

import type { UsersList } from '../../hooks/use-users-list';
import type { User } from '../../model/user';
import { PAGE_SIZE_OPTIONS, type UserPage, type UserSortField } from '../../model/user-query';
import type { UserCommand } from '../../shared/user-actions';
import { useUsersColumns } from './users-columns';

function isSortField(id: string): id is UserSortField {
  return id === 'name' || id === 'lastActive' || id === 'created';
}

type UsersTableOptions = Readonly<{
  list: UsersList
  page: UserPage
  now: number
  onCommand: (command: UserCommand, user: User) => void
}>;

/** A table whose rows, sorting and paging all come from outside, so each state of it is a URL. */
export function useUsersTable(options: UsersTableOptions): ReactTable<DataTableFeatures, User> {
  const { list, page: userPage, now, onCommand } = options;
  const { query, selection, setSelection, updateQuery } = list;
  const { rows, total, page } = userPage;
  const columns = useUsersColumns({ search: query.search, now, onCommand });
  const sorting: SortingState = [{ id: query.sort.field, desc: query.sort.direction === 'desc' }];
  const pagination: PaginationState = { pageIndex: page - 1, pageSize: query.pageSize };

  return useTable({
    features: dataTableFeatures,
    columns,
    data: [...rows],
    getRowId: (user) => user.id,
    manualPagination: true,
    manualSorting: true,
    rowCount: total,
    state: { sorting, pagination, rowSelection: selection },
    initialState: { columnPinning: { start: ['select', 'name'], end: ['actions'] } },
    onSortingChange: (updater) => {
      const next = functionalUpdate(updater, sorting).at(0);
      if (next !== undefined && isSortField(next.id)) {
        updateQuery({ sort: { field: next.id, direction: next.desc ? 'desc' : 'asc' } });
      }
    },
    onPaginationChange: (updater) => {
      const next = functionalUpdate(updater, pagination);
      const isSamePageSize = next.pageSize === query.pageSize;
      updateQuery({ page: isSamePageSize ? next.pageIndex + 1 : 1, pageSize: next.pageSize });
    },
    onRowSelectionChange: (updater) => setSelection(functionalUpdate(updater, selection)),
  });
}

/** The table and its pager; the table comes from `useUsersTable` and the surrounding `DataTable.Root`. */
export function UsersTable({ empty }: { empty: React.ReactNode }): React.JSX.Element {
  return (
    <Stack gap="lg">
      <DataTable.Content empty={empty} />
      <DataTable.Pagination pageSizeOptions={PAGE_SIZE_OPTIONS} />
    </Stack>
  );
}
