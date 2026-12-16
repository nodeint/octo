'use client';

import type { RowData } from '@tanstack/react-table';
import * as React from 'react';

import { useControllableState } from '../../lib/controllable-state';
import { Stack } from '../stack';
import { DataTableContext, type DataTableInstance, type View } from './DataTableContext';

/** Holds the table for its parts and stacks them: toolbar, `Content` or `Grid`, then `Pagination`. */
function Root<TData extends RowData>({
  table,
  loading = false,
  view: viewProp,
  defaultView = 'table',
  onViewChange,
  gap = 'md',
  ...props
}: Root.Props<TData>): React.JSX.Element {
  const [view, setView] = useControllableState(viewProp, defaultView, onViewChange);
  const value = React.useMemo(
    // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion -- rows go back to their table
    () => ({ table: table as unknown as DataTableInstance<RowData>, loading, view, setView }),
    [table, loading, view, setView]
  );
  return (
    <DataTableContext.Provider value={value}>
      <Stack data-data-table="root" gap={gap} {...props} />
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
    /** The view, when the parent controls it. */
    view?: View
    /** The view to start in. `table` shows `Content`, `grid` shows `Grid`. */
    defaultView?: View
    onViewChange?: (view: View) => void
  };
}

export { Root };
