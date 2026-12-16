'use client';

import type { Column, Header, Row as TableRow, RowData } from '@tanstack/react-table';
import * as React from 'react';

import type { Box } from '../box';
import { Resizer } from '../resizer';
import { Table } from '../table';
import { CellDivider } from './CellDivider';
import type { DataTableInstance } from './DataTableContext';
import type { DataTableFeatures } from './features';
import {
  type CellEdge,
  getPinnedEdge,
  getPinnedHeaderEdge,
  getPinnedHeaderProps,
  getPinnedProps,
} from './pinning';

/** The fill of the table frame and of the cells pinned over it. */
const SURFACE_PAINT = { tone: 'base', emphasis: 'surface' } as const;
/** The fill of a header or footer band. */
const BAND_PAINT = { variant: 'secondary' } as const;
const SELECTED_PAINT = BAND_PAINT;
/** The narrowest a column can be dragged: room for the cell padding and a few characters. */
const MIN_COLUMN_WIDTH = 48;

function toAriaSort(direction: false | 'asc' | 'desc'): React.AriaAttributes['aria-sort'] {
  if (direction === false) {
    return undefined;
  }
  return direction === 'asc' ? 'ascending' : 'descending';
}

/** What a row renders in each pinned region. */
type Regions<Item> = {
  start: readonly Item[]
  center: readonly Item[]
  end: readonly Item[]
};

/**
 * A row in the order of the `colgroup`: the filler takes the width the columns leave free, before the columns pinned to
 * the end, so those stay on the edge of the table.
 */
function withFiller<Item>(
  { start, center, end }: Regions<Item>,
  render: (item: Item) => React.JSX.Element,
  filler: React.JSX.Element
): React.JSX.Element[] {
  return [...start.map(render), ...center.map(render), filler, ...end.map(render)];
}

/** The `colgroup` sets every column width, so a header, its cells and the pinned offsets cannot disagree. */
function ColumnGroup({ table }: { table: DataTableInstance<RowData> }): React.JSX.Element {
  return (
    <colgroup>
      {withFiller(
        {
          start: table.getStartVisibleLeafColumns(),
          center: table.getCenterVisibleLeafColumns(),
          end: table.getEndVisibleLeafColumns(),
        },
        (column) => <col key={column.id} style={{ width: column.getSize() }} />,
        <col key="filler" data-data-table="filler" />
      )}
    </colgroup>
  );
}

/** The handle that resizes a leaf column. */
function ColumnResizer({ table, column, edge }: ColumnResizerProps): React.JSX.Element {
  const { minSize = MIN_COLUMN_WIDTH, maxSize = Number.MAX_SAFE_INTEGER } = column.columnDef;
  return (
    <Resizer
      data-data-table="resizer"
      aria-label={`Resize ${column.id} column`}
      edge={edge}
      value={column.getSize()}
      min={Math.max(minSize, MIN_COLUMN_WIDTH)}
      max={maxSize === Number.MAX_SAFE_INTEGER ? undefined : maxSize}
      onValueChange={(width) => table.setColumnSizing((sizing) => ({ ...sizing, [column.id]: width }))}
      onDoubleClick={() => column.resetSize()}
    />
  );
}

type ColumnResizerProps = {
  table: DataTableInstance<RowData>
  column: Column<DataTableFeatures, RowData>
  edge: CellEdge
};

type HeaderCellProps = {
  table: DataTableInstance<RowData>
  header: Header<DataTableFeatures, RowData>
  paint: Box.Paint
};

function HeaderCell({ table, header, paint }: HeaderCellProps): React.JSX.Element {
  const titleId = React.useId();
  const { column } = header;
  const isResizable = !header.isPlaceholder && column.columns.length === 0 && column.getCanResize();
  // A column pinned to the end is resized from its start edge, the one that moves.
  const resizeEdge = column.getIsPinned() === 'end' ? 'start' : 'end';
  // One line per edge: where the pinned region closes, else where the column is resized.
  const dividerEdge = getPinnedHeaderEdge(table, header) ?? (isResizable ? resizeEdge : undefined);
  const title = header.isPlaceholder ? null : <table.FlexRender header={header} />;
  return (
    <Table.Head
      colSpan={header.colSpan}
      aria-sort={toAriaSort(column.getIsSorted())}
      // Keeps the name of the handle out of the name of the column header.
      aria-labelledby={isResizable ? titleId : undefined}
      position="relative"
      {...getPinnedHeaderProps(header, paint)}
    >
      {isResizable ? <div id={titleId} data-data-table="title">{title}</div> : title}
      <CellDivider edge={dividerEdge} />
      {isResizable && <ColumnResizer table={table} column={column} edge={resizeEdge} />}
    </Table.Head>
  );
}

