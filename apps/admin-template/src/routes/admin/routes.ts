import { index, layout, prefix, route, type RouteConfigEntry } from '@react-router/dev/routes';

/** Pages for signed-in admins, framed by a sidebar layout. */
export const adminRoutes = [
  ...prefix('admin', [
    route('account/profile', 'routes/admin/account-profile.ts'),
    route('account/security', 'routes/admin/account-security.ts'),
    route('account/preferences', 'routes/admin/account-preferences.ts'),
    route('notifications', 'routes/admin/notifications.ts'),
    layout('routes/admin/layout.tsx', [
      index('routes/admin/dashboard.tsx'),
      route('operations', 'routes/admin/dashboard-operations.tsx'),
      route('users', 'routes/admin/users.tsx'),
      route('organizations', 'routes/admin/organizations/layout.tsx', [
        index('routes/admin/organizations/list.tsx'),
        route(':orgId', 'routes/admin/organizations/detail.tsx'),
      ]),
      route('billing', 'routes/admin/billing.tsx'),
      route('invoices', 'routes/admin/invoices.tsx'),
      route('plans', 'routes/admin/plans.tsx'),
    ]),
  ]),
] satisfies RouteConfigEntry[];
