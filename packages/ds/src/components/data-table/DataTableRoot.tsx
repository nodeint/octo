'use client';

import type { RowData } from '@tanstack/react-table';
import type * as React from 'react';

import { Stack } from '../stack';
import { DataTableContext, type DataTableInstance, LoadingContext } from './DataTableContext';

/** Holds the table for its parts and stacks them: toolbar, `Content`, then `Pagination`. */
function Root<TData extends RowData>({
  table,
  loading = false,
  gap = 'md',
  ...props
}: Root.Props<TData>): React.JSX.Element {
  return (
    // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion -- rows go back to their table
    <DataTableContext.Provider value={table as unknown as DataTableInstance<RowData>}>
      <LoadingContext.Provider value={loading}>
        <Stack data-data-table="root" gap={gap} {...props} />
      </LoadingContext.Provider>
    </DataTableContext.Provider>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DataTable.Root.Props`
namespace Root {
  export type Props<TData extends RowData> = Stack.Props & {
    /** The instance from `useTable`, built with `dataTableFeatures`. */
    table: DataTableInstance<TData>
    /**
     * The rows are on their way. Without rows `Content` shows placeholder rows in place of `empty`; with rows it keeps
     * them, dimmed and inert under a spinner.
     */
    loading?: boolean
  };
}

export { Root };
