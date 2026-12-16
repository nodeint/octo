'use client';

import type * as React from 'react';

import { Pagination as PaginationBase } from '../pagination';
import { useDataTable } from './DataTableContext';

/**
 * A `Pagination.Root` bound to the table, hidden while there are no rows. Without children it shows the range, the
 * page size and the controls. With server-side data, set `rowCount` on the table.
 */
function Pagination({ pageSizeOptions, children, style, ...props }: Pagination.Props): React.JSX.Element {
  const table = useDataTable('DataTable.Pagination');
  // Without rows there is nothing to page through; the bar keeps its space, so nothing moves when they arrive.
  const isHidden = table.getRowModel().rows.length === 0;
  const { pageIndex, pageSize } = table.state.pagination;
  return (
    <PaginationBase.Root
      page={pageIndex + 1}
      setPage={(page) => table.setPageIndex(page - 1)}
      perPage={pageSize}
      totalCount={table.getRowCount()}
      style={isHidden ? { ...style, visibility: 'hidden' } : style}
      {...props}
    >
      {children ?? (
        <>
          <PaginationBase.Info />
          <PaginationBase.Separator />
          <PaginationBase.PageSize
            value={pageSize}
            options={pageSizeOptions}
            onChange={(size) => table.setPageSize(size)}
          />
          <PaginationBase.Controls />
        </>
      )}
    </PaginationBase.Root>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DataTable.Pagination.Props`
namespace Pagination {
  export type Props = Omit<PaginationBase.Root.Props, 'page' | 'setPage' | 'perPage' | 'totalCount'> & {
    /** The page sizes offered by the default parts. */
    pageSizeOptions?: PaginationBase.PageSize.Props['options']
  };
}

export { Pagination };
