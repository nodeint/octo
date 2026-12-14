import { index, layout, prefix, type RouteConfigEntry } from '@react-router/dev/routes';

/** Pages for signed-in admins, framed by a sidebar layout. */
export const adminRoutes = [
  ...prefix('admin', [
    layout('routes/admin/layout.tsx', [index('routes/admin/dashboard.tsx')]),
  ]),
] satisfies RouteConfigEntry[];
