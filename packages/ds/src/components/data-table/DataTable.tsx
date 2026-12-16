'use client';

import type { Column, Header, ReactTable, Row as TableRow, RowData } from '@tanstack/react-table';
import * as React from 'react';

import { Box } from '../box';
import { Checkbox } from '../checkbox';
import { DropdownMenu } from '../dropdown-menu';
import { Float } from '../float';
import { Icon } from '../icon';
import { Input } from '../input';
import { List } from '../list';
import { Pagination as PaginationBase } from '../pagination';
import { Resizer } from '../resizer';
import { Spinner } from '../spinner';
import { Stack } from '../stack';
import { Table } from '../table';
import { CellDivider } from './CellDivider';
import type { DataTableFeatures } from './features';
import {
  type CellEdge,
  getPinnedEdge,
  getPinnedHeaderEdge,
  getPinnedHeaderProps,
  getPinnedProps,
} from './pinning';
import { SkeletonRows } from './SkeletonRows';

type DataTableInstance<TData extends RowData> = ReactTable<DataTableFeatures, TData>;

/** The fill of the table frame and of the cells pinned over it. */
const SURFACE_PAINT = { tone: 'base', emphasis: 'surface' } as const;
/** The fill of a header or footer band. */
const BAND_PAINT = { variant: 'secondary' } as const;
const SELECTED_PAINT = BAND_PAINT;
/** The narrowest a column can be dragged: room for the cell padding and a few characters. */
const MIN_COLUMN_WIDTH = 48;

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

