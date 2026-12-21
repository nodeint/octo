import { isNotificationIntent } from '../../features/notifications/model/notification-action';
import {
  markAllNotificationsRead,
  markNotificationRead,
} from '../../features/notifications/server/notification-store.server';
import { readText } from '../../lib/action';
import type { Route } from './+types/notifications';

/** Marks the signed-in user's notifications read. It has no page: the header popover submits to it. */
export async function action({ request }: Route.ActionArgs): Promise<null> {
  const form = await request.formData();
  const intent = form.get('intent');
  if (!isNotificationIntent(intent)) {
    throw new Error('The request names an unknown notification action.');
  }
  if (intent === 'read-all') {
    markAllNotificationsRead();
  } else {
    markNotificationRead(readText(form, 'id'));
  }
  return null;
}
