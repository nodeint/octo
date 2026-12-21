import { Text } from '@workspace/ds';
import { DropdownMenu } from '@workspace/ds/dropdown-menu';
import { Icon } from '@workspace/ds/icon';
import { Sidebar } from '@workspace/ds/sidebar';
import { Stack } from '@workspace/ds/stack';
import { useNavigate } from 'react-router';

import { forgetStreamedData } from '../../../lib/streamed-data';
import type { User } from '../../users/model/user';
import { UserAvatar } from '../../users/shared/user-identity';
import { useSettingsDialog } from '../hooks/use-settings-dialog';

/** The signed-in user at the foot of the sidebar, with the way into their settings and out of the app. */
export function UserMenu({ user }: { user: User }): React.JSX.Element {
  const { open } = useSettingsDialog();
  const { isMobile, setOpen } = Sidebar.useSidebar();
  const navigate = useNavigate();
  const signOut = (): void => {
    forgetStreamedData();
    void navigate('/login');
  };

  function openSettings(): void {
    if (isMobile) {
      setOpen(false);
    }
    open();
  }

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger
        render={
          <Sidebar.Button size="lg">
            <Sidebar.ButtonAddon>
              <UserAvatar user={user} />
            </Sidebar.ButtonAddon>
            <Stack gap="0">
              <Sidebar.ButtonLabel>{user.name}</Sidebar.ButtonLabel>
              <Text variant="body-sm" emphasis='muted'>{user.email}</Text>
            </Stack>
          </Sidebar.Button>
        }
      />
      <DropdownMenu.Portal>
        <DropdownMenu.Positioner side={isMobile ? 'top' : 'left'} >
          <DropdownMenu.Popup >
            <DropdownMenu.Content width="anchor">
              <DropdownMenu.Group>
                <DropdownMenu.Item onClick={openSettings}>
                  <Icon name="settings" />
                  Manage account
                </DropdownMenu.Item>
              </DropdownMenu.Group>
              <DropdownMenu.Separator />
              <DropdownMenu.Item onClick={signOut}>
                <Icon name="log-out" />
                Sign out
              </DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Popup>
        </DropdownMenu.Positioner>
      </DropdownMenu.Portal>
    </DropdownMenu.Root >
  );
}
