'use client';

import type { Row as TableRow, RowData } from '@tanstack/react-table';
import * as React from 'react';

import { Checkbox } from '../checkbox';
import { type DataTableInstance, LoadingContext } from './DataTableContext';
import type { DataTableFeatures } from './features';

/** The header check box: selects or clears every row of the current page. */
function SelectAll<TData extends RowData>({ table }: SelectAll.Props<TData>): React.JSX.Element {
  const isLoading = React.useContext(LoadingContext);
  const isAllSelected = table.getIsAllPageRowsSelected();
  return (
    <Checkbox.Root
      aria-label="Select all rows on this page"
      disabled={isLoading}
      checked={isAllSelected}
      indeterminate={!isAllSelected && table.getIsSomePageRowsSelected()}
      onCheckedChange={(checked) => table.toggleAllPageRowsSelected(checked)}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DataTable.SelectAll.Props`
namespace SelectAll {
  export type Props<TData extends RowData> = {
    /** The table of the header context. */
    table: Pick<
      DataTableInstance<TData>,
      'getIsAllPageRowsSelected' | 'getIsSomePageRowsSelected' | 'toggleAllPageRowsSelected'
    >
  };
}

/** The check box of one row. */
function SelectRow<TData extends RowData>({ row }: SelectRow.Props<TData>): React.JSX.Element {
  return (
    <Checkbox.Root
      aria-label="Select row"
      checked={row.getIsSelected()}
      disabled={!row.getCanSelect()}
      onCheckedChange={(checked) => row.toggleSelected(checked)}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DataTable.SelectRow.Props`
namespace SelectRow {
  export type Props<TData extends RowData> = {
    /** The row of the cell context. */
    row: TableRow<DataTableFeatures, TData>
  };
}

export { SelectAll, SelectRow };
