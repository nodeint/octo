'use client';

import type { RowData } from '@tanstack/react-table';
import * as React from 'react';

import { Box } from '../box';
import { Float } from '../float';
import { Spinner } from '../spinner';
import { Table } from '../table';
import { type DataTableInstance, LoadingContext, useDataTable } from './DataTableContext';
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
  isLoading: boolean
  empty: React.ReactNode
};

function Body({ table, isLoading, empty }: BodyProps): React.JSX.Element {
  const { rows } = table.getRowModel();
  if (rows.length === 0) {
    return (
      <Table.Body>
        {isLoading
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
    <Table.Body data-data-table="body" data-refreshing={isLoading ? '' : undefined} inert={isLoading}>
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
  const table = useDataTable('DataTable.Content');
  const isLoading = React.useContext(LoadingContext);
  const { rows } = table.getRowModel();
  const isRefreshing = isLoading && rows.length > 0;
  const headerRows = getHeaderRows(table);
  const footerRows = getFilledFooterRows(headerRows);
  return (
    // The spinner sits outside the frame, so it does not scroll with the rows.
    <Box data-data-table="content" position="relative" width="full" aria-busy={isLoading}>
      <Table.Container
        data-data-table="container"
        maxHeight={maxHeight}
        {...(table.getIsSomeColumnsPinned() ? SURFACE_PAINT : {})}
      >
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
          <Body table={table} isLoading={isLoading} empty={empty} />
          {footerRows.length > 0 && rows.length > 0 && (
            <Table.Footer {...(stickyFooter ? STICKY_FOOTER : {})}>
              {footerRows.map(({ id, headers }) => (
                <FooterRow key={id} table={table} headers={headers} />
              ))}
            </Table.Footer>
          )}
        </Table.Root>
      </Table.Container>
      {isRefreshing && (
        <Float placement="middle-center" z="chrome">
          <Spinner size="lg" />
        </Float>
      )}
    </Box>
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
