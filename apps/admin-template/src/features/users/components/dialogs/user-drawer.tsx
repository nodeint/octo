import { Button } from '@workspace/ds/button';
import { Drawer } from '@workspace/ds/drawer';
import { Flex } from '@workspace/ds/flex';
import { Float } from '@workspace/ds/float';
import { Icon } from '@workspace/ds/icon';
import { Separator } from '@workspace/ds/separator';
import { Stack } from '@workspace/ds/stack';
import { Tabs } from '@workspace/ds/tabs';
import { Text } from '@workspace/ds/text';
import { Trace } from '@workspace/ds/trace';

import { CURRENT_USER_ID, type User } from '../../model/user';
import { formatDateTime } from '../../model/user-time';
import type { UserCommand } from '../../shared/user-actions';
import { RoleBadge, StatusBadge } from '../../shared/user-badges';
import { UserAvatar } from '../../shared/user-identity';
import { Box } from '@workspace/ds/box';

type UserDrawerProps = {
  /** The user shown. It stays set while the drawer closes so the content does not vanish mid-animation. */
  user: User | null
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  onCommand: (command: UserCommand, user: User) => void
};

function DetailRow({ label, children }: { label: string, children: React.ReactNode }): React.JSX.Element {
  return (
    <Flex justify="space-between" align="center" gap="md">
      <Text emphasis="subtle">{label}</Text>
      {children}
    </Flex>
  );
}

function Overview({ user }: { user: User }): React.JSX.Element {
  return (
    <Stack gap="md">
      <DetailRow label="Role"><RoleBadge role={user.role} /></DetailRow>
      <Separator />
      <DetailRow label="Status"><StatusBadge status={user.status} /></DetailRow>
      <Separator />
      <DetailRow label="Created"><Text>{formatDateTime(user.createdAt)}</Text></DetailRow>
      <Separator />
      <DetailRow label="Last active">
        <Text>{user.lastActiveAt === null ? 'Never' : formatDateTime(user.lastActiveAt)}</Text>
      </DetailRow>
    </Stack>
  );
}

function Activity({ user }: { user: User }): React.JSX.Element {
  return (
    <Trace.Root>
      {user.status === 'disabled'
        ? <Trace.Line status="error"><Trace.Icon><Icon name="octagon-x" /></Trace.Icon><Trace.Title>Account disabled</Trace.Title></Trace.Line>
        : null}
      {user.lastActiveAt === null
        ? <Trace.Line status="pending"><Trace.Icon><Icon name="history" /></Trace.Icon><Trace.Title>Has not signed in yet</Trace.Title></Trace.Line>
        : (
          <Trace.Line>
            <Trace.Icon><Icon name="log-in" /></Trace.Icon>
            <Trace.Title>Last signed in</Trace.Title>
            <Trace.Description>{formatDateTime(user.lastActiveAt)}</Trace.Description>
          </Trace.Line>
        )}
      <Trace.Line>
        <Trace.Icon><Icon name="user" /></Trace.Icon>
        <Trace.Title>Account created</Trace.Title>
        <Trace.Description>{formatDateTime(user.createdAt)}</Trace.Description>
      </Trace.Line>
    </Trace.Root>
  );
}

function DrawerActions({ user, onCommand }: { user: User, onCommand: UserDrawerProps['onCommand'] }): React.JSX.Element {
  const isSelf = user.id === CURRENT_USER_ID;
  return (
    <Drawer.Footer>
      <Button variant="outline" onClick={() => onCommand('edit', user)}><Icon name="pencil" /> Edit</Button>
      <Button
        variant="outline"
        disabled={isSelf && user.status !== 'disabled'}
        onClick={() => onCommand('toggle-status', user)}
      >
        {user.status === 'disabled' ? 'Enable' : 'Disable'}
      </Button>
      <Button variant="destructive" disabled={isSelf} onClick={() => onCommand('delete', user)}>
        <Icon name="trash-2" /> Delete
      </Button>
    </Drawer.Footer>
  );
}

function DrawerContent({ user, onCommand }: { user: User, onCommand: UserDrawerProps['onCommand'] }): React.JSX.Element {
  return (
    <>
      <Drawer.Header>
        <UserAvatar name={user.name} size="lg" />
        <Drawer.HeaderContent>
          <Drawer.Title>{user.name}</Drawer.Title>
          <Drawer.Description>{user.email}</Drawer.Description>
        </Drawer.HeaderContent>
      </Drawer.Header>
      <Drawer.Body>
        <Tabs.Root defaultValue="overview">
          <Tabs.List variant="filled">
            <Tabs.Indicator />
            <Tabs.Tab value="overview">Overview</Tabs.Tab>
            <Tabs.Tab value="activity">Activity</Tabs.Tab>
          </Tabs.List>
          <Box pt="md" ps="sm">
            <Tabs.Panel value="overview"><Overview user={user} /></Tabs.Panel>
            <Tabs.Panel value="activity"><Activity user={user} /></Tabs.Panel>
          </Box>
        </Tabs.Root>
      </Drawer.Body>
      <DrawerActions user={user} onCommand={onCommand} />
    </>
  );
}

/** Everything known about one user, with the actions that change them. */
export function UserDrawer({ user, isOpen, onOpenChange, onCommand }: UserDrawerProps): React.JSX.Element {
  return (
    <Drawer.Root side="right" open={isOpen} onOpenChange={onOpenChange}>
      <Drawer.Portal>
        <Drawer.Backdrop />
        <Drawer.Viewport>
          <Drawer.Popup>
            <Drawer.Content width="xl">
              {user === null ? null : <DrawerContent user={user} onCommand={onCommand} />}
              <Float placement="top-end" inside offset="sm">
                <Drawer.CloseButton><Icon name="x" /></Drawer.CloseButton>
              </Float>
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
