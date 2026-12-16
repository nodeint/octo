import { DropdownMenu } from '@workspace/ds/dropdown-menu';
import { Icon } from '@workspace/ds/icon';
import { List } from '@workspace/ds/list';
import { Sidebar } from '@workspace/ds/sidebar';
import { useNavigate } from 'react-router';

import type { User } from '../../users/model/user';
import { UserAvatar } from '../../users/shared/user-identity';
import { useSettingsDialog } from '../hooks/use-settings-dialog';

/** The signed-in user at the foot of the sidebar, with the way into their settings and out of the app. */
export function UserMenu({ user }: { user: User }): React.JSX.Element {
  const { open } = useSettingsDialog();
  const { isMobile, setOpen } = Sidebar.useSidebar();
  const navigate = useNavigate();

  function openSettings(): void {
    if (isMobile) {
      setOpen(false);
    }
    open();
  }

  return (
    <Sidebar.Menu aria-label="Account">
      <Sidebar.MenuItem>
        <DropdownMenu.Root>
          <Sidebar.Button size="lg">
            <UserAvatar user={user} size="sm" />
            <DropdownMenu.Trigger
              render={<Sidebar.ButtonTrigger iconLabel={user.name} render={<button type="button" />} />}
            >
              <Sidebar.ButtonLabel>{user.name}</Sidebar.ButtonLabel>
            </DropdownMenu.Trigger>
          </Sidebar.Button>
          <DropdownMenu.Portal>
            <DropdownMenu.Positioner side="top">
              <DropdownMenu.Popup>
                <DropdownMenu.Content>
                  <DropdownMenu.Group>
                    <DropdownMenu.GroupLabel>
                      <List.GroupLabel>{user.email}</List.GroupLabel>
                    </DropdownMenu.GroupLabel>
                    <DropdownMenu.Item onClick={openSettings}>
                      <List.ItemAddon align="start"><Icon name="settings" /></List.ItemAddon>
                      Manage account
                    </DropdownMenu.Item>
                  </DropdownMenu.Group>
                  <DropdownMenu.Separator />
                  <DropdownMenu.Item onClick={() => void navigate('/login')}>
                    <List.ItemAddon align="start"><Icon name="log-out" /></List.ItemAddon>
                    Sign out
                  </DropdownMenu.Item>
                </DropdownMenu.Content>
              </DropdownMenu.Popup>
            </DropdownMenu.Positioner>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>
      </Sidebar.MenuItem>
    </Sidebar.Menu>
  );
}
