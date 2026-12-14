import { index, layout, type RouteConfig } from '@react-router/dev/routes';

import { authRoutes } from './routes/auth/routes';

export default [
  ...authRoutes,
  layout('routes/layout.tsx', [index('routes/home.tsx')]),
] satisfies RouteConfig;
