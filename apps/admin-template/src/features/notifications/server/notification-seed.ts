import type { Notification } from '../model/notification';

const MS_PER_MINUTE = 60_000;
const ID_DIGITS = 3;

type Seed = Readonly<Omit<Notification, 'id' | 'createdAt'> & { minutesAgo: number }>;

/** Newest first. The unread ones are the most recent. */
const SEEDS: readonly Seed[] = [
  { title: 'Payment failed', description: 'Northwind Traders could not be charged for the Pro plan.', to: '/admin/billing', icon: 'triangle-alert', tone: 'destructive', minutesAgo: 4, read: false },
  { title: 'Payment failed', description: 'Hooli’s card was declined for the Team plan. We will retry in 3 days.', to: '/admin/billing', icon: 'triangle-alert', tone: 'destructive', minutesAgo: 18, read: false },
  { title: 'New subscription', description: 'Globex Corporation started a Team subscription.', to: '/admin/billing', icon: 'circle-check', tone: 'success', minutesAgo: 35, read: false },
  { title: 'Trial started', description: 'Umbrella Labs started a 14-day trial of the Business plan.', to: '/admin/organizations', icon: 'sparkles', tone: 'info', minutesAgo: 52, read: false },
  { title: 'Plan changed', description: 'Soylent Co. upgraded from Starter to Business.', to: '/admin/plans', icon: 'refresh-cw', tone: 'primary', minutesAgo: 95, read: false },
  { title: 'New member', description: 'Priya Nair joined Initech as an editor.', to: '/admin/users', icon: 'user-round', tone: 'info', minutesAgo: 140, read: false },
  { title: 'Invoice paid', description: 'Invoice INV-2041 for Acme Retail was paid in full.', to: '/admin/invoices', icon: 'file-text', tone: 'primary', minutesAgo: 190, read: false },
  { title: 'Trial ending soon', description: 'Initech’s trial ends in 2 days.', to: '/admin/organizations', icon: 'sparkles', tone: 'info', minutesAgo: 260, read: false },
  { title: 'Organization suspended', description: 'Stark Industries was suspended after repeated failed payments.', to: '/admin/organizations', icon: 'octagon-x', tone: 'destructive', minutesAgo: 340, read: true },
  { title: 'Security alert', description: 'A new sign-in to your account from Hanoi, Vietnam.', to: '/admin/users', icon: 'shield-check', tone: 'warning', minutesAgo: 420, read: true },
  { title: 'Subscription canceled', description: 'Wayne Enterprises canceled the Business subscription.', to: '/admin/billing', icon: 'x', tone: 'warning', minutesAgo: 600, read: true },
  { title: 'Invitation accepted', description: 'Marcus Lee accepted the invitation to Globex Corporation.', to: '/admin/users', icon: 'users', tone: 'info', minutesAgo: 780, read: true },
  { title: 'API key created', description: 'A new API key was created for Cyberdyne Systems.', to: '/admin/organizations', icon: 'key-round', tone: 'purple', minutesAgo: 960, read: true },
  { title: 'Invoice overdue', description: 'Invoice INV-2036 for Vandelay Industries is 7 days overdue.', to: '/admin/invoices', icon: 'file-text', tone: 'primary', minutesAgo: 1300, read: true },
  { title: 'Seat limit reached', description: 'Pied Piper used all 10 seats on the Starter plan.', to: '/admin/organizations', icon: 'users', tone: 'info', minutesAgo: 1500, read: true },
  { title: 'New subscription', description: 'Oscorp started a Business subscription, billed yearly.', to: '/admin/billing', icon: 'circle-check', tone: 'success', minutesAgo: 1800, read: true },
  { title: 'Maintenance scheduled', description: 'Planned maintenance on Saturday from 02:00 to 03:00 UTC.', to: '/admin', icon: 'info', tone: 'info', minutesAgo: 2200, read: true },
  { title: 'Plan archived', description: 'The Legacy plan was archived and is closed to new sign-ups.', to: '/admin/plans', icon: 'folder', tone: 'base', minutesAgo: 2900, read: true },
  { title: 'Payment recovered', description: 'Hooli’s payment succeeded on the second attempt.', to: '/admin/billing', icon: 'circle-check', tone: 'success', minutesAgo: 3300, read: true },
  { title: 'Trial started', description: 'Massive Dynamic started a 14-day trial of the Team plan.', to: '/admin/organizations', icon: 'sparkles', tone: 'info', minutesAgo: 4000, read: true },
  { title: 'Data export ready', description: 'Your users export is ready to download.', to: '/admin', icon: 'download', tone: 'primary', minutesAgo: 4600, read: true },
  { title: 'Member removed', description: 'Dana Kim was removed from Northwind Traders.', to: '/admin/users', icon: 'user', tone: 'base', minutesAgo: 5200, read: true },
  { title: 'Plan changed', description: 'Gringotts downgraded from Business to Starter.', to: '/admin/plans', icon: 'refresh-cw', tone: 'primary', minutesAgo: 6100, read: true },
  { title: 'Webhook failing', description: 'Deliveries to the Acme Retail webhook failed 5 times in a row.', to: '/admin/organizations', icon: 'wifi-off', tone: 'warning', minutesAgo: 7000, read: true },
  { title: 'New organization', description: 'Tyrell Corporation was added to the platform.', to: '/admin/organizations', icon: 'building', tone: 'primary', minutesAgo: 8000, read: true },
  { title: 'Invoice paid', description: 'Invoice INV-2019 for Globex Corporation was paid in full.', to: '/admin/invoices', icon: 'file-text', tone: 'primary', minutesAgo: 9500, read: true },
  { title: 'Security alert', description: 'Two-factor authentication was turned off for Marcus Lee.', to: '/admin/users', icon: 'shield-check', tone: 'warning', minutesAgo: 11_000, read: true },
  { title: 'Subscription canceled', description: 'Duff Beer canceled the Starter subscription.', to: '/admin/billing', icon: 'x', tone: 'warning', minutesAgo: 13_000, read: true },
  { title: 'Welcome to Acme Inc.', description: 'Start by inviting your team and choosing a plan.', to: '/admin', icon: 'star', tone: 'warning', minutesAgo: 20_000, read: true },
];

export function createSeedNotifications(now: number): Notification[] {
  return SEEDS.map(({ minutesAgo, ...seed }, index) => ({
    ...seed,
    id: `notification-${String(index + 1).padStart(ID_DIGITS, '0')}`,
    createdAt: new Date(now - minutesAgo * MS_PER_MINUTE).toISOString(),
  }));
}
