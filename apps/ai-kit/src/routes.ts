import { index, layout, prefix, route, type RouteConfig } from '@react-router/dev/routes';

export default [
  ...prefix('auth', [
    layout('routes/auth/layout.tsx', [route('login', 'routes/auth/login.tsx')]),
  ]),
  layout('routes/app/layout.tsx', [index('routes/app/home.tsx')]),
] satisfies RouteConfig;
