'use client';

import type { RowData } from '@tanstack/react-table';
import * as React from 'react';

import { useControllableState } from '../../lib/controllable-state';
import { type Responsive, splitResponsive, useResponsive } from '../../lib/responsive';
import { Stack } from '../stack';
import { DataTableContext, type DataTableInstance, type View } from './DataTableContext';
import { findScrollportTop, scrollToStartIfAbove } from './scrollToStartIfAbove';

/** Holds the table for its parts and stacks them: toolbar, `Content` or `Grid`, then `Pagination`. */
function Root<TData extends RowData>({
  table,
  loading = false,
  view: viewProp,
  defaultView = 'table',
  onViewChange,
  gap = 'md',
  ref,
  ...props
}: Root.Props<TData>): React.JSX.Element {
  const [view, setView] = useControllableState<Responsive<View>, View>(viewProp, defaultView, onViewChange);
  const resolvedView = useResponsive(view);
  const viewRuns = React.useMemo(() => splitResponsive(resolvedView ?? view), [resolvedView, view]);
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
    () => ({ table: table as unknown as DataTableInstance<RowData>, loading, viewRuns, setView, revealStart }),
    [table, loading, viewRuns, setView, revealStart]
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
    /**
     * The view, when the parent controls it: one for every viewport, or one per breakpoint. A view per breakpoint is
     * chosen by CSS until hydration ends, so the server markup holds both views.
     */
    view?: Responsive<View>
    /** The view to start in. `table` shows `Content`, `grid` shows `Grid`. */
    defaultView?: View
    onViewChange?: (view: View) => void
  };
}

export { Root };
