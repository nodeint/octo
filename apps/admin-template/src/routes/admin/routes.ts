import { index, layout, prefix, route, type RouteConfigEntry } from '@react-router/dev/routes';

/** Pages for signed-in admins, framed by a sidebar layout. */
export const adminRoutes = [
  ...prefix('admin', [
    route('account/profile', 'routes/admin/account-profile.ts'),
    route('account/security', 'routes/admin/account-security.ts'),
    route('account/preferences', 'routes/admin/account-preferences.ts'),
    route('notifications', 'routes/admin/notifications.ts'),
    route('assistant/v1/responses', 'routes/admin/assistant/responses.ts'),
    route('assistant/actions', 'routes/admin/assistant/actions.ts'),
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
      route('assistant', 'routes/admin/assistant/layout.tsx', [
        layout('routes/admin/assistant/chat.tsx', [
          index('routes/admin/assistant/new-chat.tsx'),
          route('conversations/:conversationId', 'routes/admin/assistant/conversation.tsx'),
        ]),
        route('activity', 'routes/admin/assistant/activity.tsx'),
        route('schedules', 'routes/admin/assistant/schedules.tsx'),
      ]),
    ]),
  ]),
] satisfies RouteConfigEntry[];
