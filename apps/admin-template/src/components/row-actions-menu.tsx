import { DropdownMenu } from '@workspace/ds/dropdown-menu';
import { Icon } from '@workspace/ds/icon';
import { List } from '@workspace/ds/list';

type RowAction = Readonly<{ label: string, onSelect: () => void }>;

type RowActionsMenuProps = Readonly<{
  /** Names the record the menu is for, for assistive technology: "Actions for Acme". */
  subject: string
  actions: readonly RowAction[]
  disabled?: boolean
}>;

/** A button that opens a menu of actions on one record. */
export function RowActionsMenu({ subject, actions, disabled = false }: RowActionsMenuProps): React.JSX.Element {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger aria-label={`Actions for ${subject}`} variant="ghost" size="sm" shape="icon" disabled={disabled}>
        <Icon name="more-horizontal" />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Positioner align="end">
          <DropdownMenu.Popup>
            <DropdownMenu.Content>
              {actions.map((action) => (
                <DropdownMenu.Item key={action.label} onClick={action.onSelect}>
                  <List.ItemContent><List.ItemTitle>{action.label}</List.ItemTitle></List.ItemContent>
                </DropdownMenu.Item>
              ))}
            </DropdownMenu.Content>
          </DropdownMenu.Popup>
        </DropdownMenu.Positioner>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