/** Holds the table for its parts and stacks them: toolbar, `Content`, then `Pagination`. */
function Root<TData extends RowData>({
  table,
  loading = false,
  gap = 'md',
  ...props
}: Root.Props<TData>): React.JSX.Element {
  return (
    // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion -- rows go back to their table
    <DataTableContext.Provider value={table as unknown as DataTableInstance<RowData>}>
      <LoadingContext.Provider value={loading}>
        <Stack data-data-table="root" gap={gap} {...props} />
      </LoadingContext.Provider>
    </DataTableContext.Provider>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DataTable.Root.Props`
namespace Root {
  export type Props<TData extends RowData> = Stack.Props & {
    /** The instance from `useTable`, built with `dataTableFeatures`. */
    table: DataTableInstance<TData>
    /**
     * The rows are on their way. Without rows `Content` shows placeholder rows and `Pagination` is hidden; with rows it
     * keeps them, dimmed and inert under a spinner.
     */
    loading?: boolean
  };
}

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

// Above the pinned body cells, which are `raised`.
const STICKY_HEADER = { position: 'sticky', top: '0', z: 'chrome', ...BAND_PAINT } as const;

const STICKY_FOOTER = { position: 'sticky', bottom: '0', z: 'chrome' } as const;

/**
 * The table of the current page: a header from the column definitions, the rows, or `empty` without rows, and a
 * footer when a column defines `footer`. Each column is as wide as its `size` (150 by default) and is resized from its
 * header unless its definition sets `enableResizing: false`; a filler takes the width left free. Columns in the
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
  const isFirstLoad = isLoading && rows.length === 0;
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
          {footerRows.length > 0 && !isFirstLoad && (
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

function toSortIcon(direction: false | 'asc' | 'desc'): Icon.Props['name'] {
  if (direction === false) {
    return 'chevrons-up-down';
  }
  return direction === 'asc' ? 'arrow-up' : 'arrow-down';
}

/**
 * A header title. On a sortable column it opens a menu to sort, and to hide the column if it can be hidden; on any
 * other column it is the title alone.
 */
function ColumnHeader<TData extends RowData, TValue>({
  column,
  title,
}: ColumnHeader.Props<TData, TValue>): React.ReactNode {
  if (!column.getCanSort()) {
    return title;
  }
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger data-data-table="column-header" variant="ghost" size="sm" flush="x">
        {title}
        <Icon name={toSortIcon(column.getIsSorted())} size="xs" />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Positioner>
          <DropdownMenu.Popup>
            <DropdownMenu.Content>
              <DropdownMenu.Item onClick={() => column.toggleSorting(false)}>
                <Icon name="arrow-up" />
                <List.ItemTitle>Ascending</List.ItemTitle>
              </DropdownMenu.Item>
              <DropdownMenu.Item onClick={() => column.toggleSorting(true)}>
                <Icon name="arrow-down" />
                <List.ItemTitle>Descending</List.ItemTitle>
              </DropdownMenu.Item>
              {column.getCanHide() && (
                <>
                  <DropdownMenu.Separator />
                  <DropdownMenu.Item onClick={() => column.toggleVisibility(false)}>
                    <Icon name="eye-off" />
                    <List.ItemTitle>Hide</List.ItemTitle>
                  </DropdownMenu.Item>
                </>
              )}
            </DropdownMenu.Content>
          </DropdownMenu.Popup>
        </DropdownMenu.Positioner>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DataTable.ColumnHeader.Props`
namespace ColumnHeader {
  export type Props<TData extends RowData, TValue> = {
    /** The column of the header context. */
    column: Column<DataTableFeatures, TData, TValue>
    title: React.ReactNode
  };
}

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

/** A text input that filters one column. */
function Filter({ columnId, ...props }: Filter.Props): React.JSX.Element {
  const column = getColumnOrThrow(useDataTable('DataTable.Filter'), columnId);
  const filterValue = column.getFilterValue();
  return (
    <Input
      data-data-table="filter"
      value={typeof filterValue === 'string' ? filterValue : ''}
      onValueChange={(value) => column.setFilterValue(value)}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DataTable.Filter.Props`
namespace Filter {
  export type Props = Omit<Input.Props, 'value' | 'onValueChange'> & {
    /** The id of the column to filter. */
    columnId: string
  };
}

/** A menu of check items that shows and hides the columns that can be hidden. */
function ViewOptions({ labels, children = 'View', ...props }: ViewOptions.Props): React.JSX.Element {
  const table = useDataTable('DataTable.ViewOptions');
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger data-data-table="view-options" {...props}>
        <Icon name="settings2" />
        {children}
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Positioner align="end">
          <DropdownMenu.Popup>
            <DropdownMenu.Content>
              {table.getAllLeafColumns().filter((column) => column.getCanHide()).map((column) => (
                <DropdownMenu.CheckboxItem
                  key={column.id}
                  checked={column.getIsVisible()}
                  onCheckedChange={(checked) => column.toggleVisibility(checked)}
                >
                  <List.ItemTitle>{labels?.[column.id] ?? column.id}</List.ItemTitle>
                  <DropdownMenu.CheckboxItemIndicator render={<List.ItemAddon align="end" />}>
                    <Icon name="check" />
                  </DropdownMenu.CheckboxItemIndicator>
                </DropdownMenu.CheckboxItem>
              ))}
            </DropdownMenu.Content>
          </DropdownMenu.Popup>
        </DropdownMenu.Positioner>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DataTable.ViewOptions.Props`
namespace ViewOptions {
  export type Props = DropdownMenu.Trigger.Props & {
    /** The name of each column in the menu, by column id. A column left out shows its id. */
    labels?: Readonly<Record<string, React.ReactNode>>
  };
}

/**
 * A `Pagination.Root` bound to the table. Without children it shows the range, the page size and the controls.
 * With server-side data, set `rowCount` on the table.
 */
function Pagination({ pageSizeOptions, children, style, ...props }: Pagination.Props): React.JSX.Element {
  const table = useDataTable('DataTable.Pagination');
  // Before the first rows there is no count to show; the bar keeps its space, so nothing moves when they arrive.
  const isFirstLoad = React.useContext(LoadingContext) && table.getRowModel().rows.length === 0;
  const { pageIndex, pageSize } = table.state.pagination;
  return (
    <PaginationBase.Root
      page={pageIndex + 1}
      setPage={(page) => table.setPageIndex(page - 1)}
      perPage={pageSize}
      totalCount={table.getRowCount()}
      style={isFirstLoad ? { ...style, visibility: 'hidden' } : style}
      {...props}
    >
      {children ?? (
        <>
          <PaginationBase.Info />
          <PaginationBase.Separator />
          <PaginationBase.PageSize
            value={pageSize}
            options={pageSizeOptions}
            onChange={(size) => table.setPageSize(size)}
          />
          <PaginationBase.Controls />
        </>
      )}
    </PaginationBase.Root>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DataTable.Pagination.Props`
namespace Pagination {
  export type Props = Omit<PaginationBase.Root.Props, 'page' | 'setPage' | 'perPage' | 'totalCount'> & {
    /** The page sizes offered by the default parts. */
    pageSizeOptions?: PaginationBase.PageSize.Props['options']
  };
}

export { ColumnHeader, Content, Filter, Pagination, Root, SelectAll, SelectRow, ViewOptions };
