import type { Notification } from './notification';

const NOTIFICATION_INTENTS = ['read', 'read-all'] as const;
export type NotificationIntent = (typeof NOTIFICATION_INTENTS)[number];

export function isNotificationIntent(value: unknown): value is NotificationIntent {
  return NOTIFICATION_INTENTS.some((intent) => intent === value);
}

/** The notifications as they will be once the change in `form`, still on its way to the server, goes through. */
export function applyPendingChange(
  notifications: readonly Notification[],
  form: FormData | undefined,
): readonly Notification[] {
  const intent = form?.get('intent');
  if (form === undefined || !isNotificationIntent(intent)) {
    return notifications;
  }
  const id = form.get('id');
  return notifications.map((notification) => (
    intent === 'read-all' || notification.id === id ? { ...notification, read: true } : notification
  ));
}
