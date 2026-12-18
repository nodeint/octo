import {
  type ColumnDef,
  type ColumnPinningState,
  functionalUpdate,
  type PaginationState,
  type ReactTable,
  type RowData,
  useTable,
} from '@tanstack/react-table';
import { type DataTableFeatures, dataTableFeatures } from '@workspace/ds/data-table';

import type { ListPage } from './list-query';

type PagedTableOptions<Row extends RowData> = Readonly<{
  columns: ColumnDef<DataTableFeatures, Row>[]
  page: ListPage<Row>
  pageSize: number
  getRowId: (row: Row) => string
  /** A page size change goes back to the first page. */
  onPageChange: (page: number, pageSize: number) => void
  /** Columns pinned to either edge from the start. */
  columnPinning?: ColumnPinningState
}>;

/** A table whose rows and paging come from outside, so each page of it is a URL. It does not sort. */
export function usePagedTable<Row extends RowData>(
  options: PagedTableOptions<Row>,
): ReactTable<DataTableFeatures, Row> {
  const { columns, page, pageSize, getRowId, onPageChange, columnPinning } = options;
  const pagination: PaginationState = { pageIndex: page.page - 1, pageSize };

  return useTable({
    features: dataTableFeatures,
    columns,
    data: [...page.rows],
    getRowId,
    initialState: { columnPinning },
    manualPagination: true,
    rowCount: page.total,
    state: { pagination },
    onPaginationChange: (updater) => {
      const next = functionalUpdate(updater, pagination);
      onPageChange(next.pageSize === pageSize ? next.pageIndex + 1 : 1, next.pageSize);
    },
  });
}