type HeaderRowProps = {
  table: DataTableInstance<RowData>
  headers: Regions<Header<DataTableFeatures, RowData>>
  paint: Box.Paint
};

function HeaderRow({ table, headers, paint }: HeaderRowProps): React.JSX.Element {
  return (
    <Table.Row>
      {withFiller(
        headers,
        (header) => <HeaderCell key={header.id} table={table} header={header} paint={paint} />,
        <Table.Head key="filler" aria-hidden data-data-table="filler" />
      )}
    </Table.Row>
  );
}

type BodyRowProps = {
  table: DataTableInstance<RowData>
  row: TableRow<DataTableFeatures, RowData>
  isLast: boolean
};

function BodyRow({ table, row, isLast }: BodyRowProps): React.JSX.Element {
  const isSelected = row.getIsSelected();
  // A pinned cell needs an opaque fill of its own: the columns scroll under it.
  const paint = isSelected ? SELECTED_PAINT : SURFACE_PAINT;
  return (
    <Table.Row
      bordered={isLast ? false : 'bottom'}
      variant={isSelected ? 'secondary' : undefined}
      data-selected={isSelected ? '' : undefined}
    >
      {withFiller(
        { start: row.getStartVisibleCells(), center: row.getCenterVisibleCells(), end: row.getEndVisibleCells() },
        (cell) => (
          <Table.Cell key={cell.id} {...getPinnedProps(cell.column, paint)}>
            <table.FlexRender cell={cell} />
            <CellDivider edge={getPinnedEdge(table, cell.column)} />
          </Table.Cell>
        ),
        <Table.Cell key="filler" aria-hidden data-data-table="filler" />
      )}
    </Table.Row>
  );
}

type FooterRowProps = {
  table: DataTableInstance<RowData>
  headers: Regions<Header<DataTableFeatures, RowData>>
};

function FooterRow({ table, headers }: FooterRowProps): React.JSX.Element {
  return (
    <Table.Row>
      {withFiller(
        headers,
        (header) => (
          <Table.Cell key={header.id} colSpan={header.colSpan} {...getPinnedHeaderProps(header, BAND_PAINT)}>
            {header.isPlaceholder ? null : <table.FlexRender footer={header} />}
            <CellDivider edge={getPinnedHeaderEdge(table, header)} />
          </Table.Cell>
        ),
        <Table.Cell key="filler" aria-hidden data-data-table="filler" />
      )}
    </Table.Row>
  );
}

type HeaderRegions = {
  id: string
  headers: Regions<Header<DataTableFeatures, RowData>>
};

/** The header groups of every depth, each split into the pinned regions. */
function getHeaderRows(table: DataTableInstance<RowData>): HeaderRegions[] {
  const start = table.getStartHeaderGroups();
  const center = table.getCenterHeaderGroups();
  const end = table.getEndHeaderGroups();
  return table.getHeaderGroups().map((headerGroup, depth) => ({
    id: headerGroup.id,
    headers: {
      start: start[depth]?.headers ?? [],
      center: center[depth]?.headers ?? [],
      end: end[depth]?.headers ?? [],
    },
  }));
}

function hasFooter(header: Header<DataTableFeatures, RowData>): boolean {
  return !header.isPlaceholder && header.column.columnDef.footer !== undefined;
}

/** The footer rows that have something to show: a column without `footer` leaves its cell empty. */
function getFilledFooterRows(headerRows: HeaderRegions[]): HeaderRegions[] {
  return headerRows
    .filter(({ headers }) => [...headers.start, ...headers.center, ...headers.end].some(hasFooter))
    .reverse();
}

export {
  BAND_PAINT, BodyRow, ColumnGroup, FooterRow, getFilledFooterRows, getHeaderRows, HeaderRow, SURFACE_PAINT,
};
