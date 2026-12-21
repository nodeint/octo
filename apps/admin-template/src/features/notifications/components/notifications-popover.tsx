import { Box } from '@workspace/ds/box';
import { Button } from '@workspace/ds/button';
import { Dot } from '@workspace/ds/dot';
import { Empty } from '@workspace/ds/empty';
import { Float } from '@workspace/ds/float';
import { Icon } from '@workspace/ds/icon';
import { Item } from '@workspace/ds/item';
import { Popover } from '@workspace/ds/popover';
import { ScrollArea } from '@workspace/ds/scroll-area';
import { Text } from '@workspace/ds/text';
import * as React from 'react';
import { Link, useFetcher } from 'react-router';

import { formatRelative } from '../../users/model/user-time';
import { countUnread, type Notification } from '../model/notification';
import { applyPendingChange } from '../model/notification-action';

type NotificationsPopoverProps = Readonly<{
  notifications: readonly Notification[]
  /** The time the relative times count from. The server picks it so the page and its first render agree. */
  now: number
}>;

function NotificationsEmpty(): React.JSX.Element {
  return (
    <Empty.Root bordered={false} width="full" py="lg">
      <Empty.Media size="md"><Icon name="bell" /></Empty.Media>
      <Empty.Header>
        <Empty.Title>No notifications</Empty.Title>
        <Empty.Description>You are all caught up.</Empty.Description>
      </Empty.Header>
    </Empty.Root>
  );
}

type NotificationRowProps = Readonly<{ notification: Notification, now: number, onOpen: () => void }>;

/** A read notification is quieter than an unread one, which also carries a dot. */
function NotificationRow({ notification, now, onOpen }: NotificationRowProps): React.JSX.Element {
  const emphasis = notification.read ? 'muted' : undefined;
  return (
    <Item.Root>
      <Item.Media tone={notification.tone} emphasis="solid-subtle" opacity={notification.read ? 'dim' : undefined}>
        <Icon name={notification.icon} />
      </Item.Media>
      <Item.Content>
        <Item.Title render={<Text variant="label" lineHeight="none" emphasis={emphasis} />}>
          <Item.Trigger render={<Link to={notification.to} onClick={onOpen} />}>{notification.title}</Item.Trigger>
        </Item.Title>
        <Text<'p'> render={<p />} variant="description" overflow="clamp-3" emphasis={emphasis}>
          {notification.description}
        </Text>
        <Item.Meta>{formatRelative(notification.createdAt, now)}</Item.Meta>
      </Item.Content>
      {!notification.read && (
        <Item.Actions><Dot role="img" aria-label="Unread" /></Item.Actions>
      )}
    </Item.Root>
  );
}

/** The header button that opens the notifications, marked while any is unread. */
export function NotificationsPopover({ notifications: saved, now }: NotificationsPopoverProps): React.JSX.Element {
  const [open, setOpen] = React.useState(false);
  const fetcher = useFetcher();
  const notifications = applyPendingChange(saved, fetcher.formData);
  const unread = countUnread(notifications);

  function submit(fields: Readonly<Record<string, string>>): void {
    void fetcher.submit(fields, { method: 'post', action: '/admin/notifications' });
  }

  function openNotification(notification: Notification): void {
    setOpen(false);
    if (!notification.read) {
      submit({ intent: 'read', id: notification.id });
    }
  }

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
        <Popover.Trigger
          render={
            <Button
              variant="ghost"
              shape="icon"
              aria-label={unread > 0 ? `Notifications, ${unread} unread` : 'Notifications'}
            />
          }
        >
          <Box position="relative">
            <Icon name="bell" />
            {unread > 0 && <Float placement="top-end"><Dot tone="destructive" size="sm" /></Float>}
          </Box>
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner align="end">
            <Popover.Popup>
              <Popover.Content width="lg">
                <Popover.Header filled bordered>
                  <Popover.HeaderContent>
                    <Popover.Title>Notifications</Popover.Title>
                  </Popover.HeaderContent>
                  <Popover.HeaderAction>
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled={unread === 0}
                      onClick={() => { submit({ intent: 'read-all' }); }}
                    >
                      Mark all as read
                    </Button>
                  </Popover.HeaderAction>
                </Popover.Header>
                <Popover.Body bleed="all">
                  {notifications.length === 0
                    ? <NotificationsEmpty />
                    : (
                      <ScrollArea.Root>
                        <ScrollArea.Viewport maxHeight="lg">
                          <Item.Group bordered={false} radius='0' divided='y'>
                            {notifications.map((notification) => (
                              <React.Fragment key={notification.id}>
                                <NotificationRow
                                  notification={notification}
                                  now={now}
                                  onOpen={() => { openNotification(notification); }}
                                />
                              </React.Fragment>
                            ))}
                          </Item.Group>
                        </ScrollArea.Viewport>
                        <ScrollArea.Scrollbar><ScrollArea.Thumb /></ScrollArea.Scrollbar>
                      </ScrollArea.Root>
                    )}
                </Popover.Body>
              </Popover.Content>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
  );
}
