'use client';

import type * as React from 'react';

import { DropdownMenu } from '../dropdown-menu';
import { Icon } from '../icon';
import { List } from '../list';
import { useDataTableContext } from './DataTableContext';

/** A menu of check items that shows and hides the columns that can be hidden. Hidden in the grid view. */
function ViewOptions({ labels, children = 'View', ...props }: ViewOptions.Props): React.JSX.Element | null {
  const { table, view } = useDataTableContext('DataTable.ViewOptions');
  if (view !== 'table') return null;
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

export { ViewOptions };
