'use client';

import type * as React from 'react';

import { Pagination as PaginationBase } from '../pagination';
import { useDataTableContext } from './DataTableContext';

/**
 * A `Pagination.Root` bound to the table, hidden while there are no rows. Without children it shows the range, the
 * page size and the controls. With server-side data, set `rowCount` on the table.
 *
 * Changing the page scrolls back to the start of `Root` when that start is above the viewport.
 */
function Pagination({ pageSizeOptions, children, style, ...props }: Pagination.Props): React.JSX.Element {
  const { table, revealStart } = useDataTableContext('DataTable.Pagination');
  // Without rows there is nothing to page through; the bar keeps its space, so nothing moves when they arrive.
  const isHidden = table.getRowModel().rows.length === 0;
  const { pageIndex, pageSize } = table.state.pagination;
  return (
    <PaginationBase.Root
      page={pageIndex + 1}
      setPage={(page) => {
        // Submitting the page input unchanged, or blurring it, asks for the page already shown.
        if (page === pageIndex + 1) return;
        table.setPageIndex(page - 1);
        revealStart();
      }}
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
            onChange={(size) => {
              table.setPageSize(size);
              revealStart();
            }}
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
