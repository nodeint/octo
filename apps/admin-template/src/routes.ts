import { index, layout, type RouteConfig } from '@react-router/dev/routes';

import { adminRoutes } from './routes/admin/routes';
import { authRoutes } from './routes/auth/routes';

export default [
  ...adminRoutes,
  ...authRoutes,
  layout('routes/layout.tsx', [index('routes/home.tsx')]),
] satisfies RouteConfig;
