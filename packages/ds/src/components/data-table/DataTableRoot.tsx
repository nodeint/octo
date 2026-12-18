'use client';

import type { RowData } from '@tanstack/react-table';
import * as React from 'react';

import { Stack } from '../stack';
import { DataTableContext, type DataTableInstance } from './DataTableContext';
import { findScrollportTop, scrollToStartIfAbove } from './scrollToStartIfAbove';

/**
 * Holds the table for its parts and stacks them: toolbar, `DataTable.Content` or `DataGrid.Content`, then `Pagination`.
 */
function Root<TData extends RowData>({
  table,
  loading = false,
  gap = 'md',
  ref,
  ...props
}: Root.Props<TData>): React.JSX.Element {
  const rootRef = React.useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-non-null-assertion -- the handle is made after the root has mounted
  React.useImperativeHandle(ref, () => rootRef.current!, []);
  const revealStart = React.useCallback(() => {
    if (rootRef.current === null) {
      throw new Error('[DataTable] Root has no element to scroll to');
    }
    scrollToStartIfAbove(rootRef.current, findScrollportTop(rootRef.current));
  }, []);
  const value = React.useMemo(
    // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion -- rows go back to their table
    () => ({ table: table as unknown as DataTableInstance<RowData>, loading, revealStart }),
    [table, loading, revealStart]
  );
  return (
    <DataTableContext.Provider value={value}>
      <Stack ref={rootRef} data-data-table="root" gap={gap} {...props} />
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
