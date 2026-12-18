'use client';

import type { Row, RowData } from '@tanstack/react-table';
import * as React from 'react';

import { Box } from '../box';
import { useDataTableContext } from '../data-table/DataTableContext';
import type { DataTableFeatures } from '../data-table/features';
import { RowsFrame } from '../data-table/RowsFrame';
import { getPlaceholderCount, getRowsState } from '../data-table/rowsState';
import { Grid as GridBase } from '../grid';

/**
 * The rows of the current page as a grid of items, in place of `DataTable.Content`. Name the row type of the
 * `Root` table as the type argument, `<DataGrid.Content<User>>`: it is not checked against that table.
 */
function Content<TData extends RowData = RowData>({
  children,
  skeleton,
  empty,
  ...props
}: Content.Props<TData>): React.JSX.Element {
  const { table, loading } = useDataTableContext('DataGrid.Content');
  // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion -- rows of the table given to `Root`
  const rows = table.getRowModel().rows as unknown as Row<DataTableFeatures, TData>[];
  const state = getRowsState(loading, rows.length);
  if (state === 'empty') {
    return <>{empty === undefined ? <Box textAlign="center" py="xl">No results.</Box> : empty}</>;
  }
  return (
    <RowsFrame data-data-grid="frame" state={state}>
      {state === 'placeholder'
        ? (
            // The two grids have their own keys, so no item inherits a placeholder whose index equals its row id.
            <GridBase key="placeholder" {...props} data-data-grid="placeholder" aria-hidden>
              {Array.from({ length: getPlaceholderCount(table.state.pagination.pageSize) }, (_, index) => (
                <React.Fragment key={index}>{skeleton}</React.Fragment>
              ))}
            </GridBase>
          )
        : (
            <GridBase
              key="rows"
              {...props}
              data-data-grid="content"
              data-refreshing={state === 'refreshing' ? '' : undefined}
              inert={state === 'refreshing'}
            >
              {rows.map((row) => <React.Fragment key={row.id}>{children(row)}</React.Fragment>)}
            </GridBase>
          )}
    </RowsFrame>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DataGrid.Content.Props`
namespace Content {
  export type Props<TData extends RowData = RowData> = Omit<GridBase.Props, 'children'> & {
    /** Renders the item of one row. */
    children: (row: Row<DataTableFeatures, TData>) => React.ReactNode
    /** One placeholder item, repeated in the same columns while loading without rows. */
    skeleton: React.ReactNode
    /** What stands in place of the grid when there are no rows. */
    empty?: React.ReactNode
  };
}

export { Content };
