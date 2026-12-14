import { ContextMenu } from '@workspace/ds/context-menu';
import { DropdownMenu } from '@workspace/ds/dropdown-menu';
import { Icon } from '@workspace/ds/icon';
import { List } from '@workspace/ds/list';

import { CURRENT_USER_ID, type User } from '../model/user';

export type UserCommand = 'view' | 'edit' | 'toggle-status' | 'delete';

type MenuAction = Readonly<{
  command: UserCommand
  label: string
  isDestructive: boolean
  /** Why the action is unavailable, or `null` when it is available. */
  disabledReason: string | null
}>;

function getMenuActions(user: User): MenuAction[] {
  const isSelf = user.id === CURRENT_USER_ID;
  const isDisabled = user.status === 'disabled';
  return [
    { command: 'view', label: 'View details', isDestructive: false, disabledReason: null },
    { command: 'edit', label: 'Edit user', isDestructive: false, disabledReason: null },
    {
      command: 'toggle-status',
      label: isDisabled ? 'Enable user' : 'Disable user',
      isDestructive: false,
      disabledReason: isSelf && !isDisabled ? 'You cannot disable your own account.' : null,
    },
    {
      command: 'delete',
      label: 'Delete user',
      isDestructive: true,
      disabledReason: isSelf ? 'You cannot delete your own account.' : null,
    },
  ];
}

function ActionReason({ reason }: { reason: string | null }): React.JSX.Element | null {
  return reason === null ? null : <List.ItemDescription>{reason}</List.ItemDescription>;
}

type UserMenuProps = {
  user: User
  onCommand: (command: UserCommand, user: User) => void
};

/** The row menu: a button that opens the actions of one user. */
export function UserActionsMenu({ user, onCommand }: UserMenuProps): React.JSX.Element {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger aria-label={`Actions for ${user.name}`} variant="ghost" size="sm" shape="icon">
        <Icon name="more-horizontal" />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Positioner align="end">
          <DropdownMenu.Popup>
            <DropdownMenu.Content>
              {getMenuActions(user).map((action) => (
                <DropdownMenu.Item
                  key={action.command}
                  variant={action.isDestructive ? 'destructive' : undefined}
                  disabled={action.disabledReason !== null}
                  onClick={() => onCommand(action.command, user)}
                >
                  <List.ItemContent>
                    <List.ItemTitle>{action.label}</List.ItemTitle>
                    <ActionReason reason={action.disabledReason} />
                  </List.ItemContent>
                </DropdownMenu.Item>
              ))}
            </DropdownMenu.Content>
          </DropdownMenu.Popup>
        </DropdownMenu.Positioner>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

type UserContextMenuProps = UserMenuProps & { children: React.ReactElement };

/** The same actions on a right click (or a long press) of `children`. */
export function UserContextMenu({ user, onCommand, children }: UserContextMenuProps): React.JSX.Element {
  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger render={children} />
      <ContextMenu.Portal>
        <ContextMenu.Positioner>
          <ContextMenu.Popup>
            <ContextMenu.Content>
              {getMenuActions(user).map((action) => (
                <ContextMenu.Item
                  key={action.command}
                  variant={action.isDestructive ? 'destructive' : undefined}
                  disabled={action.disabledReason !== null}
                  onClick={() => onCommand(action.command, user)}
                >
                  <List.ItemContent>
                    <List.ItemTitle>{action.label}</List.ItemTitle>
                    <ActionReason reason={action.disabledReason} />
                  </List.ItemContent>
                </ContextMenu.Item>
              ))}
            </ContextMenu.Content>
          </ContextMenu.Popup>
        </ContextMenu.Positioner>
      </ContextMenu.Portal>
    </ContextMenu.Root>
  );
}
