'use client';

import type { RowData } from '@tanstack/react-table';
import type * as React from 'react';

import { Box } from '../box';
import { ScrollArea } from '../scroll-area';
import { Table } from '../table';
import { type DataTableInstance, useDataTableContext } from './DataTableContext';
import { RowsFrame } from './RowsFrame';
import { getRowsState, type RowsState } from './rowsState';
import { SkeletonRows } from './SkeletonRows';
import {
  BAND_PAINT,
  BodyRow,
  ColumnGroup,
  FooterRow,
  getFilledFooterRows,
  getHeaderRows,
  HeaderRow,
  SURFACE_PAINT,
} from './TableRows';

type BodyProps = {
  table: DataTableInstance<RowData>
  state: RowsState
  empty: React.ReactNode
};

function Body({ table, state, empty }: BodyProps): React.JSX.Element {
  const { rows } = table.getRowModel();
  if (state === 'placeholder' || state === 'empty') {
    return (
      <Table.Body>
        {state === 'placeholder'
          ? <SkeletonRows table={table} paint={SURFACE_PAINT} />
          : (
              <Table.Row>
                <Table.Cell colSpan={table.getVisibleLeafColumns().length + 1} textAlign="center" py="xl">
                  {empty}
                </Table.Cell>
              </Table.Row>
            )}
      </Table.Body>
    );
  }
  return (
    <Table.Body data-data-table="body" data-refreshing={state === 'refreshing' ? '' : undefined} inert={state === 'refreshing'}>
      {rows.map((row, index) => (
        <BodyRow key={row.id} table={table} row={row} isLast={index === rows.length - 1} />
      ))}
    </Table.Body>
  );
}

// Above the pinned body cells, which are `raised`.
const STICKY_HEADER = { position: 'sticky', top: '0', z: 'chrome', ...BAND_PAINT } as const;

const STICKY_FOOTER = { position: 'sticky', bottom: '0', z: 'chrome' } as const;

/**
 * The table of the current page: a header from the column definitions, then the rows with a footer when a column
 * defines `footer`, or `empty` without rows. Each column is as wide as its `size` (150 by default) and is resized from
 * its header unless its definition sets `enableResizing: false`; a filler takes the width left free. Columns in the
 * table's `columnPinning` state stay in view while the others scroll.
 */
function Content({
  empty = 'No results.',
  stickyHeader = false,
  stickyFooter = false,
  maxHeight,
  children,
  style,
  ...props
}: Content.Props): React.JSX.Element {
  const { table, loading } = useDataTableContext('DataTable.Content');
  const { rows } = table.getRowModel();
  const state = getRowsState(loading, rows.length);
  const headerRows = getHeaderRows(table);
  const footerRows = getFilledFooterRows(headerRows);
  return (
    <RowsFrame data-data-table="content" state={state}>
      <ScrollArea.Root
        data-data-table="container"
        orientation="both"
        render={<Box bordered radius="md" {...(table.getIsSomeColumnsPinned() ? SURFACE_PAINT : {})} />}
      >
        <ScrollArea.Viewport orientation="both" render={<Box maxHeight={maxHeight} />}>
          <ScrollArea.Content>
            <Table.Root data-data-table="table" style={{ minWidth: table.getTotalSize(), ...style }} {...props}>
              {children}
              <ColumnGroup table={table} />
              <Table.Header {...(stickyHeader ? STICKY_HEADER : {})}>
                {headerRows.map(({ id, headers }) => (
                  <HeaderRow
                    key={id}
                    table={table}
                    headers={headers}
                    paint={stickyHeader ? BAND_PAINT : SURFACE_PAINT}
                  />
                ))}
              </Table.Header>
              <Body table={table} state={state} empty={empty} />
              {footerRows.length > 0 && rows.length > 0 && (
                <Table.Footer {...(stickyFooter ? STICKY_FOOTER : {})}>
                  {footerRows.map(({ id, headers }) => (
                    <FooterRow key={id} table={table} headers={headers} />
                  ))}
                </Table.Footer>
              )}
            </Table.Root>
          </ScrollArea.Content>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar orientation="vertical"><ScrollArea.Thumb /></ScrollArea.Scrollbar>
        <ScrollArea.Scrollbar orientation="horizontal"><ScrollArea.Thumb /></ScrollArea.Scrollbar>
        <ScrollArea.Corner />
      </ScrollArea.Root>
    </RowsFrame>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DataTable.Content.Props`
namespace Content {
  export type Props = Table.Root.Props & {
    /** What the body shows when there are no rows. */
    empty?: React.ReactNode
    /** Keeps the header in view while the rows scroll. Needs `maxHeight`. */
    stickyHeader?: boolean
    /** Keeps the footer in view while the rows scroll. Needs `maxHeight`. */
    stickyFooter?: boolean
    /** The tallest the table frame grows before its rows scroll; see `Box` `maxHeight`. */
    maxHeight?: Box.Height | 'available'
  };
}

export { Content };
