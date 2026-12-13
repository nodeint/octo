'use client';

import type { Column, HeaderGroup, ReactTable, Row as TableRow, RowData } from '@tanstack/react-table';
import * as React from 'react';

import { Checkbox } from '../checkbox';
import { DropdownMenu } from '../dropdown-menu';
import { Icon } from '../icon';
import { Input } from '../input';
import { List } from '../list';
import { Pagination as PaginationBase } from '../pagination';
import { Stack } from '../stack';
import { Table } from '../table';
import type { DataTableFeatures } from './features';

type DataTableInstance<TData extends RowData> = ReactTable<DataTableFeatures, TData>;

const DataTableContext = React.createContext<DataTableInstance<RowData> | null>(null);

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
function Root<TData extends RowData>({ table, gap = 'md', ...props }: Root.Props<TData>): React.JSX.Element {
  return (
    // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion -- rows go back to their table
    <DataTableContext.Provider value={table as unknown as DataTableInstance<RowData>}>
      <Stack data-data-table="root" gap={gap} {...props} />
    </DataTableContext.Provider>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DataTable.Root.Props`
namespace Root {
  export type Props<TData extends RowData> = Stack.Props & {
    /** The instance from `useTable`, built with `dataTableFeatures`. */
    table: DataTableInstance<TData>
  };
}

function toAriaSort(direction: false | 'asc' | 'desc'): React.AriaAttributes['aria-sort'] {
  if (direction === false) {
    return undefined;
  }
  return direction === 'asc' ? 'ascending' : 'descending';
}

type HeaderRowProps = {
  table: DataTableInstance<RowData>
  headerGroup: HeaderGroup<DataTableFeatures, RowData>
};

function HeaderRow({ table, headerGroup }: HeaderRowProps): React.JSX.Element {
  return (
    <Table.Row>
      {headerGroup.headers.map((header) => (
        <Table.Head key={header.id} colSpan={header.colSpan} aria-sort={toAriaSort(header.column.getIsSorted())}>
          {header.isPlaceholder ? null : <table.FlexRender header={header} />}
        </Table.Head>
      ))}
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
  return (
    <Table.Row
      bordered={isLast ? false : 'bottom'}
      variant={isSelected ? 'secondary' : undefined}
      data-selected={isSelected ? '' : undefined}
    >
      {row.getVisibleCells().map((cell) => (
        <Table.Cell key={cell.id}>
          <table.FlexRender cell={cell} />
        </Table.Cell>
      ))}
    </Table.Row>
  );
}

/** The table of the current page: a header from the column definitions, the rows, or `empty` without rows. */
function Content({ empty = 'No results.', children, ...props }: Content.Props): React.JSX.Element {
  const table = useDataTable('DataTable.Content');
  const { rows } = table.getRowModel();
  return (
    <Table.Container data-data-table="container">
      <Table.Root data-data-table="table" {...props}>
        {children}
        <Table.Header>
          {table.getHeaderGroups().map((headerGroup) => (
            <HeaderRow key={headerGroup.id} table={table} headerGroup={headerGroup} />
          ))}
        </Table.Header>
        <Table.Body>
          {rows.map((row, index) => (
            <BodyRow key={row.id} table={table} row={row} isLast={index === rows.length - 1} />
          ))}
          {rows.length === 0 && (
            <Table.Row>
              <Table.Cell colSpan={table.getVisibleLeafColumns().length} textAlign="center" py="xl">{empty}</Table.Cell>
            </Table.Row>
          )}
        </Table.Body>
      </Table.Root>
    </Table.Container>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `DataTable.Content.Props`
namespace Content {
  export type Props = Table.Root.Props & {
    /** What the body shows when there are no rows. */
    empty?: React.ReactNode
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
      <DropdownMenu.Trigger data-data-table="column-header" variant="ghost" size="sm">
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
  const isAllSelected = table.getIsAllPageRowsSelected();
  return (
    <Checkbox.Root
      aria-label="Select all rows on this page"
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
function Pagination({ pageSizeOptions, children, ...props }: Pagination.Props): React.JSX.Element {
  const table = useDataTable('DataTable.Pagination');
  const { pageIndex, pageSize } = table.state.pagination;
  return (
    <PaginationBase.Root
      page={pageIndex + 1}
      setPage={(page) => table.setPageIndex(page - 1)}
      perPage={pageSize}
      totalCount={table.getRowCount()}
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
