'use client';

import type { Column, RowData } from '@tanstack/react-table';

import { DropdownMenu } from '../dropdown-menu';
import { Icon } from '../icon';
import { List } from '../list';
import type { DataTableFeatures } from './features';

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

export { ColumnHeader };
