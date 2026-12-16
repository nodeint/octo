'use client';

import type { Column, ReactTable, RowData } from '@tanstack/react-table';
import * as React from 'react';

import type { DataTableFeatures } from './features';

type DataTableInstance<TData extends RowData> = ReactTable<DataTableFeatures, TData>;

const DataTableContext = React.createContext<DataTableInstance<RowData> | null>(null);
const LoadingContext = React.createContext(false);

function useDataTable(part: string): DataTableInstance<RowData> {
  const table = React.useContext(DataTableContext);
  if (table === null) {
    throw new Error(`[DataTable] ${part} must be rendered inside DataTable.Root`);
  }
  return table;
}

function getColumnOrThrow(table: DataTableInstance<RowData>, columnId: string): Column<DataTableFeatures, RowData> {
  const column = table.getColumn(columnId);
  if (column === undefined) {
    throw new Error(`[DataTable] no column with id "${columnId}"`);
  }
  return column;
}

export { DataTableContext, type DataTableInstance, getColumnOrThrow, LoadingContext, useDataTable };
