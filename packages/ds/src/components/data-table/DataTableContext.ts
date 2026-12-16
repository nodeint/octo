'use client';

import type { Column, ReactTable, RowData } from '@tanstack/react-table';
import * as React from 'react';

import type { ResponsiveRun } from '../../lib/responsive';
import type { DataTableFeatures } from './features';

type DataTableInstance<TData extends RowData> = ReactTable<DataTableFeatures, TData>;

/** How `Root` shows the rows: as `Content` or as `Grid`. */
type View = 'table' | 'grid';

type ContextValue = {
  table: DataTableInstance<RowData>
  loading: boolean
  /** The view per range of viewports: one run once the viewport is known, and one per change of view before. */
  viewRuns: readonly ResponsiveRun<View>[]
  setView: (view: View) => void
  /** Scrolls back to the start of `Root` when it is above the viewport. */
  revealStart: () => void
};

const DataTableContext = React.createContext<ContextValue | null>(null);

function useDataTableContext(part: string): ContextValue {
  const context = React.useContext(DataTableContext);
  if (context === null) {
    throw new Error(`[DataTable] ${part} must be rendered inside DataTable.Root`);
  }
  return context;
}

function useDataTable(part: string): DataTableInstance<RowData> {
  return useDataTableContext(part).table;
}

function getColumnOrThrow(table: DataTableInstance<RowData>, columnId: string): Column<DataTableFeatures, RowData> {
  const column = table.getColumn(columnId);
  if (column === undefined) {
    throw new Error(`[DataTable] no column with id "${columnId}"`);
  }
  return column;
}

export { DataTableContext, type DataTableInstance, getColumnOrThrow, useDataTable, useDataTableContext, type View };
