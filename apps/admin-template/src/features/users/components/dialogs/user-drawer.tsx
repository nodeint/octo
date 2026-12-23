import { Box } from '@workspace/ds/box';
import { Button } from '@workspace/ds/button';
import { DescriptionList } from '@workspace/ds/description-list';
import { Drawer } from '@workspace/ds/drawer';
import { Float } from '@workspace/ds/float';
import { Icon } from '@workspace/ds/icon';
import { Tabs } from '@workspace/ds/tabs';
import { Trace } from '@workspace/ds/trace';

import { CURRENT_USER_ID, type User } from '../../model/user';
import { formatDateTime } from '../../model/user-time';
import type { UserCommand } from '../../shared/user-actions';
import { RoleBadge, StatusBadge } from '../../shared/user-badges';
import { UserAvatar } from '../../shared/user-identity';

type UserDrawerProps = {
  /** The user shown. It stays set while the drawer closes so the content does not vanish mid-animation. */
  user: User | null
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  onCommand: (command: UserCommand, user: User) => void
};

function DetailItem({ label, children }: { label: string, children: React.ReactNode }): React.JSX.Element {
  return (
    <DescriptionList.Item>
      <DescriptionList.Label>{label}</DescriptionList.Label>
      <DescriptionList.Value>{children}</DescriptionList.Value>
    </DescriptionList.Item>
  );
}

function Overview({ user }: { user: User }): React.JSX.Element {
  return (
    <DescriptionList.Root divided>
      <DetailItem label="Role"><RoleBadge role={user.role} /></DetailItem>
      <DetailItem label="Status"><StatusBadge status={user.status} /></DetailItem>
      <DetailItem label="Created">{formatDateTime(user.createdAt)}</DetailItem>
      <DetailItem label="Last active">
        {user.lastActiveAt === null ? 'Never' : formatDateTime(user.lastActiveAt)}
      </DetailItem>
    </DescriptionList.Root>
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
        <UserAvatar user={user} size="lg" />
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
            <Drawer.Content>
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
