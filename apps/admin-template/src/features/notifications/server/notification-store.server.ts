import { getMockStore } from '../../../lib/mock-store.server';
import type { Notification } from '../model/notification';
import { createSeedNotifications } from './notification-seed';

type Store = { notifications: Notification[] };

declare module '../../../lib/mock-store.server' {
  interface MockStores {
    notifications: Store
  }
}

function getStore(): Store {
  return getMockStore('notifications', () => ({ notifications: createSeedNotifications(Date.now()) }));
}

/** The signed-in admin's notifications, newest first. */
export function listNotifications(): readonly Notification[] {
  return getStore().notifications;
}

/** Marks one notification read. An unknown id changes nothing, as the notification may be gone already. */
export function markNotificationRead(id: string): void {
  const store = getStore();
  store.notifications = store.notifications.map((n) => (n.id === id ? { ...n, read: true } : n));
}

export function markAllNotificationsRead(): void {
  const store = getStore();
  store.notifications = store.notifications.map((n) => ({ ...n, read: true }));
}
