import { functionalUpdate, type PaginationState, type ReactTable, type SortingState, useTable } from '@tanstack/react-table';
import { type DataTableFeatures, dataTableFeatures } from '@workspace/ds/data-table';

import type { ListPage } from '../../../lib/list-query';
import type { OrganizationsList } from '../hooks/use-organizations-list';
import type { Organization, OrganizationRow } from '../model/organization';
import type { OrganizationSortField } from '../model/organization-query';
import { useOrganizationsColumns } from './organizations-columns';

function isSortField(id: string): id is OrganizationSortField {
  return id === 'name' || id === 'created';
}

type OrganizationsTableOptions = Readonly<{
  list: OrganizationsList
  page: ListPage<OrganizationRow>
  isBusy: boolean
  onEdit: (organization: Organization) => void
  onSetSuspended: (organization: Organization, isSuspended: boolean) => void
}>;

/** A table whose rows, sorting and paging all come from outside, so each state of it is a URL. */
type OrganizationsTable = ReactTable<DataTableFeatures, OrganizationRow>;

export function useOrganizationsTable(options: OrganizationsTableOptions): OrganizationsTable {
  const { list, page: organizationPage, isBusy, onEdit, onSetSuspended } = options;
  const { query, updateQuery } = list;
  const { rows, total, page } = organizationPage;
  const columns = useOrganizationsColumns({ search: query.search, isBusy, onEdit, onSetSuspended });
  const sorting: SortingState = [{ id: query.sort.field, desc: query.sort.direction === 'desc' }];
  const pagination: PaginationState = { pageIndex: page - 1, pageSize: query.pageSize };

  return useTable({
    features: dataTableFeatures,
    columns,
    data: [...rows],
    getRowId: (organization) => organization.id,
    manualPagination: true,
    manualSorting: true,
    rowCount: total,
    state: { sorting, pagination },
    initialState: { columnPinning: { start: ['name'], end: ['actions'] } },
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
  });
}
