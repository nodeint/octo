import {
  functionalUpdate,
  type PaginationState,
  type RowSelectionState,
  type SortingState,
  useTable,
} from '@tanstack/react-table';
import { DataTable,dataTableFeatures } from '@workspace/ds/data-table';
import { Flex } from '@workspace/ds/flex';
import { Text } from '@workspace/ds/text';

import type { User } from '../../model/user';
import { PAGE_SIZE_OPTIONS, type SortDirection, type UserQuery, type UserSortField } from '../../model/user-query';
import type { UserCommand } from '../../shared/user-actions';
import { COLUMN_LABELS, useUsersColumns } from './users-columns';

function isSortField(id: string): id is UserSortField {
  return id === 'name' || id === 'lastActive' || id === 'created';
}

type UsersTableProps = Readonly<{
  rows: readonly User[]
  /** Users matching the filters, across all pages. */
  total: number
  /** The page shown, 1-based. */
  page: number
  query: UserQuery
  now: number
  selection: RowSelectionState
  onSelectionChange: (selection: RowSelectionState) => void
  onSortChange: (field: UserSortField, direction: SortDirection) => void
  onPageChange: (page: number, pageSize: number) => void
  onCommand: (command: UserCommand, user: User) => void
  /** Shown beside the count while rows are selected. */
  bulkActions: React.ReactNode
}>;

/** A table whose rows, sorting and paging all come from outside, so each state of it is a URL. */
function useUsersTable(props: UsersTableProps) {
  const { rows, total, page, query, now, selection, onSelectionChange, onSortChange, onPageChange, onCommand } = props;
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
        onSortChange(next.id, next.desc ? 'desc' : 'asc');
      }
    },
    onPaginationChange: (updater) => {
      const next = functionalUpdate(updater, pagination);
      onPageChange(next.pageIndex + 1, next.pageSize);
    },
    onRowSelectionChange: (updater) => onSelectionChange(functionalUpdate(updater, selection)),
  });
}

export function UsersTable(props: UsersTableProps): React.JSX.Element {
  const table = useUsersTable(props);
  const selectedCount = Object.keys(props.selection).length;
  return (
    <DataTable.Root table={table}>
      <Flex justify="space-between" align="center" gap="sm" wrap="wrap">
        <Flex gap="sm" align="center">
          {selectedCount === 0
            ? <Text emphasis="subtle">{`${props.total} ${props.total === 1 ? 'user' : 'users'}`}</Text>
            : (
                <>
                  <Text variant="label">{`${selectedCount} selected`}</Text>
                  {props.bulkActions}
                </>
              )}
        </Flex>
        <DataTable.ViewOptions labels={COLUMN_LABELS} />
      </Flex>
      <DataTable.Content empty="No users on this page." />
      <DataTable.Pagination pageSizeOptions={PAGE_SIZE_OPTIONS} />
    </DataTable.Root>
  );
}
