import type { Column, Header, RowData } from '@tanstack/react-table';
import type * as React from 'react';

import type { Box } from '../box';
import type { DataTableFeatures } from './features';

/** A subset of the Box props that every cell tag takes. */
type PinnedProps = Box.Paint & {
  position?: Box.Position
  z?: Box.Z
  style?: React.CSSProperties
};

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
  let leaf = header;
  while (leaf.subHeaders.length > 0) {
    const [first] = leaf.subHeaders;
    const next = first.column.getIsPinned() === 'end' ? leaf.subHeaders.at(-1) : first;
    leaf = next ?? first;
  }
  return getPinnedProps(leaf.column, header.getSize(), paint);
}

export { getPinnedHeaderProps, getPinnedProps };
