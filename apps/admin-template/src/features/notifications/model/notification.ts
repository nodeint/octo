import type { Icon } from '@workspace/ds/icon';
import type { Media } from '@workspace/ds/media';

export type Notification = Readonly<{
  id: string
  title: string
  description: string
  icon: Icon.Name
  /** The color of the icon's media. */
  tone: Media.Props['tone']
  /** The page the notification is about. */
  to: string
  /** When it happened, as an ISO timestamp. */
  createdAt: string
  read: boolean
}>;

export function countUnread(notifications: readonly Notification[]): number {
  return notifications.filter((notification) => !notification.read).length;
}
