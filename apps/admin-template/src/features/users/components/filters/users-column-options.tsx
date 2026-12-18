import type { ReactTable } from '@tanstack/react-table';
import type { DataTableFeatures } from '@workspace/ds/data-table';
import { DropdownMenu } from '@workspace/ds/dropdown-menu';
import { Icon } from '@workspace/ds/icon';
import { List } from '@workspace/ds/list';

import type { User } from '../../model/user';
import { COLUMN_LABELS } from '../list/users-columns';

type UsersColumnOptionsProps = Readonly<{
  table: ReactTable<DataTableFeatures, User>
}>;

const LABELS: Readonly<Record<string, string>> = COLUMN_LABELS;

/** A menu of check items that shows and hides the columns that can be hidden. */
export function UsersColumnOptions({ table }: UsersColumnOptionsProps): React.JSX.Element {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        <Icon name="settings2" />
        View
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
                  <List.ItemTitle>{LABELS[column.id] ?? column.id}</List.ItemTitle>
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
