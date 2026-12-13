import type { Column, Header, ReactTable, RowData } from '@tanstack/react-table';
import type * as React from 'react';

import type { Box } from '../box';
import type { DataTableFeatures } from './features';

/** A subset of the Box props that every cell tag takes. */
type PinnedProps = Box.Paint & {
  position?: Box.Position
  z?: Box.Z
  style?: React.CSSProperties
};

type PinnedEdge = 'start' | 'end';

type PinnedTable = Pick<
  ReactTable<DataTableFeatures, RowData>,
  'getStartVisibleLeafColumns' | 'getEndVisibleLeafColumns'
>;

/** The leaf header at one end of a header: of its first sub header all the way down, or of its last. */
function getLeafHeader(
  header: Header<DataTableFeatures, RowData>,
  end: PinnedEdge
): Header<DataTableFeatures, RowData> {
  const next = end === 'start' ? header.subHeaders[0] : header.subHeaders.at(-1);
  return next === undefined ? header : getLeafHeader(next, end);
}

/**
 * The side of the pinned columns this leaf column closes, where the scrolling columns pass under: `start` for the last
 * column pinned to the start, `end` for the first one pinned to the end.
 */
function getPinnedEdge(table: PinnedTable, column: Column<DataTableFeatures, RowData>): PinnedEdge | undefined {
  if (table.getStartVisibleLeafColumns().at(-1)?.id === column.id) {
    return 'start';
  }
  return table.getEndVisibleLeafColumns()[0]?.id === column.id ? 'end' : undefined;
}

/** The edge a header or footer cell closes. A group closes it with the leaf that faces the scrolling columns. */
function getPinnedHeaderEdge(table: PinnedTable, header: Header<DataTableFeatures, RowData>): PinnedEdge | undefined {
  const isEnd = getLeafHeader(header, 'start').column.getIsPinned() === 'end';
  return getPinnedEdge(table, getLeafHeader(header, isEnd ? 'start' : 'end').column);
}

/**
 * The Box props that hold a cell of a pinned column to its edge; none for a column that is not pinned. `column` is the
 * leaf column the offset is measured from. The cell takes `width`, which the offsets of its neighbors count on.
 */
function getPinnedProps(column: Column<DataTableFeatures, RowData>, width: number, paint: Box.Paint): PinnedProps {
  const side = column.getIsPinned();
  if (side === false) {
    return {};
  }
  return {
    ...paint,
    position: 'sticky',
    z: 'raised',
    style: {
      width,
      minWidth: width,
      ...(side === 'start'
        ? { insetInlineStart: column.getStart('start') }
        : { insetInlineEnd: column.getAfter('end') }),
    },
  };
}

/** The props of a header or footer cell. A group takes its offset from the leaf nearest the edge it is pinned to. */
function getPinnedHeaderProps(header: Header<DataTableFeatures, RowData>, paint: Box.Paint): PinnedProps {
  const isEnd = getLeafHeader(header, 'start').column.getIsPinned() === 'end';
  const { column } = getLeafHeader(header, isEnd ? 'end' : 'start');
  return getPinnedProps(column, header.getSize(), paint);
}

export { getPinnedEdge, getPinnedHeaderEdge, getPinnedHeaderProps, getPinnedProps };
export type { PinnedEdge };
