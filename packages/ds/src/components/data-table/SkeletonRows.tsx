import type { Column, ReactTable, RowData } from '@tanstack/react-table';

import type { Box } from '../box';
import { Skeleton } from '../skeleton';
import { Table } from '../table';
import { CellDivider } from './CellDivider';
import type { DataTableFeatures } from './features';
import { getPinnedEdge, getPinnedProps } from './pinning';

/** Enough to read as a table without a large page size making a very tall placeholder. */
const MAX_ROWS = 10;

type RowProps = {
  table: ReactTable<DataTableFeatures, RowData>
  paint: Box.Paint
};

function SkeletonRow({ table, paint, isLast }: RowProps & { isLast: boolean }): React.JSX.Element {
  const renderCell = (column: Column<DataTableFeatures, RowData>) => (
    <Table.Cell key={column.id} {...getPinnedProps(column, paint)}>
      <Skeleton size="sm" />
      <CellDivider edge={getPinnedEdge(table, column)} />
    </Table.Cell>
  );
  return (
    <Table.Row aria-hidden data-data-table="skeleton-row" bordered={isLast ? false : 'bottom'}>
      {table.getStartVisibleLeafColumns().map(renderCell)}
      {table.getCenterVisibleLeafColumns().map(renderCell)}
      <Table.Cell data-data-table="filler" />
      {table.getEndVisibleLeafColumns().map(renderCell)}
    </Table.Row>
  );
}

/** Placeholder rows in the shape of the visible columns, as many as the page will hold up to a limit. */
function SkeletonRows({ table, paint }: RowProps): React.JSX.Element[] {
  const count = Math.min(table.state.pagination.pageSize, MAX_ROWS);
  return Array.from({ length: count }, (_, index) => (
    <SkeletonRow key={index} table={table} paint={paint} isLast={index === count - 1} />
  ));
}

export { SkeletonRows };
