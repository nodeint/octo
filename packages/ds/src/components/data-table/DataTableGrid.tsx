'use client';

import type { Row, RowData } from '@tanstack/react-table';
import * as React from 'react';

import { getHiddenRanges } from '../../lib/responsive';
import { Box } from '../box';
import { Grid as GridBase } from '../grid';
import { useDataTableContext } from './DataTableContext';
import type { DataTableFeatures } from './features';
import { RowsFrame } from './RowsFrame';
import { getPlaceholderCount, getRowsState } from './rowsState';

/**
 * The rows of the current page as a grid of items, shown while the view of `Root` is `grid`. Name the row type of the
 * `Root` table as the type argument, `<DataTable.Grid<User>>`: it is not checked against that table.
 */
function Grid<TData extends RowData = RowData>({
  children,
  skeleton,
  empty,
  ...props
}: Grid.Props<TData>): React.JSX.Element | null {
  const { table, loading, viewRuns } = useDataTableContext('DataTable.Grid');
  if (!viewRuns.some((run) => run.value === 'grid')) return null;

  const hiddenRanges = getHiddenRanges(viewRuns, (run) => run.value === 'grid');

  // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion -- rows of the table given to `Root`
  const rows = table.getRowModel().rows as unknown as Row<DataTableFeatures, TData>[];
  const state = getRowsState(loading, rows.length);
  if (state === 'empty') {
    const message = empty === undefined ? <Box textAlign="center" py="xl">No results.</Box> : empty;
    // `empty` can be any node, so only a box around it can take the attribute.
    return hiddenRanges === undefined ? <>{message}</> : <Box data-data-table-hide={hiddenRanges}>{message}</Box>;
  }
  return (
    <RowsFrame data-data-table="grid-frame" data-data-table-hide={hiddenRanges} state={state}>
      {state === 'placeholder'
        ? (
            // The two grids have their own keys, so no item inherits a placeholder whose index equals its row id.
            <GridBase key="placeholder" {...props} data-data-table="grid-placeholder" aria-hidden>
              {Array.from({ length: getPlaceholderCount(table.state.pagination.pageSize) }, (_, index) => (
                <React.Fragment key={index}>{skeleton}</React.Fragment>
              ))}
            </GridBase>
          )
        : (
            <GridBase
              key="rows"
              {...props}
              data-data-table="grid"
              data-refreshing={state === 'refreshing' ? '' : undefined}
              inert={state === 'refreshing'}
            >
              {rows.map((row) => <React.Fragment key={row.id}>{children(row)}</React.Fragment>)}
            </GridBase>
          )}
    </RowsFrame>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DataTable.Grid.Props`
namespace Grid {
  export type Props<TData extends RowData = RowData> = Omit<GridBase.Props, 'children'> & {
    /** Renders the item of one row. */
    children: (row: Row<DataTableFeatures, TData>) => React.ReactNode
    /** One placeholder item, repeated in the same columns while loading without rows. */
    skeleton: React.ReactNode
    /** What stands in place of the grid when there are no rows. */
    empty?: React.ReactNode
  };
}

export { Grid };
