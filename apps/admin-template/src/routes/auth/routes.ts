import { layout, route,type RouteConfigEntry } from '@react-router/dev/routes';

/** Pages for people who are not signed in, framed by one centered layout. */
export const authRoutes = [
  layout('routes/auth/layout.tsx', [
    route('login', 'routes/auth/login.tsx'),
    route('register', 'routes/auth/register.tsx'),
    route('forgot-password', 'routes/auth/forgot-password.tsx'),
    route('reset-password', 'routes/auth/reset-password.tsx'),
  ]),
] satisfies RouteConfigEntry[];
